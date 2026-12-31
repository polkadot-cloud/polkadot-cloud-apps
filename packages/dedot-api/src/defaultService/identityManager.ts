// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import type { IdentityOf, SuperOf } from 'types'
import { query } from '../query'
import type { PeopleChain } from '../types'
import { LazyClient } from './lazyClient'

export class IdentityManager<
	PeopleApi extends PeopleChain,
> extends LazyClient<PeopleApi> {
	identityOfMulti = async (addresses: string[]): Promise<IdentityOf[]> =>
		query.identityOfMulti(await this.lazyConnect(), addresses)

	superOfMulti = async (addresses: string[]): Promise<SuperOf[]> => {
		const api = await this.lazyConnect()
		return query.superOfMulti(api, addresses, api.consts.system.ss58Prefix)
	}
}
