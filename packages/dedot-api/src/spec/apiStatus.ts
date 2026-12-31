// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import { getHubChainId } from 'consts/util/chains'
import type { DedotClient } from 'dedot'
import { setMultiApiStatus } from 'global-bus'
import type { NetworkId, ApiStatus as Status } from 'types'
import type { Chain } from '../types'

// Asset Hub is the live client behind both the network and its hub.
export const setHubStatus = (network: NetworkId, status: Status) =>
	setMultiApiStatus({ [network]: status, [getHubChainId(network)]: status })

export class ApiStatus<T extends Chain> {
	private listeners: (() => void)[]

	constructor(api: DedotClient<T>, network: NetworkId) {
		this.listeners = [
			api.on('connected', () => setHubStatus(network, 'connected')),
			api.on('disconnected', () => setHubStatus(network, 'disconnected')),
			api.on('reconnecting', () => setHubStatus(network, 'connecting')),
			api.on('ready', () => setHubStatus(network, 'ready')),
		]
	}

	unsubscribe() {
		for (const off of this.listeners) off()
	}
}
