// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import { gql } from '@apollo/client'
import { type FetchQueryOptions, fetchQuery } from './generic'

export interface LiquidityReserveSnapshot {
	date: string
	assetId: number
	reserveDot: string
	reserveAsset: string
}

const QUERY = gql`
  query LiquidityReserves($days: Int!) {
    liquidityReserves(days: $days) {
      date
      assetId
      reserveDot
      reserveAsset
    }
  }
`

export const fetchLiquidityReserves = (
	days: number,
	options?: FetchQueryOptions,
) =>
	fetchQuery<{ liquidityReserves: LiquidityReserveSnapshot[] }>(
		QUERY,
		{ days },
		{ liquidityReserves: [] },
		options,
	)
