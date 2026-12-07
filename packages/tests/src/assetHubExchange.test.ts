// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import type { SubmittableExtrinsic } from 'dedot'
import type { AssetHubPool } from 'types'
import { describe, expect, test, vi } from 'vitest'
import { swapLocation } from '../../consts/src/swap'
import {
	ChainHeadBlockNotPinnedError,
	ChainHeadBlockPrunedError,
} from '../../dedot-api/node_modules/dedot/index.js'
import { createAssetHubExchange } from '../../dedot-api/src/assetHub'
import {
	liquidityContribution,
	liquidityWithdrawal,
} from '../../dedot-api/src/assetHub/math'

const pool: AssetHubPool = {
	asset: 'dotUSD',
	lpToken: 86,
	reserveDot: 1_000_000_000n,
	reserveAsset: 2_000_000_000n,
	lpSupply: 1_000_000n,
	lpBalance: 100_000n,
	lpMinBalance: 1n,
	dotMinBalance: 1n,
	assetMinBalance: 1n,
	lpFrozen: false,
	fee: 3_000,
	withdrawalFee: 0,
	minLiquidity: 100n,
	fetchedAt: Date.now(),
}
describe('Liquidity amounts and execution bounds', () => {
	test('uses the limiting side and calculates proportional LP shares', () => {
		expect(liquidityContribution(pool, 1_000_000n, 3_000_000n)).toEqual({
			dot: 1_000_000n,
			asset: 2_000_000n,
			lp: 1_000n,
		})
		expect(liquidityContribution(pool, 3_000_000n, 2_000_000n)).toEqual({
			dot: 1_000_000n,
			asset: 2_000_000n,
			lp: 1_000n,
		})
	})
	test('rejects deposits below the runtime LP minting minimum', () => {
		expect(() => liquidityContribution(pool, 1n, 2n)).toThrow()
	})
	test('withdraws a proportional position with the current withdrawal fee', () => {
		expect(liquidityWithdrawal(pool, 50_000n)).toEqual({
			dot: 50_000_000n,
			asset: 100_000_000n,
		})
		expect(
			liquidityWithdrawal({ ...pool, withdrawalFee: 10_000 }, 50_000n),
		).toEqual({ dot: 49_500_000n, asset: 99_000_000n })
	})
	test('rejects frozen LP, overspending, and dust remaining in a partial position', () => {
		expect(() => liquidityWithdrawal({ ...pool, lpFrozen: true }, 1n)).toThrow()
		expect(() => liquidityWithdrawal(pool, pool.lpBalance + 1n)).toThrow()
		expect(() =>
			liquidityWithdrawal({ ...pool, lpMinBalance: 100n }, pool.lpBalance - 1n),
		).toThrow()
		expect(
			liquidityWithdrawal({ ...pool, lpMinBalance: 100n }, pool.lpBalance),
		).toBeDefined()
	})
	test('keeps both pool reserves at or above their runtime minimum after a full exit', () => {
		const position = {
			...pool,
			lpBalance: pool.lpSupply - 1n,
			dotMinBalance: 1_000n,
			assetMinBalance: 2_000n,
		}
		expect(liquidityWithdrawal(position, position.lpBalance)).toEqual({
			dot: pool.reserveDot - 1_000n,
			asset: pool.reserveAsset - 2_000n,
		})
		for (const increased of [
			{ dotMinBalance: 1_001n },
			{ assetMinBalance: 2_001n },
		]) {
			expect(() =>
				liquidityWithdrawal({ ...position, ...increased }, position.lpBalance),
			).toThrow(/minimum balance/)
		}
	})
	test.each([
		[49n, 49n],
		[50n, 50n],
		[51n, 50n],
	])(
		'rounds a 1%% withdrawal fee on %s LP units to nearest, with ties down',
		(burn, redeemed) => {
			expect(
				liquidityWithdrawal({ ...pool, withdrawalFee: 10_000 }, burn),
			).toEqual({ dot: redeemed * 1_000n, asset: redeemed * 2_000n })
		},
	)
})

