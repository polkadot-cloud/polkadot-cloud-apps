// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import { useQuery } from '@tanstack/react-query'
import { SwapPoolTokens, swapAssetId } from 'consts/swap'
import { fetchLiquidityReserves } from 'plugin-staking-api'
import { addUTCDays, startOfUTCDay, subUTCDays } from 'utils'
import { requestOptions } from './eraStakers/requestOptions'

const loadReserves = async (days: number, signal: AbortSignal) => {
	const today = startOfUTCDay(new Date())
	const { liquidityReserves } = await fetchLiquidityReserves(
		days,
		requestOptions(signal),
	)
	const dates = Array.from({ length: days }, (_, index) =>
		subUTCDays(today, days - 1 - index)
			.toISOString()
			.slice(0, 10),
	)
	const byPool = new Map<number, Map<string, { dot: bigint; asset: bigint }>>()
	for (const { assetId, date, reserveDot, reserveAsset } of liquidityReserves) {
		const rows = byPool.get(assetId) ?? new Map()
		rows.set(date, { dot: BigInt(reserveDot), asset: BigInt(reserveAsset) })
		byPool.set(assetId, rows)
	}
	const pools = SwapPoolTokens.map((asset) => {
		const rows = byPool.get(swapAssetId(asset))
		return { asset, daily: dates.map((date) => rows?.get(date) ?? null) }
	})

	// The API publishes daily snapshots at UTC midnight. Recheck incomplete days
	// sooner in case the snapshot was still being written when we requested it.
	const tomorrow = addUTCDays(today, 1).getTime()
	const expiresAt = pools.every(({ daily }) => daily.at(-1))
		? tomorrow
		: Math.min(tomorrow, Date.now() + 5 * 60_000)
	return { dates, pools, expiresAt }
}

export type LiquidityReserveHistory = Awaited<ReturnType<typeof loadReserves>>

export const useLiquidityReserves = (days: number) =>
	useQuery({
		queryKey: ['liquidity-reserves', days],
		queryFn: ({ signal }) => loadReserves(days, signal),
		gcTime: 86_400_000,
		staleTime: ({ state }) =>
			state.data ? Math.max(0, state.data.expiresAt - state.dataUpdatedAt) : 0,
		refetchInterval: ({ state }) =>
			state.data && !state.error
				? Math.max(1_000, state.data.expiresAt - Date.now())
				: false,
		retry: false,
	})
