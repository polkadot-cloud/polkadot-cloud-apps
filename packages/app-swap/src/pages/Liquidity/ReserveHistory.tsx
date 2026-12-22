// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import { getFeeTokenColor, getFeeTokenIcon } from 'consts/stablecoins'
import { swapAssetId } from 'consts/swap'
import { getThemeElement } from 'hooks/useTheme'
import { useThemeValues } from 'hooks/useThemeValues'
import {
	type LiquidityReserveSnapshot,
	useLiquidityReserves,
} from 'plugin-staking-api'
import { memo, useId } from 'react'
import { useTranslation } from 'react-i18next'
import type { SwapPoolToken } from 'types'
import { CardWrapper } from 'ui-app/Card'
import { ButtonSecondary } from 'ui-buttons'
import { LiquidityReservesBar } from 'ui-graphs'
import { startOfUTCDay, subUTCDays } from 'utils'
import { ExchangeNotice } from '../../library/ExchangeNotice'
import { tokenAmount } from '../../library/Swap'
import poolStyles from './index.module.scss'
import styles from './ReserveHistory.module.scss'

const historyDays = 30

const PoolReserveHistory = ({
	asset,
	dates,
	snapshots,
	delayMs,
}: {
	asset: SwapPoolToken
	dates: string[]
	snapshots: LiquidityReserveSnapshot[]
	delayMs: number
}) => {
	const { t, i18n } = useTranslation('swap')
	const { getThemeValue } = useThemeValues()
	const titleId = useId()
	const locale = i18n.resolvedLanguage
	const assetId = swapAssetId(asset)
	const byDate = new Map(
		snapshots
			.filter((row) => row.assetId === assetId)
			.map((row) => [row.date, row]),
	)
	const daily = dates.map((date) => byDate.get(date))
	const latest = daily.findLast((row) => row !== undefined)
	const pair = `DOT / ${asset}`
	const assetBorderColor =
		asset === 'dotUSD' && getThemeElement()?.classList.contains('dark')
			? getThemeValue('--gray-700')
			: undefined
	const amounts = [
		{
			unit: 'DOT',
			color: getThemeValue('--gray-800') || '#626672',
			borderColor: undefined,
			key: 'reserveDot',
		},
		{
			unit: asset,
			color: getFeeTokenColor(asset),
			borderColor: assetBorderColor,
			key: 'reserveAsset',
		},
	] as const
	const compact = new Intl.NumberFormat(locale, {
		notation: 'compact',
		maximumSignificantDigits: 5,
	})
	const toSeries = ({
		unit,
		color,
		borderColor,
		key,
	}: (typeof amounts)[number]) => ({
		unit,
		color,
		borderColor,
		values: daily.map((row) =>
			row ? tokenAmount(BigInt(row[key]), unit) : null,
		),
	})

	return (
		<CardWrapper
			as="article"
			aria-labelledby={titleId}
			className={poolStyles.poolHistoryCard}
			style={{ animationDelay: `${delayMs}ms` }}
		>
			<div className={styles.cardHeader}>
				<div className={poolStyles.poolIdentity}>
					<span className={poolStyles.poolIcons} aria-hidden="true">
						<img src={getFeeTokenIcon('DOT')} alt="" />
						<img src={getFeeTokenIcon(asset)} alt="" />
					</span>
					<h3 id={titleId}>{pair}</h3>
				</div>
				{latest && (
					<dl className={styles.amounts}>
						{amounts.map(({ unit, color, borderColor, key }) => {
							const amount = tokenAmount(BigInt(latest[key]), unit)
							return (
								<div key={unit}>
									<dt>
										<span
											style={{
												backgroundColor: color,
												border: borderColor
													? `1px solid ${borderColor}`
													: undefined,
											}}
										/>
										{unit}
									</dt>
									<dd title={`${amount} ${unit}`}>
										{compact.format(Number(amount))}
									</dd>
								</div>
							)
						})}
					</dl>
				)}
			</div>
			{latest ? (
				<div className={styles.chartScroll}>
					<div
						className={styles.chart}
						style={{ minWidth: 110 + dates.length * 10 }}
					>
						<LiquidityReservesBar
							label={t('reserveChartLabel', { pair })}
							dates={dates}
							series={[toSeries(amounts[0]), toSeries(amounts[1])]}
							locale={locale}
							textColor={getThemeValue('--text-tertiary')}
							gridColor={getThemeValue('--grid-secondary')}
						/>
					</div>
				</div>
			) : (
				<p className={styles.empty}>{t('noReserveHistory')}</p>
			)}
		</CardWrapper>
	)
}

const ReserveHistory = ({
	assets,
	staggerMs,
}: {
	assets: SwapPoolToken[]
	staggerMs: number
}) => {
	const { t } = useTranslation('swap')
	const headingId = useId()
	const { data, error, loading, refetch } = useLiquidityReserves(historyDays)
	const today = startOfUTCDay(new Date())
	const dates = Array.from({ length: historyDays }, (_, index) =>
		subUTCDays(today, historyDays - 1 - index)
			.toISOString()
			.slice(0, 10),
	)

	return (
		<section className={styles.history} aria-labelledby={headingId}>
			<div className={styles.heading}>
				<h2 id={headingId}>{t('reserveHistory')}</h2>
				<span className={styles.historyRange}>
					{t('reserveRangeDays', { count: historyDays })}
				</span>
			</div>
			{loading ? (
				<p className={poolStyles.notice} role="status">
					{t('loadingReserveHistory')}
				</p>
			) : error ? (
				<ExchangeNotice
					status="danger"
					action={
						<ButtonSecondary
							text={t('retry')}
							onClick={() => void refetch().catch(() => undefined)}
						/>
					}
				>
					{t('reserveHistoryUnavailable')}
				</ExchangeNotice>
			) : (
				assets.map((asset, index) => (
					<PoolReserveHistory
						key={asset}
						asset={asset}
						dates={dates}
						snapshots={data?.liquidityReserves ?? []}
						delayMs={index * staggerMs}
					/>
				))
			)}
		</section>
	)
}

export default memo(ReserveHistory)
