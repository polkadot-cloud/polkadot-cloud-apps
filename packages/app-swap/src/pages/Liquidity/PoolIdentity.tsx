// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import { getFeeTokenIcon } from 'consts/stablecoins'
import type { ReactNode } from 'react'
import type { SwapPoolToken } from 'types'
import styles from './index.module.scss'

export const poolStaggerMs = 60

export const PoolIdentity = ({
	asset,
	children,
}: {
	asset: SwapPoolToken
	children: ReactNode
}) => (
	<div className={styles.poolIdentity}>
		<span className={styles.poolIcons} aria-hidden="true">
			<img src={getFeeTokenIcon('DOT')} alt="" />
			<img src={getFeeTokenIcon(asset)} alt="" />
		</span>
		{children}
	</div>
)
