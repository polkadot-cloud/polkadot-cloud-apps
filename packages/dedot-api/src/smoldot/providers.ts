// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import { SmoldotProvider } from 'dedot'
import type { Client } from 'dedot/smoldot'
import { startWithWorker } from 'dedot/smoldot/with-worker'
import type { Network, SystemChain } from 'types'

export const smoldotProviders = async (
	relay: Network,
	people: SystemChain,
	hub: SystemChain,
	signal: AbortSignal,
) => {
	const worker = new Worker(new URL('dedot/smoldot/worker', import.meta.url), {
		type: 'module',
	})

	let client: Client | undefined
	let stopping: Promise<void> | undefined

	// Shut down the client and all its chains once, even if cleanup overlaps.
	const stopSmoldot = () =>
		(stopping ??= Promise.resolve(client?.terminate()).finally(() =>
			worker.terminate(),
		))

	// Cancel setup if the network or provider changes.
	const cancel = () => void stopSmoldot().catch(console.warn)
	signal.addEventListener('abort', cancel)

	try {
		// Start the relay chain before adding either parachain.
		client = startWithWorker(worker)
		const { chainSpec } = await relay.endpoints.getLightClient()
		const relayChain = await client.addChain({ chainSpec })

		// People and Asset Hub share the same client and relay chain.
		const shared = client
		const provider = async (chain: SystemChain) => {
			const { chainSpec } = await chain.endpoints.getLightClient()

			return new SmoldotProvider(
				await shared.addChain({
					chainSpec,
					potentialRelayChains: [relayChain],
				}),
			)
		}

		// Hand cleanup over to the service once both providers are ready.
		return {
			providerPeople: await provider(people),
			hubProvider: await provider(hub),
			stopSmoldot,
		}
	} catch (error) {
		// Release any chains added before setup failed.
		await stopSmoldot()
		throw error
	} finally {
		signal.removeEventListener('abort', cancel)
	}
}
