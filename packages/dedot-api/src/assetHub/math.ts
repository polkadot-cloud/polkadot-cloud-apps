// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import { minBigInt } from '@polkadot-cloud/utils'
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
	const { reserveDot, reserveAsset, lpSupply, minLiquidity } = pool
	if (reserveDot <= 0n || reserveAsset <= 0n || lpSupply <= 0n) {
		throw new Error('Pool has no liquidity')
	}

	// Match the pool ratio using whichever desired amount limits the contribution.
	let dot = dotDesired
	let asset = (dotDesired * reserveAsset) / reserveDot
	if (asset > assetDesired) {
		dot = (assetDesired * reserveDot) / reserveAsset
		asset = assetDesired
	}
	if (dot === 0n || asset === 0n) {
		throw new Error('Amount is too small for this pool')
	}

	// The runtime rounds each side down and mints the smaller LP amount.
	const lpFromDot = (dot * lpSupply) / reserveDot
	const lpFromAsset = (asset * lpSupply) / reserveAsset
	const lp = minBigInt(lpFromDot, lpFromAsset)
	if (lp <= minLiquidity) {
		throw new Error('Amount is too small to mint liquidity tokens')
	}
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

export const liquidityWithdrawal = (pool: AssetHubPool, lpToBurn: bigint) => {
	assertSwapAmount(lpToBurn)
	if (pool.lpFrozen || lpToBurn > pool.lpBalance || pool.lpSupply <= 0n) {
		throw new Error('Insufficient available LP tokens')
	}
	const remainingLp = pool.lpBalance - lpToBurn
	if (remainingLp > 0n && remainingLp < pool.lpMinBalance) {
		throw new Error('Remaining LP balance would be below the minimum')
	}

	// The pallet rounds the Permill fee to the nearest LP unit, with ties down.
	const roundingOffset = (PERMILL - 1n) / 2n
	const lpFee =
		(lpToBurn * BigInt(pool.withdrawalFee) + roundingOffset) / PERMILL
	const amounts = liquidityShare(pool, lpToBurn - lpFee)
	if (amounts.dot === 0n || amounts.asset === 0n) {
		throw new Error('Withdrawal is too small')
	}

	const remainingDot = pool.reserveDot - amounts.dot
	const remainingAsset = pool.reserveAsset - amounts.asset
	if (
		remainingDot < pool.dotMinBalance ||
		remainingAsset < pool.assetMinBalance
	) {
		throw new Error('Withdrawal would leave the pool below its minimum balance')
	}
	return amounts
}
