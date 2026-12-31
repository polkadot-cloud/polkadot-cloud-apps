// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import type { DedotClient, SmoldotProvider, WsProvider } from 'dedot'
import type { NetworkConfig, NetworkId, SystemChainId } from 'types'
import type {
	DedotServiceConfig,
	HubApiByNetwork,
	ServiceClass,
} from '../types'
import { KusamaService } from './kusama'
import { PaseoService } from './paseo'
import { PolkadotService } from './polkadot'

export const Services: {
	[N in NetworkId]: new (
		config: NetworkConfig,
		ids: [NetworkId, SystemChainId, SystemChainId],
		hub: DedotClient<HubApiByNetwork[N]>,
		people: WsProvider | SmoldotProvider,
		features: DedotServiceConfig,
		stopSmoldot?: () => Promise<void>,
	) => ServiceClass
} = {
	polkadot: PolkadotService,
	kusama: KusamaService,
	paseo: PaseoService,
}
