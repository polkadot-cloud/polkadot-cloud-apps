// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import {
	getHubChainId,
	getPeopleChainId,
	getRelayChainData,
	getSystemChainData,
} from 'consts/util'
import { DedotClient, WsProvider } from 'dedot'
import type { NetworkConfig, NetworkId, SystemChainId } from 'types'
import { Services } from './services'
import { smoldotProviders } from './smoldot/providers'
import type { DedotServiceConfig, HubApiByNetwork } from './types'

export const getDefaultService = async <T extends NetworkId>(
	config: NetworkConfig & { network: T },
	features: DedotServiceConfig,
	signal: AbortSignal,
) => {
	const { network, rpcEndpoints, providerType, autoRpc } = config
	const peopleId = getPeopleChainId(network) as SystemChainId
	const hubId = getHubChainId(network) as SystemChainId
	const people = getSystemChainData(peopleId)
	const hub = getSystemChainData(hubId)

	// Auto RPC lets Dedot try every endpoint. Manual mode uses only the selected one.
	const ws = (id: SystemChainId, endpoints: Record<string, string>) =>
		new WsProvider(
			autoRpc ? Object.values(endpoints) : endpoints[rpcEndpoints[id]],
		)

	// Both chains use WebSockets or share a single Smoldot client.
	const { providerPeople, hubProvider, stopSmoldot } =
		providerType === 'ws'
			? {
					providerPeople: ws(peopleId, people.endpoints.rpc),
					hubProvider: ws(hubId, hub.endpoints.rpc),
					stopSmoldot: undefined,
				}
			: await smoldotProviders(getRelayChainData(network), people, hub, signal)

	// Stop a superseded provider even if Dedot is still waiting for the first block.
	const cancel = () =>
		void hubProvider.disconnect().finally(stopSmoldot).catch(console.warn)
	signal.addEventListener('abort', cancel)

	try {
		signal.throwIfAborted()

		// Connect to Asset Hub now. The service creates the People client on demand.
		const apiHub = await DedotClient.new<HubApiByNetwork[T]>({
			provider: hubProvider,
			cacheMetadata: true,
		})

		return new Services[network](
			config,
			[network, peopleId, hubId],
			apiHub,
			providerPeople,
			features,
			stopSmoldot,
		)
	} catch (error) {
		// Clean up Smoldot if startup fails before the service takes over.
		await stopSmoldot?.()
		throw error
	} finally {
		signal.removeEventListener('abort', cancel)
	}
}
