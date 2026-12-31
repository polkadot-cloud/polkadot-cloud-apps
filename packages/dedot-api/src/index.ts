// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import { createProxiesLifecycle } from '@polkadot-cloud/connect-proxies'
import {
	lockNetwork,
	networkConfig$,
	setNetworkConfig,
	setServiceInterface,
} from 'global-bus'
import { getInitialNetworkConfig } from 'global-bus/util'
import { distinctUntilChanged, map } from 'rxjs'
import type { NetworkConfig } from 'types'
import { runMigrations } from 'utils'
import { resolveServiceNetworkConfig } from './networkConfig'
import { onNetworkReset } from './reset'
import { setHubStatus } from './spec/apiStatus'
import { getDefaultService } from './start'
import type { DedotServiceConfig, ServiceClass } from './types'
import { hasApiHub } from './util'

// Start service for the current network
export const initDedotService = async (features: DedotServiceConfig = {}) => {
	const {
		network: fixedNetwork,
		forceCloudRpc = false,
		...serviceFeatures
	} = features

	// Apply global storage migrations before reading the initial RPC configuration.
	runMigrations()

	// Fixed-network apps must override URL and persisted network state before React renders or the
	// asynchronous RPC configuration is resolved.
	if (fixedNetwork) {
		lockNetwork(fixedNetwork)
	}

	// Populate network config with sanitized RPC endpoints
	const config = resolveServiceNetworkConfig(
		await getInitialNetworkConfig(fixedNetwork),
		forceCloudRpc,
	)
	setNetworkConfig(
		config.network,
		config.rpcEndpoints,
		config.providerType,
		config.autoRpc,
	)

	const proxiesLifecycle = createProxiesLifecycle()
	let service: ServiceClass | undefined
	let closing: Promise<void> | undefined
	let pending: AbortController | undefined
	let retry: ReturnType<typeof setTimeout>

	const stop = () => {
		if (service) {
			proxiesLifecycle.dispose()
			closing = service.unsubscribe().catch(console.warn)
			service = undefined
		}
		return closing
	}

	const connect = async (config: NetworkConfig) => {
		// Give each attempt its own signal so newer attempts can cancel it.
		const previous = pending
		previous?.abort()
		pending = new AbortController()
		const { signal } = pending

		// Cancel any scheduled retry and wait for the old service to close.
		clearTimeout(retry)
		await stop()
		if (signal.aborted) return

		if (previous) onNetworkReset()
		const { network } = config
		setHubStatus(network, 'connecting')

		try {
			// Release the new service if the configuration changed during setup.
			const next = await getDefaultService(config, serviceFeatures, signal)
			if (signal.aborted) return await next.unsubscribe()

			// Track the service before startup so stop() can interrupt it.
			service = next
			await next.start()
			if (signal.aborted) return

			// Publish the interface and proxies only after startup succeeds.
			setServiceInterface(next.interface)
			if (hasApiHub(next)) proxiesLifecycle.update(next.apiHub, network)
			setHubStatus(network, 'ready')
		} catch (error) {
			if (signal.aborted) return
			console.warn('Failed to start Dedot service', error)

			// A newer attempt may take over while cleanup is in progress.
			await stop()
			if (signal.aborted) return

			onNetworkReset()
			setHubStatus(network, 'disconnected')

			// Retry with the same RPC selection.
			retry = setTimeout(() => connect(config), 10_000)
		}
	}

	// Subscribe to network config changes
	networkConfig$
		.pipe(
			map((config) => resolveServiceNetworkConfig(config, forceCloudRpc)),
			distinctUntilChanged(
				(prev, cur) =>
					prev.network === cur.network &&
					prev.providerType === cur.providerType &&
					prev.autoRpc === cur.autoRpc &&
					Object.keys(prev.rpcEndpoints).length ===
						Object.keys(cur.rpcEndpoints).length &&
					Object.entries(prev.rpcEndpoints).every(
						([chain, provider]) => cur.rpcEndpoints[chain] === provider,
					),
			),
		)
		.subscribe(connect)
}

export type { DedotServiceConfig } from './types'
