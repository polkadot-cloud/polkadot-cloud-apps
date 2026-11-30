// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import {
	CategoryScale,
	Chart as ChartJS,
	Legend,
	LinearScale,
	LineElement,
	PointElement,
	Tooltip,
} from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(
	CategoryScale,
	LinearScale,
	LineElement,
	PointElement,
	Legend,
	Tooltip,
)

interface Series {
	label: string
	axisTitle: string
	color: string
	values: (number | null)[]
}

interface Props {
	xLabels: (number | string)[]
	xTitle: string
	solid: Series & { valueFormat?: Intl.NumberFormatOptions }
	dashed: Series
	textColor: string
	locale?: string
	beginAtZero?: boolean
}

const axisTitle = (text: string, color: string) => ({
	display: true,
	text,
	color,
})

const dataset = (series: Series, yAxisID: string) => ({
	label: series.label,
	data: series.values,
	yAxisID,
	borderColor: series.color,
	backgroundColor: series.color,
})

export const DualAxisLine = ({
	xLabels,
	xTitle,
	solid,
	dashed,
	textColor,
	locale,
	beginAtZero,
}: Props) => {
	const compactTicks = new Intl.NumberFormat(locale, {
		notation: 'compact',
		maximumSignificantDigits: 15,
	})
	return (
		<Line
			role="img"
			aria-label={`${solid.label} / ${dashed.label}`}
			data={{
				labels: xLabels,
				datasets: [
					{
						...dataset(solid, 'solid'),
						// Draw the solid line first so the dashes stay visible at crossings.
						order: 1,
					},
					{
						...dataset(dashed, 'dashed'),
						borderDash: [9, 7],
						pointRadius: ({ dataIndex }) =>
							dashed.values[dataIndex - 1] == null &&
							dashed.values[dataIndex + 1] == null
								? 2
								: 0,
					},
				],
			}}
			options={{
				locale,
				responsive: true,
				maintainAspectRatio: false,
				spanGaps: false,
				interaction: { mode: 'index', intersect: false },
				elements: { point: { radius: 1 }, line: { borderWidth: 2 } },
				plugins: {
					legend: {
						reverse: true,
						labels: { color: textColor, boxWidth: 30, boxHeight: 0 },
					},
				},
				scales: {
					x: {
						title: axisTitle(xTitle, textColor),
						ticks: { maxTicksLimit: 8, color: textColor },
						grid: { display: false },
					},
					solid: {
						type: 'linear',
						position: 'left',
						beginAtZero,
						title: axisTitle(solid.axisTitle, solid.color),
						ticks: {
							color: solid.color,
							format: solid.valueFormat,
							callback: (value) => compactTicks.format(Number(value)),
						},
					},
					dashed: {
						type: 'linear',
						position: 'right',
						beginAtZero,
						title: axisTitle(dashed.axisTitle, dashed.color),
						ticks: { precision: 0, color: dashed.color },
						grid: { drawOnChartArea: false },
					},
				},
			}}
		/>
	)
}
