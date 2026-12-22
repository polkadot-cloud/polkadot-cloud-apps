// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import classNames from 'classnames'
import { PERMILL } from 'consts/math'
import { getFeeTokenIcon } from 'consts/stablecoins'
import { SwapPoolTokens, swapDecimals } from 'consts/swap'
import { liquidityPosition } from 'dedot-api/assetHub/math'
import { getThemeElement } from 'hooks/useTheme'
import { VisuallyHidden } from 'radix-ui'
import { lazy, Suspense } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation, useNavigate } from 'react-router-dom'
import type { AssetHubPool, ImportedAccount, SwapToken } from 'types'
import { CardWrapper } from 'ui-app/Card'
import { ButtonSecondary } from 'ui-buttons'
import { DataTable, Loader, Tooltip } from 'ui-core/base'
import { formatCompactNumber } from 'utils'
import { formatUnits, percentage, tokenAmount } from '../../library/Swap'
import styles from './index.module.scss'

const reserveDisplayDecimals = 4
// Retain six significant digits even for one LP token out of the maximum u128 supply.
const shareTooltipDecimals = 44
const poolStaggerMs = 60
const ReserveHistory = lazy(() => import('./ReserveHistory'))

const groupReserveAmount = (amount: string) =>
	amount.replace(/^\d+/, (whole) => BigInt(whole).toLocaleString('en-US'))

const formatReserve = (amount: bigint, token: SwapToken) => {
	const scale = 10n ** BigInt(swapDecimals(token) - reserveDisplayDecimals)
	if (amount > 0n && amount < scale) {
		return `<${formatUnits(1n, reserveDisplayDecimals)}`
	}
	return formatCompactNumber(
		Number(tokenAmount(amount, token)),
		'en-US',
		reserveDisplayDecimals,
	)
}

const PoolReserves = ({ pool }: { pool: AssetHubPool }) => (
	<Tooltip
		container={getThemeElement() ?? undefined}
		text={
			<>
				<span className={styles.reserveAmount}>
					{groupReserveAmount(tokenAmount(pool.reserveDot, 'DOT'))} DOT
				</span>
				<span className={styles.reserveAmount}>
					{groupReserveAmount(tokenAmount(pool.reserveAsset, pool.asset))}{' '}
					{pool.asset}
				</span>
			</>
		}
	>
		<button
			type="button"
			className={classNames(
				styles.tableValue,
				styles.reserveValues,
				styles.valueTooltip,
			)}
		>
			<span className={styles.reserveAmount}>
				<img src={getFeeTokenIcon('DOT')} alt="DOT" />
				<span>{formatReserve(pool.reserveDot, 'DOT')}</span>
			</span>
			<span className={classNames(styles.reserveAmount, styles.reserveAsset)}>
				<img src={getFeeTokenIcon(pool.asset)} alt={pool.asset} />
				<span>{formatReserve(pool.reserveAsset, pool.asset)}</span>
			</span>
		</button>
	</Tooltip>
)

const PoolShare = ({
	pool: { lpBalance, lpSupply },
	hasAccount,
}: {
	pool: AssetHubPool
	hasAccount: boolean
}) => {
	const { i18n } = useTranslation('swap')
	const share =
		hasAccount && lpSupply > 0n ? (lpBalance * PERMILL) / lpSupply : undefined
	if (share !== 0n || lpBalance <= 0n) {
		return (
			<span className={styles.tableValue}>
				{share === undefined ? '—' : percentage(Number(share))}
			</span>
		)
	}

	const ratio = formatUnits(
		(lpBalance * 10n ** BigInt(shareTooltipDecimals)) / lpSupply,
		shareTooltipDecimals,
	)
	const preciseShare = new Intl.NumberFormat(i18n.resolvedLanguage, {
		style: 'percent',
		maximumSignificantDigits: 6,
		roundingMode: 'trunc',
	}).format(ratio as `${number}`)

	return (
		<Tooltip container={getThemeElement() ?? undefined} text={preciseShare}>
			<button
				type="button"
				className={classNames(
					styles.tableValue,
					styles.valueTooltip,
					styles.shareTooltip,
				)}
			>
				{`<${percentage(1)}`}
			</button>
		</Tooltip>
	)
}

const PoolRow = ({
	pool,
	hasAccount,
	delayMs,
	onManage,
}: {
	pool: AssetHubPool
	hasAccount: boolean
	delayMs: number
	onManage: () => void
}) => {
	const { t } = useTranslation('swap')
	const position = liquidityPosition(pool)

	return (
		<DataTable.Row style={{ animationDelay: `${delayMs}ms` }}>
			<DataTable.Cell scope="row">
				<div className={styles.poolIdentity}>
					<span className={styles.poolIcons} aria-hidden="true">
						<img src={getFeeTokenIcon('DOT')} alt="" />
						<img src={getFeeTokenIcon(pool.asset)} alt="" />
					</span>
					<div>
						<DataTable.Label>DOT / {pool.asset}</DataTable.Label>
						<small className={styles.tableDetail}>
							{t('lpToken')} #{pool.lpToken}
						</small>
					</div>
				</div>
			</DataTable.Cell>
			<DataTable.Cell>
				<PoolReserves pool={pool} />
			</DataTable.Cell>
			<DataTable.Cell>
				<span className={styles.tableValue}>{percentage(pool.fee)}</span>
			</DataTable.Cell>
			<DataTable.Cell>
				<PoolShare pool={pool} hasAccount={hasAccount} />
				{position && (
					<small className={styles.tableDetail}>
						{tokenAmount(position.asset, pool.asset)} {pool.asset} +{' '}
						{tokenAmount(position.dot, 'DOT')} DOT
					</small>
				)}
			</DataTable.Cell>
			<DataTable.Cell>
				<ButtonSecondary
					text={t('manage')}
					className={styles.manage}
					onClick={onManage}
				/>
			</DataTable.Cell>
		</DataTable.Row>
	)
}

