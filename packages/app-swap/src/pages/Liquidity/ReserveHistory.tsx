// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import { getFeeTokenIcon } from 'consts/stablecoins'
import { SwapPoolTokens, swapAssetId } from 'consts/swap'
import { useThemeValues } from 'hooks/useThemeValues'
import {
	type LiquidityReserveSnapshot,
	useLiquidityReserves,
} from 'plugin-staking-api'
import { useId, useState } from 'react'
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

const maxDays = 90
const ranges = [7, 30, maxDays]
const dotColor = '#009d78'
const assetColor = '#7545ee'

const PoolReserveHistory = ({
	asset,
	dates,
	snapshots,
}: {
	asset: SwapPoolToken
	dates: string[]
	snapshots: LiquidityReserveSnapshot[]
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
	const amounts = [
		{ unit: 'DOT', color: dotColor, key: 'reserveDot' },
		{ unit: asset, color: assetColor, key: 'reserveAsset' },
	] as const
	const compact = new Intl.NumberFormat(locale, {
		notation: 'compact',
		maximumSignificantDigits: 5,
	})
	const snapshotDate = new Intl.DateTimeFormat(locale, {
		dateStyle: 'medium',
		timeZone: 'UTC',
	})
	const toSeries = ({ unit, color, key }: (typeof amounts)[number]) => ({
		unit,
		color,
		values: daily.map((row) =>
			row ? tokenAmount(BigInt(row[key]), unit) : null,
		),
	})

	return (
		<CardWrapper as="article" aria-labelledby={titleId}>
			<div className={styles.cardHeader}>
				<div>
					<div className={poolStyles.poolIdentity}>
						<span className={poolStyles.poolIcons} aria-hidden="true">
							<img src={getFeeTokenIcon('DOT')} alt="" />
							<img src={getFeeTokenIcon(asset)} alt="" />
						</span>
						<h3 id={titleId}>{pair}</h3>
					</div>
					{latest && (
						<p className={styles.snapshotDate}>
							{t('reservesAsOf', {
								date: snapshotDate.format(new Date(latest.date)),
							})}
						</p>
					)}
				</div>
				{latest && (
					<dl className={styles.amounts}>
						{amounts.map(({ unit, color, key }) => {
							const amount = tokenAmount(BigInt(latest[key]), unit)
							return (
								<div key={unit}>
									<dt>
										<span style={{ backgroundColor: color }} />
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

const ReserveHistory = () => {
	const { t } = useTranslation('swap')
	const headingId = useId()
	const [days, setDays] = useState(30)
	const { data, error, loading, refetch } = useLiquidityReserves(maxDays)
	const today = startOfUTCDay(new Date())
	const dates = Array.from({ length: days }, (_, index) =>
		subUTCDays(today, days - 1 - index)
			.toISOString()
			.slice(0, 10),
	)

	return (
		<section className={styles.history} aria-labelledby={headingId}>
			<div className={styles.heading}>
				<h2 id={headingId}>{t('reserveHistory')}</h2>
				<fieldset
					className={styles.ranges}
					aria-label={t('reserveHistoryRange')}
				>
					{ranges.map((range) => (
						<button
							key={range}
							type="button"
							aria-pressed={days === range}
							onClick={() => setDays(range)}
						>
							{t('reserveRangeDays', { count: range })}
						</button>
					))}
				</fieldset>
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
				SwapPoolTokens.map((asset) => (
					<PoolReserveHistory
						key={asset}
						asset={asset}
						dates={dates}
						snapshots={data?.liquidityReserves ?? []}
					/>
				))
			)}
		</section>
	)
}

export default ReserveHistory
