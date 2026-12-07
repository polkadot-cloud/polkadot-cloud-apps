// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import classNames from 'classnames'
import { AssetHubPoolTokens, assetHubDecimals } from 'consts/assetHub'
import { getFeeTokenIcon } from 'consts/stablecoins'
import { getThemeElement } from 'hooks/useTheme'
import { formatUnits, percentage, tokenAmount } from 'library/AssetHub'
import { VisuallyHidden } from 'radix-ui'
import { useTranslation } from 'react-i18next'
import { useLocation, useNavigate } from 'react-router-dom'
import type { AssetHubPool, AssetHubToken, ImportedAccount } from 'types'
import { CardWrapper } from 'ui-app/Card'
import { PageTabs } from 'ui-app/PageTabs'
import { ButtonSecondary } from 'ui-buttons'
import { DataTable, Loader, Tooltip } from 'ui-core/base'
import { formatCompactNumber } from 'utils'
import styles from './index.module.scss'

type PoolTab = 'pools' | 'positions'

const reserveDisplayDecimals = 4
const rowStaggerMs = 60

const groupReserveAmount = (amount: string) =>
	amount.replace(/^\d+/, (whole) => BigInt(whole).toLocaleString('en-US'))

const formatReserve = (amount: bigint, token: AssetHubToken) => {
	const scale = 10n ** BigInt(assetHubDecimals(token) - reserveDisplayDecimals)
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
	tab,
	onTabChange,
}: {
	pools?: AssetHubPool[]
	loading: boolean
	account: ImportedAccount | null
	tab: PoolTab
	onTabChange: (tab: PoolTab) => void
}) => {
	const { t } = useTranslation('swap')
	const navigate = useNavigate()
	const { search } = useLocation()
	const needsAccount = tab === 'positions' && !account
	const shown = pools?.filter((pool) => tab === 'pools' || pool.lpBalance > 0n)

	return (
		<>
			<PageTabs
				tabs={[
					{
						title: t('pools'),
						active: tab === 'pools',
						onClick: () => onTabChange('pools'),
					},
					{
						title: t('yourPositions'),
						active: tab === 'positions',
						onClick: () => onTabChange('positions'),
					},
				]}
			/>
			{loading && !needsAccount && (
				<VisuallyHidden.Root role="status">
					{t('loadingPools')}
				</VisuallyHidden.Root>
			)}
			{needsAccount ? (
				<p className={styles.notice}>{t('selectAccountForPositions')}</p>
			) : (
				(pools || loading) && (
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
								aria-hidden={loading || undefined}
								className={loading ? undefined : styles.poolRows}
							>
								{loading &&
									AssetHubPoolTokens.map((token) => (
										<PoolPlaceholder key={token} />
									))}
								{shown?.map((pool, index) => (
									<DataTable.Row
										key={pool.asset}
										style={{ animationDelay: `${index * rowStaggerMs}ms` }}
									>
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
											<span className={styles.tableValue}>
												{percentage(pool.fee)}
											</span>
										</DataTable.Cell>
										<DataTable.Cell>
											<span className={styles.tableValue}>
												{account && pool.lpSupply > 0n
													? `${formatUnits((pool.lpBalance * 1_000_000n) / pool.lpSupply, 4)}%`
													: '—'}
											</span>
											{pool.lpBalance > 0n && pool.lpSupply > 0n && (
												<small className={styles.tableDetail}>
													{tokenAmount(
														(pool.lpBalance * pool.reserveAsset) /
															pool.lpSupply,
														pool.asset,
													)}{' '}
													{pool.asset} +{' '}
													{tokenAmount(
														(pool.lpBalance * pool.reserveDot) / pool.lpSupply,
														'DOT',
													)}{' '}
													DOT
												</small>
											)}
										</DataTable.Cell>
										<DataTable.Cell>
											<ButtonSecondary
												text={t('manage')}
												className={styles.manage}
												onClick={() =>
													navigate(`/liquidity/${pool.asset}${search}`)
												}
											/>
										</DataTable.Cell>
									</DataTable.Row>
								))}
							</tbody>
						</DataTable.Root>
						{shown?.length === 0 && (
							<p className={styles.notice}>
								{t(tab === 'positions' ? 'noPositions' : 'noPools')}
							</p>
						)}
					</CardWrapper>
				)
			)}
		</>
	)
}