const PoolPlaceholder = () => (
	<DataTable.Row>
		<DataTable.Cell scope="row">
			<div className={styles.poolIdentity}>
				<span className={styles.poolIcons}>
					<Loader as="span" className={styles.placeholderToken} />
					<Loader as="span" className={styles.placeholderToken} />
				</span>
				<div className={styles.placeholderIdentity}>
					<Loader className={styles.placeholder} />
					<Loader className={styles.placeholder} />
				</div>
			</div>
		</DataTable.Cell>
		<DataTable.Cell>
			<div className={classNames(styles.tableValue, styles.reserveValues)}>
				{['DOT', 'asset'].map((token) => (
					<span className={styles.reserveAmount} key={token}>
						<Loader as="span" className={styles.placeholderToken} />
						<Loader as="span" className={styles.placeholder} />
					</span>
				))}
			</div>
		</DataTable.Cell>
		<DataTable.Cell>
			<Loader className={styles.placeholder} />
		</DataTable.Cell>
		<DataTable.Cell>
			<Loader className={styles.placeholder} />
		</DataTable.Cell>
		<DataTable.Cell>
			<Loader
				className={classNames(styles.placeholder, styles.placeholderAction)}
			/>
		</DataTable.Cell>
	</DataTable.Row>
)

export const PoolList = ({
	pools,
	loading,
	account,
	positionsOnly,
	onPositionsOnlyChange,
}: {
	pools?: AssetHubPool[]
	loading: boolean
	account: ImportedAccount | null
	positionsOnly: boolean
	onPositionsOnlyChange: (checked: boolean) => void
}) => {
	const { t } = useTranslation('swap')
	const navigate = useNavigate()
	const { search } = useLocation()
	const needsAccount = positionsOnly && !account
	const loadingRows = loading && !needsAccount
	const shown = needsAccount
		? []
		: pools?.filter((pool) => !positionsOnly || pool.lpBalance > 0n)
	const notice = needsAccount
		? t('selectAccountForPositions')
		: shown?.length === 0
			? t(positionsOnly ? 'noPositions' : 'noPools')
			: undefined

	return (
		<>
			{loadingRows && (
				<VisuallyHidden.Root role="status">
					{t('loadingPools')}
				</VisuallyHidden.Root>
			)}
			<CardWrapper
				aria-busy={loadingRows}
				className={styles.poolCard}
				style={{ padding: '0.75rem 0' }}
			>
				<div className={styles.poolToolbar}>
					<h2>{t('pools')}</h2>
					<label className={styles.positionsFilter}>
						<input
							type="checkbox"
							checked={positionsOnly}
							onChange={(event) => onPositionsOnlyChange(event.target.checked)}
						/>
						{t('yourPositions')}
					</label>
				</div>
				<DataTable.Root label={t('pools')}>
					<colgroup>
						<col className={styles.poolColumn} />
						<col className={styles.reserveColumn} />
						<col className={styles.feeColumn} />
						<col />
						<col className={styles.actionColumn} />
					</colgroup>
					<DataTable.Head>
						<DataTable.Cells
							scope="col"
							items={[
								<DataTable.HeaderLabel>{t('pool')}</DataTable.HeaderLabel>,
								<DataTable.HeaderLabel numeric>
									{t('reserves')}
								</DataTable.HeaderLabel>,
								<DataTable.HeaderLabel numeric>
									{t('swapFee')}
								</DataTable.HeaderLabel>,
								<DataTable.HeaderLabel numeric>
									{t('yourShare')}
								</DataTable.HeaderLabel>,
								<VisuallyHidden.Root>{t('options')}</VisuallyHidden.Root>,
							]}
						/>
					</DataTable.Head>
					<tbody
						aria-hidden={loadingRows || undefined}
						className={loadingRows ? undefined : styles.poolRows}
					>
						{loadingRows &&
							SwapPoolTokens.map((token) => <PoolPlaceholder key={token} />)}
						{shown?.map((pool, index) => (
							<PoolRow
								key={pool.asset}
								pool={pool}
								hasAccount={!!account}
								delayMs={index * poolStaggerMs}
								onManage={() => navigate(`/liquidity/${pool.asset}${search}`)}
							/>
						))}
					</tbody>
				</DataTable.Root>
				{notice && <p className={styles.notice}>{notice}</p>}
			</CardWrapper>
			<Suspense fallback={null}>
				<ReserveHistory assets={SwapPoolTokens} staggerMs={poolStaggerMs} />
			</Suspense>
		</>
	)
}
