// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import { PERMILL } from 'consts/math'
import type { AssetHubPool } from 'types'
import { assertSwapAmount } from 'utils'

export const liquidityContribution = (
	pool: AssetHubPool,
	dotDesired: bigint,
	assetDesired: bigint,
) => {
	assertSwapAmount(dotDesired)
	assertSwapAmount(assetDesired)
	if (pool.reserveDot <= 0n || pool.reserveAsset <= 0n || pool.lpSupply <= 0n)
		throw new Error('Pool has no liquidity')
	const optimalAsset = (dotDesired * pool.reserveAsset) / pool.reserveDot
	const [dot, asset] =
		optimalAsset <= assetDesired
			? [dotDesired, optimalAsset]
			: [(assetDesired * pool.reserveDot) / pool.reserveAsset, assetDesired]
	if (dot === 0n || asset === 0n)
		throw new Error('Amount is too small for this pool')
	const dotLp = (dot * pool.lpSupply) / pool.reserveDot
	const assetLp = (asset * pool.lpSupply) / pool.reserveAsset
	const lp = dotLp < assetLp ? dotLp : assetLp
	if (lp <= pool.minLiquidity)
		throw new Error('Amount is too small to mint liquidity tokens')
	return { dot, asset, lp }
}

const liquidityShare = (pool: AssetHubPool, lpTokens: bigint) => ({
	dot: (lpTokens * pool.reserveDot) / pool.lpSupply,
	asset: (lpTokens * pool.reserveAsset) / pool.lpSupply,
})

export const liquidityPosition = (pool: AssetHubPool) =>
	pool.lpBalance > 0n && pool.lpSupply > 0n
		? liquidityShare(pool, pool.lpBalance)
		: undefined

export const liquidityWithdrawal = (pool: AssetHubPool, burn: bigint) => {
	assertSwapAmount(burn)
	if (pool.lpFrozen || burn > pool.lpBalance || pool.lpSupply <= 0n)
		throw new Error('Insufficient available LP tokens')
	if (pool.lpBalance !== burn && pool.lpBalance - burn < pool.lpMinBalance)
		throw new Error('Remaining LP balance would be below the minimum')
	// The pallet multiplies a Permill by the burn, rounding to nearest with ties down.
	const fee =
		(burn * BigInt(pool.withdrawalFee) + (PERMILL - 1n) / 2n) / PERMILL
	const redeemed = burn - fee
	const amounts = liquidityShare(pool, redeemed)
	if (amounts.dot === 0n || amounts.asset === 0n)
		throw new Error('Withdrawal is too small')
	if (
		pool.reserveDot - amounts.dot < pool.dotMinBalance ||
		pool.reserveAsset - amounts.asset < pool.assetMinBalance
	)
		throw new Error('Withdrawal would leave the pool below its minimum balance')
	return amounts
}
