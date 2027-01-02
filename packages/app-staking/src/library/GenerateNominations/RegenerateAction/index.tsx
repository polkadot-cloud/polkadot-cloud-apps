// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import CloudSVG from 'assets/icons/cloud.svg?react'
import { useNominationHealth } from 'hooks/useNominationHealth'
import { type ReactNode, useId, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { MenuPopover } from '../Controls/MenuPopover'
import classes from './index.module.scss'

type RegenerationMethod = 'Optimal Selection' | 'Cloud Validators'

const MethodCard = ({
	children,
	disabled,
	onClick,
	subtitle,
	title,
}: {
	children: ReactNode
	disabled: boolean
	onClick: () => void
	subtitle: string
	title: string
}) => {
	const id = useId()

	return (
		<button
			aria-describedby={`${id}-description`}
			aria-labelledby={`${id}-title`}
			className={classes.card}
			disabled={disabled}
			onClick={onClick}
			type="button"
		>
			{children}
			<span className={classes.copy}>
				<span className={classes.title} id={`${id}-title`}>
					{title}
				</span>
				<span className={classes.subtitle} id={`${id}-description`}>
					{subtitle}
				</span>
			</span>
			<span aria-hidden className={classes.arrow}>
				<FontAwesomeIcon icon={faArrowRight} />
			</span>
		</button>
	)
}

export const RegenerateAction = ({
	children,
	disabled = false,
	onRegenerate,
}: {
	children: ReactNode
	disabled?: boolean
	onRegenerate: (method: RegenerationMethod) => void
}) => {
	const { t } = useTranslation('app')
	const { retainmentStatsEnabled } = useNominationHealth()
	const [open, setOpen] = useState(false)

	const regenerate = (method: RegenerationMethod) => {
		onRegenerate(method)
		setOpen(false)
	}

	return (
		<MenuPopover
			align="start"
			content={
				<div className={classes.container}>
					<div className={classes.heading}>{t('method')}</div>
					{retainmentStatsEnabled && (
						<MethodCard
							disabled={disabled}
							onClick={() => regenerate('Cloud Validators')}
							title={t('cloudValidators')}
							subtitle={t('cloudValidatorsSubtitle')}
						>
							<CloudSVG aria-hidden="true" className={classes.cloud} />
						</MethodCard>
					)}
					<MethodCard
						disabled={disabled}
						onClick={() => regenerate('Optimal Selection')}
						title={t('optimalSelection')}
						subtitle={t(
							retainmentStatsEnabled
								? 'optimalSelectionRegenerateSubtitle'
								: 'optimalSelectionSubtitle',
						)}
					>
						<span aria-hidden className={classes.candidateList}>
							{[0, 1, 2, 3, 4].map((row) => (
								<span className={classes.candidateRow} key={row} />
							))}
						</span>
					</MethodCard>
				</div>
			}
			disabled={disabled}
			onOpenChange={setOpen}
			open={open}
			width="min(380px, calc(100vw - 2rem))"
		>
			{children}
		</MenuPopover>
	)
}
