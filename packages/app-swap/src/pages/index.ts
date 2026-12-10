// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import {
	faArrowRightArrowLeft,
	faArrowsRotate,
	faArrowsTurnToDots,
	faPaperPlane,
} from '@fortawesome/free-solid-svg-icons'
import type { PageItem } from 'types'
import { Bridge } from './Bridge'
import { Liquidity } from './Liquidity'
import { Send } from './Send'
import { Swap } from './Swap'

export const pages: (PageItem & { path?: string })[] = [
	{
		key: 'swap',
		titleNamespace: 'swap',
		hash: '/',
		Entry: Swap,
		faIcon: faArrowsRotate,
	},
	{ key: 'send', hash: '/send', Entry: Send, faIcon: faPaperPlane },
	{
		key: 'bridge',
		titleNamespace: 'swap',
		hash: '/bridge',
		Entry: Bridge,
		faIcon: faArrowRightArrowLeft,
	},
	{
		key: 'liquidity',
		titleNamespace: 'swap',
		hash: '/liquidity',
		path: '/liquidity/:asset?',
		Entry: Liquidity,
		faIcon: faArrowsTurnToDots,
	},
].map((page) => ({
	...page,
	category: 0,
	uri: `${import.meta.env.BASE_URL}${page.hash.slice(1)}`,
	advanced: false,
}))
