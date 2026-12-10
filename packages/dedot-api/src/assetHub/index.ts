// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import type { PolkadotAssetHubApi } from '@dedot/chaintypes/polkadot-asset-hub'
import {
	SwapPoolTokens,
	SwapQuoteExpiryMs,
	swapAssetId,
	swapLocation,
} from 'consts/swap'
import type { DedotClient, ISubstrateClientAt } from 'dedot'
import type {
	AssetHubExchange,
	AssetHubMarket,
	AssetHubPool,
	SwapPoolToken,
} from 'types'
import { slippageLimit } from 'utils'
import { asTx, hasStorageItem, retryOnUnavailableBlock } from '../util'
import { liquidityContribution, liquidityWithdrawal } from './math'

type AssetHubClient = DedotClient<PolkadotAssetHubApi>
type MarketHead = 'best' | 'finalized'
type AssetLocation = ReturnType<typeof swapLocation>
type PoolDetails = Pick<
	AssetHubPool,
	'asset' | 'lpToken' | 'assetMinBalance' | 'fetchedAt'
> & { fee?: number }

// Pass DOT first so the runtime returns the reserves in DOT/asset order.
const poolPair = (asset: SwapPoolToken): [AssetLocation, AssetLocation] => [
	swapLocation('DOT'),
	swapLocation(asset),
]

const readPool = async (
	at: ISubstrateClientAt<PolkadotAssetHubApi>,
	pool: PoolDetails,
	address?: string,
): Promise<AssetHubPool | undefined> => {
	const { lpToken } = pool
	const { poolAssets } = at.query
	const [reserves, lp, account] = await Promise.all([
		at.call.assetConversionApi.getReserves(...poolPair(pool.asset)),
		poolAssets.asset(lpToken),
		address ? poolAssets.account([lpToken, address]) : undefined,
	])
	if (!reserves || !lp || lp.status !== 'Live' || lp.supply <= 0n) {
		return undefined
	}
	const [reserveDot, reserveAsset] = reserves
	if (reserveDot <= 0n || reserveAsset <= 0n) return undefined

	const { balances, assetConversion } = at.consts
	return {
		...pool,
		reserveDot,
		reserveAsset,
		lpSupply: lp.supply,
		lpBalance: account?.balance ?? 0n,
		lpFrozen: !!account && account.status !== 'Liquid',
		lpMinBalance: lp.minBalance,
		dotMinBalance: balances.existentialDeposit,
		fee: pool.fee ?? assetConversion.lpFee,
		withdrawalFee: assetConversion.liquidityWithdrawalFee,
		minLiquidity: assetConversion.mintMinLiquidity,
	}
}

const readMarket = async (
	api: AssetHubClient,
	address: string | undefined,
	head: MarketHead,
): Promise<AssetHubMarket> => {
	const fetchedAt = Date.now()
	const { hash, number: block } = await api.block[head]()
	// Read reserves, balances and fees from the same block and runtime.
	const at = await api.at(hash)
	const pairs = SwapPoolTokens.map(poolPair)
	const { assets, assetConversion } = at.query
	// Older runtimes only expose the default fee as a constant.
	const hasPoolFees = hasStorageItem(at, 'AssetConversion', 'PoolFees')
	const [assetDetails, poolEntries, feeOverrides] = await Promise.all([
		assets.asset.multi(SwapPoolTokens.map(swapAssetId)),
		// Use queryMulti for the pool maps, which take the asset pair as one tuple key.
		at.queryMulti<(typeof assetConversion.pools)[]>(
			pairs.map((pair) => ({ fn: assetConversion.pools, args: [pair] })),
		),
		hasPoolFees
			? at.queryMulti<(typeof assetConversion.poolFees)[]>(
					pairs.map((pair) => ({ fn: assetConversion.poolFees, args: [pair] })),
				)
			: [],
	])

	const pools = await Promise.all(
		SwapPoolTokens.map((asset, index) => {
			const entry = poolEntries[index]
			const details = assetDetails[index]
			if (!entry || !details) return undefined

			return readPool(
				at,
				{
					asset,
					lpToken: entry.lpToken,
					assetMinBalance: details.minBalance,
					fee: feeOverrides[index],
					fetchedAt,
				},
				address,
			)
		}),
	)
	return {
		hash,
		block,
		fetchedAt,
		pools: pools.filter((pool) => pool !== undefined),
	}
}

const assertFreshPool = ({ fetchedAt }: AssetHubPool) => {
	if (Date.now() - fetchedAt > SwapQuoteExpiryMs) {
		throw new Error('Pool quote expired. Refresh to continue.')
	}
}

export const createAssetHubExchange = (
	api: AssetHubClient,
): AssetHubExchange => {
	const market = (address?: string, head: MarketHead = 'finalized') =>
		retryOnUnavailableBlock(() => readMarket(api, address, head))

	const subscribeMarket: AssetHubExchange['subscribeMarket'] = (
		address,
		onUpdate,
		onError,
	) => {
		let stopped = false
		let refreshing = false
		let refreshQueued = false

		const refresh = async () => {
			if (stopped) return
			if (refreshing) {
				// Coalesce head changes during a read into one refresh of the latest head.
				refreshQueued = true
				return
			}

			refreshing = true
			try {
				const snapshot = await market(address, 'best')
				if (!stopped) onUpdate(snapshot)
			} catch (error) {
				if (!stopped) onError(error)
			} finally {
				refreshing = false
				if (refreshQueued && !stopped) {
					refreshQueued = false
					void refresh()
				}
			}
		}

		// The best head reflects transaction inclusion and reorgs before finality.
		const unsubscribe = api.block.best(() => void refresh())
		return () => {
			stopped = true
			unsubscribe()
		}
	}

	return {
		market,
		subscribeMarket,
		addLiquidity: (pool, dotDesired, assetDesired, address, slippageBps) => {
			assertFreshPool(pool)
			// Cap spending at the desired amounts and apply slippage to the expected contribution.
			const { dot, asset } = liquidityContribution(
				pool,
				dotDesired,
				assetDesired,
			)
			const minDot = slippageLimit(dot, slippageBps)
			const minAsset = slippageLimit(asset, slippageBps)

			return asTx(
				api.tx.assetConversion.addLiquidity(
					...poolPair(pool.asset),
					dotDesired,
					assetDesired,
					minDot,
					minAsset,
					address,
				),
			)
		},
		removeLiquidity: (pool, lpToBurn, address, slippageBps) => {
			assertFreshPool(pool)
			const { dot, asset } = liquidityWithdrawal(pool, lpToBurn)
			const minDot = slippageLimit(dot, slippageBps)
			const minAsset = slippageLimit(asset, slippageBps)

			return asTx(
				api.tx.assetConversion.removeLiquidity(
					...poolPair(pool.asset),
					lpToBurn,
					minDot,
					minAsset,
					address,
				),
			)
		},
	}
}
