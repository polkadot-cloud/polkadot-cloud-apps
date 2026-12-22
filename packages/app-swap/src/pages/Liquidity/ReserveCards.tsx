// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import { getFeeTokenColor } from 'consts/stablecoins'
import type { LiquidityReserveHistory } from 'data-gate'
import { useTheme } from 'hooks/useTheme'
import { useThemeValues } from 'hooks/useThemeValues'
import { useTranslation } from 'react-i18next'
import { CardWrapper } from 'ui-app/Card'
import { LiquidityReservesBar, type ReserveSeries } from 'ui-graphs'
import { tokenAmount } from '../../library/Swap'
import poolStyles from './index.module.scss'
import { PoolIdentity, poolStaggerMs } from './PoolIdentity'
import styles from './ReserveHistory.module.scss'

const ReserveAmounts = ({
	series,
	index,
	compact,
}: {
	series: ReserveSeries[]
	index: number
	compact: Intl.NumberFormat
}) => (
	<dl className={styles.amounts}>
		{series.map(({ unit, color, borderColor, values }) => (
			<div key={unit}>
				<dt>
					<span style={{ backgroundColor: color, borderColor }} />
					{unit}
				</dt>
				<dd title={`${values[index]} ${unit}`}>
					{compact.format(Number(values[index]))}
				</dd>
			</div>
		))}
	</dl>
)

const ReserveCards = ({ dates, pools }: LiquidityReserveHistory) => {
	const { t, i18n } = useTranslation('swap')
	const { mode } = useTheme()
	const { getThemeValue } = useThemeValues()
	const locale = i18n.resolvedLanguage
	const compact = new Intl.NumberFormat(locale, {
		notation: 'compact',
		maximumSignificantDigits: 5,
	})
	const dotColor = getThemeValue('--gray-800') || '#626672'
	const textColor = getThemeValue('--text-tertiary')
	const gridColor = getThemeValue('--grid-secondary')

	return pools.map(({ asset, daily }, index) => {
		const pair = `DOT / ${asset}`
		const latest = daily.findLastIndex((row) => row !== null)
		const series: [ReserveSeries, ReserveSeries] = [
			{
				unit: 'DOT',
				color: dotColor,
				values: daily.map((row) => row && tokenAmount(row.dot, 'DOT')),
			},
			{
				unit: asset,
				color: getFeeTokenColor(asset),
				borderColor:
					asset === 'dotUSD' && mode === 'dark'
						? getThemeValue('--gray-700')
						: undefined,
				values: daily.map((row) => row && tokenAmount(row.asset, asset)),
			},
		]

		return (
			<CardWrapper
				key={asset}
				as="article"
				aria-label={pair}
				className={poolStyles.poolHistoryCard}
				style={{ animationDelay: `${index * poolStaggerMs}ms` }}
			>
				<div className={styles.cardHeader}>
					<PoolIdentity asset={asset}>
						<h3>{pair}</h3>
					</PoolIdentity>
					{latest >= 0 && (
						<ReserveAmounts series={series} index={latest} compact={compact} />
					)}
				</div>
				{latest < 0 ? (
					<p className={styles.empty}>{t('noReserveHistory')}</p>
				) : (
					<div className={styles.chart}>
						<LiquidityReservesBar
							label={t('reserveChartLabel', { pair })}
							dates={dates}
							series={series}
							locale={locale}
							textColor={textColor}
							gridColor={gridColor}
						/>
					</div>
				)}
			</CardWrapper>
		)
	})
}

export default ReserveCards
