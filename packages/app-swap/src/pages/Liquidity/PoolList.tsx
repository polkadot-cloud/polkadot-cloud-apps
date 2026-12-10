// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import classNames from 'classnames'
import { PERMILL } from 'consts/math'
import { getFeeTokenIcon } from 'consts/stablecoins'
import { SwapPoolTokens, swapDecimals } from 'consts/swap'
import { liquidityPosition } from 'dedot-api/assetHub/math'
import { getThemeElement } from 'hooks/useTheme'
import { VisuallyHidden } from 'radix-ui'
import { useTranslation } from 'react-i18next'
import {
	Link,
	useLocation,
	useNavigate,
	useSearchParams,
} from 'react-router-dom'
import type { AssetHubPool, ImportedAccount, SwapToken } from 'types'
import { CardWrapper } from 'ui-app/Card'
import { PageTabs } from 'ui-app/PageTabs'
import { ButtonSecondary } from 'ui-buttons'
import { DataTable, Loader, Tooltip } from 'ui-core/base'
import { formatCompactNumber } from 'utils'
import { formatUnits, percentage, tokenAmount } from '../../library/Swap'
import styles from './index.module.scss'

const reserveDisplayDecimals = 4
const rowStaggerMs = 60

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
				styles.reserveTrigger,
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

const PoolRow = ({
	pool,
	hasAccount,
	delayMs,
	poolPath,
	onManage,
}: {
	pool: AssetHubPool
	hasAccount: boolean
	delayMs: number
	poolPath: string
	onManage?: () => void
}) => {
	const { t } = useTranslation('swap')
	const position = liquidityPosition(pool)
	const share =
		hasAccount && pool.lpSupply > 0n
			? percentage(Number((pool.lpBalance * PERMILL) / pool.lpSupply))
			: '—'

	return (
		<DataTable.Row style={{ animationDelay: `${delayMs}ms` }}>
			<DataTable.Cell scope="row">
				<div className={styles.poolIdentity}>
					<span className={styles.poolIcons} aria-hidden="true">
						<img src={getFeeTokenIcon('DOT')} alt="" />
						<img src={getFeeTokenIcon(pool.asset)} alt="" />
					</span>
					<div>
						<DataTable.Label>
							{onManage ? (
								`DOT / ${pool.asset}`
							) : (
								<span data-pool-action={pool.asset}>
									<Link className={styles.poolLink} to={poolPath}>
										DOT / {pool.asset}
									</Link>
								</span>
							)}
						</DataTable.Label>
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
				<span className={styles.tableValue}>{share}</span>
				{position && (
					<small className={styles.tableDetail}>
						{tokenAmount(position.asset, pool.asset)} {pool.asset} +{' '}
						{tokenAmount(position.dot, 'DOT')} DOT
					</small>
				)}
			</DataTable.Cell>
			{onManage && (
				<DataTable.Cell>
					<div data-pool-action={pool.asset}>
						<ButtonSecondary
							text={t('manage')}
							className={styles.manage}
							onClick={onManage}
						/>
					</div>
				</DataTable.Cell>
			)}
		</DataTable.Row>
	)
}

const PoolPlaceholder = ({ canSign }: { canSign: boolean }) => (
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
		{canSign && (
			<DataTable.Cell>
				<Loader
					className={classNames(styles.placeholder, styles.placeholderAction)}
				/>
			</DataTable.Cell>
		)}
	</DataTable.Row>
)

export const PoolList = ({
	pools,
	loading,
	account,
	canSign,
}: {
	pools?: AssetHubPool[]
	loading: boolean
	account: ImportedAccount | null
	canSign: boolean
}) => {
	const { t } = useTranslation('swap')
	const navigate = useNavigate()
	const { search } = useLocation()
	const [params, setParams] = useSearchParams()
	const tab = params.get('tab') === 'positions' ? 'positions' : 'pools'
	const selectTab = (value: 'pools' | 'positions') => {
		const next = new URLSearchParams(params)
		next.set('tab', value)
		setParams(next, { replace: true })
	}
	const needsAccount = tab === 'positions' && !account
	const shown = pools?.filter((pool) => tab === 'pools' || pool.lpBalance > 0n)

	return (
		<>
			<PageTabs
				tabs={[
					{
						title: t('pools'),
						active: tab === 'pools',
						onClick: () => selectTab('pools'),
					},
					{
						title: t('yourPositions'),
						active: tab === 'positions',
						onClick: () => selectTab('positions'),
					},
				]}
			/>
			{loading && !needsAccount && (
				<VisuallyHidden.Root role="status">
					{t('loadingPools')}
				</VisuallyHidden.Root>
			)}
			{needsAccount && (
				<p className={styles.notice}>{t('selectAccountForPositions')}</p>
			)}
			{!needsAccount && (pools || loading) && (
				<CardWrapper
					aria-busy={loading}
					className={styles.poolCard}
					style={{ padding: '0.75rem 0' }}
				>
					<DataTable.Root
						label={t(tab === 'positions' ? 'yourPositions' : 'pools')}
					>
						<colgroup>
							<col className={styles.poolColumn} />
							<col className={styles.reserveColumn} />
							<col className={styles.feeColumn} />
							<col />
							{canSign && <col className={styles.actionColumn} />}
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
									...(canSign
										? [
												<VisuallyHidden.Root>
													{t('options')}
												</VisuallyHidden.Root>,
											]
										: []),
								]}
							/>
						</DataTable.Head>
						<tbody
							aria-hidden={loading || undefined}
							className={loading ? undefined : styles.poolRows}
						>
							{loading &&
								SwapPoolTokens.map((token) => (
									<PoolPlaceholder key={token} canSign={canSign} />
								))}
							{shown?.map((pool, index) => {
								const poolPath = `/liquidity/${pool.asset}${search}`
								return (
									<PoolRow
										key={pool.asset}
										pool={pool}
										hasAccount={!!account}
										delayMs={index * rowStaggerMs}
										poolPath={poolPath}
										onManage={canSign ? () => navigate(poolPath) : undefined}
									/>
								)
							})}
						</tbody>
					</DataTable.Root>
					{shown?.length === 0 && (
						<p className={styles.notice}>
							{t(tab === 'positions' ? 'noPositions' : 'noPools')}
						</p>
					)}
				</CardWrapper>
			)}
		</>
	)
}