const fakeApi = () => {
	const listeners = new Set<() => void>()
	const unsubscribe = vi.fn()
	let bestBlock = { hash: '0x9abc', number: 3 }
	const tx = (name: string) =>
		vi.fn(
			(...args: unknown[]) =>
				({
					call: { name, args },
					toHex: () => '0x1234',
				}) as unknown as SubmittableExtrinsic,
		)
	const client = {
		block: {
			finalized: vi.fn(async () => ({ hash: '0x5678', number: 2 })),
			best: vi.fn((callback?: () => void) => {
				if (!callback) return Promise.resolve(bestBlock)
				listeners.add(callback)
				callback()
				return () => {
					listeners.delete(callback)
					unsubscribe()
				}
			}),
		},
		at: vi.fn(async () => ({
			queryMulti: vi.fn(
				async (queries: { fn: (key: unknown) => unknown; args: [unknown] }[]) =>
					queries.map(({ fn, args }) => fn(...args)),
			),
			registry: {
				metadata: {
					pallets: [
						{
							name: 'AssetConversion',
							storage: { entries: [{ name: 'PoolFees' }] },
						},
					],
				},
			},
			query: {
				assets: {
					asset: {
						multi: vi.fn(async (ids: number[]) =>
							ids.map(() => ({ minBalance: pool.assetMinBalance })),
						),
					},
				},
				assetConversion: {
					pools: vi.fn((_pair: unknown) => ({ lpToken: pool.lpToken })),
					poolFees: vi
						.fn<() => number | undefined>()
						.mockReturnValueOnce(undefined)
						.mockReturnValueOnce(1_000)
						.mockReturnValueOnce(0),
				},
				poolAssets: {
					asset: vi.fn(async () => ({
						status: 'Live',
						supply: pool.lpSupply,
						minBalance: pool.lpMinBalance,
					})),
					account: vi.fn(async () => ({
						balance: pool.lpBalance,
						status: 'Liquid',
					})),
				},
			},
			consts: {
				balances: { existentialDeposit: pool.dotMinBalance },
				assetConversion: {
					lpFee: pool.fee,
					liquidityWithdrawalFee: pool.withdrawalFee,
					mintMinLiquidity: pool.minLiquidity,
				},
			},
			call: {
				assetConversionApi: {
					getReserves: vi.fn(async () => [pool.reserveDot, pool.reserveAsset]),
				},
			},
		})),
		tx: {
			assetConversion: {
				addLiquidity: tx('add'),
				removeLiquidity: tx('remove'),
			},
		},
	}
	return {
		client,
		advanceBestBlock: (block = { hash: '0xabcd', number: 4 }) => {
			bestBlock = block
			for (const listener of listeners) listener()
		},
		unsubscribe,
		exchange: createAssetHubExchange(
			client as unknown as Parameters<typeof createAssetHubExchange>[0],
		),
	}
}

describe('Asset Hub market subscriptions', () => {
	test('updates pool reserves and account LP balances at the best block before finalization', async () => {
		const { client, exchange, advanceBestBlock, unsubscribe } = fakeApi()
		const onUpdate = vi.fn()
		const onError = vi.fn()
		const stop = exchange.subscribeMarket('sender', onUpdate, onError)
		await vi.waitFor(() => expect(onUpdate).toHaveBeenCalledOnce())
		const at = await client.at()
		at.query.poolAssets.account.mockResolvedValue({
			balance: 50_000n,
			status: 'Liquid',
		})
		at.call.assetConversionApi.getReserves.mockResolvedValue([2_000n, 3_000n])
		client.at.mockResolvedValueOnce(at)
		advanceBestBlock()
		await vi.waitFor(() => expect(onUpdate).toHaveBeenCalledTimes(2))
		expect(onUpdate.mock.lastCall?.[0]).toMatchObject({
			hash: '0xabcd',
			block: 4,
		})
		expect(client.at).toHaveBeenLastCalledWith('0xabcd')
		expect(client.block.finalized).not.toHaveBeenCalled()
		expect(onUpdate.mock.lastCall?.[0].pools[0]).toMatchObject({
			reserveDot: 2_000n,
			reserveAsset: 3_000n,
			lpBalance: 50_000n,
		})
		expect(at.query.poolAssets.account).toHaveBeenCalledWith([86, 'sender'])
		expect(onError).not.toHaveBeenCalled()
		stop()
		expect(unsubscribe).toHaveBeenCalledOnce()
		advanceBestBlock()
		expect(onUpdate).toHaveBeenCalledTimes(2)
	})

	test('coalesces blocks received during a read and catches up without overlapping requests', async () => {
		const { client, exchange, advanceBestBlock } = fakeApi()
		const at = await client.at()
		let resolve!: (value: typeof at) => void
		client.at.mockClear().mockReturnValueOnce(
			new Promise((done) => {
				resolve = done
			}),
		)
		const onUpdate = vi.fn()
		const stop = exchange.subscribeMarket(undefined, onUpdate, vi.fn())
		await vi.waitFor(() => expect(client.at).toHaveBeenCalledOnce())
		advanceBestBlock()
		advanceBestBlock()
		expect(client.at).toHaveBeenCalledOnce()
		resolve(at)
		await vi.waitFor(() => expect(onUpdate).toHaveBeenCalledTimes(2))
		expect(client.at).toHaveBeenCalledTimes(2)
		stop()
	})

	test('ignores an in-flight snapshot after unsubscribing', async () => {
		const { client, exchange, advanceBestBlock, unsubscribe } = fakeApi()
		const at = await client.at()
		let resolve!: (value: typeof at) => void
		client.at.mockClear().mockReturnValueOnce(
			new Promise((done) => {
				resolve = done
			}),
		)
		const onUpdate = vi.fn()
		const stop = exchange.subscribeMarket('sender', onUpdate, vi.fn())
		await vi.waitFor(() => expect(client.at).toHaveBeenCalledOnce())
		advanceBestBlock()
		stop()
		resolve(at)
		await new Promise((done) => setTimeout(done, 0))
		expect(onUpdate).not.toHaveBeenCalled()
		expect(client.at).toHaveBeenCalledOnce()
		expect(unsubscribe).toHaveBeenCalledOnce()
	})

	test('reports a failed snapshot and recovers on the next best block', async () => {
		const { client, exchange, advanceBestBlock } = fakeApi()
		const error = new Error('Temporarily unavailable')
		client.at.mockRejectedValueOnce(error)
		const onUpdate = vi.fn()
		const onError = vi.fn()
		const stop = exchange.subscribeMarket('sender', onUpdate, onError)
		await vi.waitFor(() => expect(onError).toHaveBeenCalledWith(error))
		advanceBestBlock()
		await vi.waitFor(() => expect(onUpdate).toHaveBeenCalledOnce())
		expect(onError).toHaveBeenCalledOnce()
		stop()
	})
})

