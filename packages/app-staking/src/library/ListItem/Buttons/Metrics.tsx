// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import { faChartLine } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { usePlugins } from 'hooks/usePlugins'
import { useTranslation } from 'react-i18next'
import { ListItem } from 'ui-app/ListItem'
import { HeaderButton } from 'ui-core/list'
import { useOverlay } from 'ui-overlay'
import { validatorMetricsConfig } from '../../../canvas/ValidatorMetrics/config'
import type { MetricsProps } from '../types'

export const Metrics = ({ display, address, outline, wide }: MetricsProps) => {
	const { t } = useTranslation()
	const { pluginEnabled } = usePlugins()
	const { openCanvas } = useOverlay().canvas

	if (!pluginEnabled('staking_api')) return null

	const label = t('metrics', { ns: 'app' })
	const button = (
		<HeaderButton outline={outline} withText>
			<button
				aria-label={label}
				title={label}
				type="button"
				onClick={() => openCanvas(validatorMetricsConfig(address, display))}
			>
				{wide && (
					<FontAwesomeIcon
						aria-hidden="true"
						data-compact-icon
						icon={faChartLine}
					/>
				)}
				<span>{label}</span>
			</button>
		</HeaderButton>
	)

	return wide ? <ListItem.Action wide>{button}</ListItem.Action> : button
}
