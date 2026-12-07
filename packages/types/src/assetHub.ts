// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import type { SubmittableExtrinsic } from 'dedot'
import type { HexString } from 'dedot/utils'
import type { SwapPool } from './swap'

export type AssetHubPool = SwapPool & {
	lpToken: number
	lpSupply: bigint
	lpBalance: bigint
	lpFrozen: boolean
	lpMinBalance: bigint
	dotMinBalance: bigint
	assetMinBalance: bigint
	withdrawalFee: number
	minLiquidity: bigint
	fetchedAt: number
}

export type AssetHubMarket = {
	hash: HexString
	block: number
	fetchedAt: number
	pools: AssetHubPool[]
}

export type AssetHubExchange = {
	market: (address?: string) => Promise<AssetHubMarket>
	subscribeMarket: (
		address: string | undefined,
		onUpdate: (market: AssetHubMarket) => void,
		onError: (error: unknown) => void,
	) => () => void
	addLiquidity: (
		pool: AssetHubPool,
		dot: bigint,
		asset: bigint,
		address: string,
		slippageBps: number,
	) => SubmittableExtrinsic
	removeLiquidity: (
		pool: AssetHubPool,
		burn: bigint,
		address: string,
		slippageBps: number,
	) => SubmittableExtrinsic
}