describe('Liquidity pool reads and transactions', () => {
	test('reads market state at the client finalized block', async () => {
		const { exchange, client } = fakeApi()
		const market = await exchange.market('sender')
		expect(market).toMatchObject({
			hash: '0x5678',
			block: 2,
		})
		expect(
			market.pools.map(({ asset, lpBalance }) => [asset, lpBalance]),
		).toEqual(
			['dotUSD', 'USDT', 'USDC'].map((asset) => [asset, pool.lpBalance]),
		)
		expect(client.at).toHaveBeenCalledWith(market.hash)
	})
	test.each([
		new ChainHeadBlockNotPinnedError(
			'Block hash 0x1234 is not pinned',
			'0x1234',
		),
		new ChainHeadBlockPrunedError(),
		new Error(
			'Block is not pinned and Archive JSON-RPC is not supported by the server/node!',
		),
	])('refreshes a market whose block became unavailable: %s', async (error) => {
		const { exchange, client } = fakeApi()
		client.at.mockRejectedValueOnce(error)
		const market = await exchange.market('sender')
		expect(market.hash).toBe('0x5678')
		expect(
			market.pools.every(({ lpBalance }) => lpBalance === pool.lpBalance),
		).toBe(true)
		expect(client.block.finalized).toHaveBeenCalledTimes(2)
	})
	test('reads fee overrides, including a zero fee, and falls back to the runtime default', async () => {
		const { exchange, client } = fakeApi()
		const at = await client.at()
		client.at.mockResolvedValueOnce(at)
		expect((await exchange.market()).pools.map((p) => p.fee)).toEqual([
			3_000, 1_000, 0,
		])
		expect(
			at.query.assetConversion.pools.mock.calls.map(([pair]) => pair),
		).toEqual(
			(['dotUSD', 'USDT', 'USDC'] as const).map((token) => [
				swapLocation('DOT'),
				swapLocation(token),
			]),
		)
		at.registry.metadata.pallets = []
		client.at.mockResolvedValueOnce(at)
		expect((await exchange.market()).pools.map((p) => p.fee)).toEqual([
			3_000, 3_000, 3_000,
		])
		expect(at.query.assetConversion.poolFees).toHaveBeenCalledTimes(3)
	})

	test('encodes deposit ceilings, proportional minimums, LP burn and recipient', () => {
		const { client, exchange } = fakeApi()
		const current = { ...pool, fetchedAt: Date.now() }
		const pair = [swapLocation('DOT'), swapLocation('dotUSD')]
		exchange.addLiquidity(current, 3_000_000n, 2_000_000n, 'sender', 50)
		expect(client.tx.assetConversion.addLiquidity).toHaveBeenCalledWith(
			...pair,
			3_000_000n,
			2_000_000n,
			995_000n,
			1_990_000n,
			'sender',
		)
		exchange.removeLiquidity(
			{ ...current, withdrawalFee: 10_000 },
			51n,
			'sender',
			50,
		)
		expect(client.tx.assetConversion.removeLiquidity).toHaveBeenCalledWith(
			...pair,
			51n,
			49_750n,
			99_500n,
			'sender',
		)
	})

	test('both transactions reject expired snapshots', () => {
		const { exchange } = fakeApi()
		const stale = { ...pool, fetchedAt: Date.now() - 31_000 }
		expect(() =>
			exchange.addLiquidity(stale, 1_000_000n, 2_000_000n, 'sender', 50),
		).toThrow(/expired/)
		expect(() => exchange.removeLiquidity(stale, 50n, 'sender', 50)).toThrow(
			/expired/,
		)
	})
})
