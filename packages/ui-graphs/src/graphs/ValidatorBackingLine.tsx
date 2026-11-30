// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import { DualAxisLine } from './DualAxisLine'

interface Props {
	entries: { era: number; backing: number | null; nominators: number | null }[]
	labels: { era: string; backing: string; nominators: string }
	colors: { backing: string; nominators: string; text: string }
	unit: string
	locale?: string
}

export const ValidatorBackingLine = ({
	entries,
	labels,
	colors,
	unit,
	locale,
}: Props) => (
	<DualAxisLine
		xLabels={entries.map(({ era }) => era)}
		xTitle={labels.era}
		solid={{
			label: `${labels.backing} (${unit})`,
			axisTitle: unit,
			color: colors.backing,
			values: entries.map(({ backing }) => backing),
		}}
		dashed={{
			label: labels.nominators,
			axisTitle: labels.nominators,
			color: colors.nominators,
			values: entries.map(({ nominators }) => nominators),
		}}
		textColor={colors.text}
		locale={locale}
	/>
)
