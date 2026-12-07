// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import type { PolkadotAssetHubApi } from '@dedot/chaintypes/polkadot-asset-hub'
import {
	SwapPoolTokens,
	SwapQuoteExpiryMs,
	swapAssetId,
	swapLocation,
} from 'consts/swap'
import type { DedotClient } from 'dedot'
import type { AssetHubExchange, AssetHubMarket, AssetHubPool } from 'types'
import { slippageLimit } from 'utils'
import { asTx, hasStorageItem, isUnavailableBlock } from '../util'
import { liquidityContribution, liquidityWithdrawal } from './math'

type MarketHead = 'best' | 'finalized'

export const createAssetHubExchange = (
	api: DedotClient<PolkadotAssetHubApi>,
): AssetHubExchange => {
	const readMarket = async (
		address: string | undefined,
		head: MarketHead,
	): Promise<AssetHubMarket> => {
		const fetchedAt = Date.now()
		const { hash, number: block } = await api.block[head]()
		const at = await api.at(hash)
		const dot = swapLocation('DOT')
		const pairs = SwapPoolTokens.map((token): [typeof dot, typeof dot] => [
			dot,
			swapLocation(token),
		])
		const { assetConversion } = at.query
		const [assets, entries, fees] = await Promise.all([
			at.query.assets.asset.multi(SwapPoolTokens.map(swapAssetId)),
			at.queryMulti<(typeof assetConversion.pools)[]>(
				pairs.map((pair) => ({ fn: assetConversion.pools, args: [pair] })),
			),
			hasStorageItem(at, 'AssetConversion', 'PoolFees')
				? at.queryMulti<(typeof assetConversion.poolFees)[]>(
						pairs.map((pair) => ({
							fn: assetConversion.poolFees,
							args: [pair],
						})),
					)
				: [],
		])
		const pools = await Promise.all(
			SwapPoolTokens.map(
				async (asset, index): Promise<AssetHubPool | undefined> => {
					const entry = entries[index]
					const assetDetails = assets[index]
					if (!entry || !assetDetails) return undefined
					const { lpToken } = entry
					const [reserves, lp, account] = await Promise.all([
						at.call.assetConversionApi.getReserves(...pairs[index]),
						at.query.poolAssets.asset(lpToken),
						address
							? at.query.poolAssets.account([lpToken, address])
							: undefined,
					])
					if (
						!reserves ||
						!lp ||
						lp.status !== 'Live' ||
						lp.supply <= 0n ||
						reserves.some((reserve) => reserve <= 0n)
					)
						return undefined
					return {
						asset,
						lpToken,
						reserveDot: reserves[0],
						reserveAsset: reserves[1],
						lpSupply: lp.supply,
						lpBalance: account?.balance ?? 0n,
						lpFrozen: !!account && account.status !== 'Liquid',
						lpMinBalance: lp.minBalance,
						dotMinBalance: at.consts.balances.existentialDeposit,
						assetMinBalance: assetDetails.minBalance,
						fee: fees[index] ?? at.consts.assetConversion.lpFee,
						withdrawalFee: at.consts.assetConversion.liquidityWithdrawalFee,
						minLiquidity: at.consts.assetConversion.mintMinLiquidity,
						fetchedAt,
					}
				},
			),
		)
		return {
			hash,
			block,
			fetchedAt,
			pools: pools.filter((pool): pool is AssetHubPool => !!pool),
		}
	}

	const market = async (address?: string, head: MarketHead = 'finalized') => {
		try {
			return await readMarket(address, head)
		} catch (error) {
			if (!isUnavailableBlock(error)) throw error
			return readMarket(address, head)
		}
	}

	return {
		market,
		subscribeMarket: (address, onUpdate, onError) => {
			let cancelled = false
			let running = false
			let pending = false
			const update = async () => {
				if (cancelled) return
				if (running) {
					pending = true
					return
				}
				running = true
				try {
					const snapshot = await market(address, 'best')
					if (!cancelled) onUpdate(snapshot)
				} catch (error) {
					if (!cancelled) onError(error)
				} finally {
					running = false
					// Coalesce best-block changes received during a read, then catch up.
					if (pending && !cancelled) {
						pending = false
						void update()
					}
				}
			}
			// Best-block changes include newly included transactions and reorgs.
			const unsubscribe = api.block.best(() => void update())
			return () => {
				cancelled = true
				unsubscribe()
			}
		},
		addLiquidity: (pool, dot, asset, address, bps) => {
			if (Date.now() - pool.fetchedAt > SwapQuoteExpiryMs)
				throw new Error('Pool quote expired. Refresh to continue.')
			const contribution = liquidityContribution(pool, dot, asset)
			return asTx(
				api.tx.assetConversion.addLiquidity(
					swapLocation('DOT'),
					swapLocation(pool.asset),
					dot,
					asset,
					slippageLimit(contribution.dot, bps),
					slippageLimit(contribution.asset, bps),
					address,
				),
			)
		},
		removeLiquidity: (pool, burn, address, bps) => {
			if (Date.now() - pool.fetchedAt > SwapQuoteExpiryMs)
				throw new Error('Pool quote expired. Refresh to continue.')
			const amounts = liquidityWithdrawal(pool, burn)
			return asTx(
				api.tx.assetConversion.removeLiquidity(
					swapLocation('DOT'),
					swapLocation(pool.asset),
					burn,
					slippageLimit(amounts.dot, bps),
					slippageLimit(amounts.asset, bps),
					address,
				),
			)
		},
	}
}
