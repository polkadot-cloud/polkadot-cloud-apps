// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import { planckToUnit } from '@polkadot-cloud/utils'
import { getStakingChainData } from 'consts/util'
import { format, fromUnixTime } from 'date-fns'
import { useDateFormat } from 'hooks/useDateFormat'
import { useThemeValues } from 'hooks/useThemeValues'
import { useValidatorEraPoints, useValidatorRewards } from 'plugin-staking-api'
import { useTranslation } from 'react-i18next'
import type { NetworkId } from 'types'
import { Spinner } from 'ui-core/base'
import { DualAxisLine } from 'ui-graphs'

interface Props {
	network: NetworkId
	validator: string
	fromEra: number
}

interface Entry {
	start: number
	reward: number | null
	points: number | null
}

export const RecentPerformance = (params: Props) => {
	const { t, i18n } = useTranslation()
	const { getThemeValue } = useThemeValues()
	const dateFormat = useDateFormat(i18n.resolvedLanguage)
	const { units, unit } = getStakingChainData(params.network)
	const rewardsQuery = useValidatorRewards(params)
	const pointsQuery = useValidatorEraPoints(params)
	const rewards =
		rewardsQuery.loading || rewardsQuery.error
			? []
			: rewardsQuery.data.validatorRewards
	const points =
		pointsQuery.loading || pointsQuery.error
			? []
			: pointsQuery.data.validatorEraPoints

	const byEra = new Map<number, Entry>()
	for (const { era, start, reward } of rewards) {
		byEra.set(era, {
			start,
			reward: Number(planckToUnit(reward, units)),
			points: null,
		})
	}
	for (const { era, start, points: eraPoints } of points) {
		const entry = byEra.get(era)
		byEra.set(era, {
			start: entry?.start ?? start,
			reward: entry?.reward ?? null,
			points: Number(eraPoints),
		})
	}
	const entries = [...byEra].sort(([a], [b]) => a - b).map(([, entry]) => entry)
	if (!entries.length) {
		return rewardsQuery.loading || pointsQuery.loading ? (
			<Spinner />
		) : (
			<p>{t('notAvailable', { ns: 'app' })}</p>
		)
	}

	const pointsLabel = t('eraPoints', { ns: 'app' })
	return (
		<DualAxisLine
			xLabels={entries.map(({ start }) =>
				format(fromUnixTime(start), 'dd MMM', { locale: dateFormat }),
			)}
			xTitle={t('date', { ns: 'app' })}
			solid={{
				label: `${t('rewards', { ns: 'app' })} (${unit})`,
				axisTitle: unit,
				color: getThemeValue('--gray-800'),
				values: entries.map(({ reward }) => reward),
				valueFormat: { maximumFractionDigits: units },
			}}
			dashed={{
				label: pointsLabel,
				axisTitle: pointsLabel,
				color: getThemeValue('--gray-1000'),
				values: entries.map(({ points }) => points),
			}}
			textColor={getThemeValue('--gray-900')}
			locale={i18n.resolvedLanguage}
			beginAtZero
		/>
	)
}
