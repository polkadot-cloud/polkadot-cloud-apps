// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import { DedotClient, type SmoldotProvider, type WsProvider } from 'dedot'
import type { GenericSubstrateApi } from 'dedot/types'
import { setApiStatus } from 'global-bus'
import type { SystemChainId } from 'types'

// Share one connection across callers and cancel it when the service stops.
export class LazyClient<T extends GenericSubstrateApi> {
	api?: DedotClient<T>
	private connection?: Promise<DedotClient<T>>
	private stopped = false

	constructor(
		private provider: WsProvider | SmoldotProvider,
		private id?: SystemChainId,
	) {}

	lazyConnect() {
		if (this.stopped) return Promise.reject(new Error('Service stopped'))
		this.connection ??= this.connect()
		return this.connection
	}

	private async connect() {
		try {
			if (this.id) setApiStatus(this.id, 'connecting')
			const api = await DedotClient.new<T>({
				provider: this.provider,
				cacheMetadata: true,
			})

			// The provider can finish connecting just as the network changes.
			if (this.stopped) {
				await api.disconnect()
				throw new Error('Service stopped')
			}
			this.api = api
			if (this.id) setApiStatus(this.id, 'ready')
			return api
		} catch (error) {
			this.connection = undefined
			if (!this.stopped && this.id) setApiStatus(this.id, 'disconnected')
			throw error
		}
	}

	async disconnect() {
		this.stopped = true
		if (!this.connection) return

		// Stop a pending provider without waiting for its first block.
		const active = this.api ?? this.provider
		this.api = undefined
		this.connection = undefined
		await active.disconnect()
	}
}
