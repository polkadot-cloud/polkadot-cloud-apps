// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import type { Ref } from 'react'
import classes from './index.module.scss'

export type SendFormHeaderProps = {
	title: string
	subtitle: string
	label?: string
	headingRef?: Ref<HTMLHeadingElement>
}

export const Header = ({
	title,
	subtitle,
	label,
	headingRef,
}: SendFormHeaderProps) => (
	<header className={classes.header}>
		<h1
			className={classes.title}
			ref={headingRef}
			tabIndex={headingRef ? -1 : undefined}
		>
			{title}
			{label && <span className={classes.label}>{label}</span>}
		</h1>
		<p className={classes.subtitle}>{subtitle}</p>
	</header>
)
