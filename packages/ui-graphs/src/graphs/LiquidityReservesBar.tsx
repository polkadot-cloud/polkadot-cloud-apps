// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import type { ChartOptions } from 'chart.js'
import {
	BarElement,
	CategoryScale,
	Chart as ChartJS,
	LinearScale,
	Tooltip,
} from 'chart.js'
import { Bar } from 'react-chartjs-2'

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip)

export interface ReserveSeries {
	unit: string
	color: string
	borderColor?: string
	values: (string | null)[]
}

interface Props {
	label: string
	dates: string[]
	series: [ReserveSeries, ReserveSeries]
	locale?: string
	textColor: string
	gridColor: string
}

const axes = ['dot', 'asset'] as const

export const LiquidityReservesBar = ({
	label,
	dates,
	series,
	locale,
	textColor,
	gridColor,
}: Props) => {
	const dateFormat = new Intl.DateTimeFormat(locale, {
		month: 'short',
		day: 'numeric',
		timeZone: 'UTC',
	})
	const tooltipDate = new Intl.DateTimeFormat(locale, {
		dateStyle: 'medium',
		timeZone: 'UTC',
	})
	const exactAmount = new Intl.NumberFormat(locale, {
		maximumFractionDigits: 20,
	})
	const reserveAxis = (
		unit: string,
		position: 'left' | 'right',
	): NonNullable<ChartOptions<'bar'>['scales']>[string] => ({
		type: 'linear',
		position,
		beginAtZero: true,
		grace: '6%',
		border: { display: false },
		grid: { drawOnChartArea: position === 'left', color: gridColor },
		title: { display: true, text: unit, color: textColor },
		ticks: {
			color: textColor,
			maxTicksLimit: 5,
			format: { notation: 'compact', maximumSignificantDigits: 3 },
		},
	})

	return (
		<Bar
			role="img"
			aria-label={label}
			data={{
				labels: dates,
				datasets: series.map(({ unit, color, borderColor, values }, index) => ({
					label: unit,
					backgroundColor: color,
					borderColor,
					borderWidth: borderColor ? 1 : 0,
					yAxisID: axes[index],
					data: values.map((value) => (value === null ? null : Number(value))),
					borderRadius: 4,
					borderSkipped: false,
					maxBarThickness: 26,
				})),
			}}
			options={{
				locale,
				maintainAspectRatio: false,
				animation: false,
				interaction: { mode: 'index', intersect: false },
				plugins: {
					legend: { display: false },
					tooltip: {
						filter: ({ raw }) => raw !== null,
						callbacks: {
							title: ([item]) =>
								item ? tooltipDate.format(new Date(item.label)) : '',
							label: ({ datasetIndex, dataIndex }) => {
								const { values, unit } = series[datasetIndex]
								const amount = values[dataIndex]
								return amount === null
									? ''
									: `${exactAmount.format(amount as `${number}`)} ${unit}`
							},
						},
					},
				},
				scales: {
					x: {
						border: { display: false },
						grid: { display: false },
						ticks: {
							color: textColor,
							maxRotation: 0,
							maxTicksLimit: 7,
							callback: (value) =>
								dateFormat.format(new Date(dates[Number(value)])),
						},
					},
					dot: reserveAxis(series[0].unit, 'left'),
					asset: reserveAxis(series[1].unit, 'right'),
				},
			}}
		/>
	)
}
