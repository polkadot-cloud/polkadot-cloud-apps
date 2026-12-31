// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only
// @vitest-environment jsdom

import { DedotClient } from 'dedot'
import { EventEmitter } from 'dedot/utils'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { getDefaultService } from '../../dedot-api/src/start'
import { getApiStatus } from '../../global-bus/src/apiStatus'

const client = vi.hoisted(() => ({
	addChain: vi.fn(async () => ({})),
	terminate: vi.fn(async () => {}),
}))
vi.mock('dedot/smoldot/with-worker', () => ({ startWithWorker: () => client }))

const options = {
	network: 'polkadot',
	providerType: 'sc',
	autoRpc: false,
	rpcEndpoints: {},
} as const

const connect = (signal = new AbortController().signal) =>
	getDefaultService(options, {}, signal)
const terminate = vi.fn()
beforeEach(() => {
	vi.stubGlobal(
		'Worker',
		class {
			terminate = terminate
		},
	)
})

afterEach(() => {
	vi.restoreAllMocks()
	vi.unstubAllGlobals()
	vi.clearAllMocks()
})

test('hub events update both statuses until the light client is stopped', async () => {
	const hub = Object.assign(new EventEmitter(), { disconnect: vi.fn() })
	vi.spyOn(DedotClient, 'new').mockResolvedValue(
		hub as unknown as Awaited<ReturnType<typeof DedotClient.new>>,
	)
	const service = await connect()

	for (const event of ['disconnected', 'reconnecting', 'connected', 'ready']) {
		hub.emit(event)
		const status = event === 'reconnecting' ? 'connecting' : event
		expect(getApiStatus('polkadot')).toBe(status)
		expect(getApiStatus('statemint')).toBe(status)
	}
	await service.unsubscribe()
	hub.emit('disconnected')
	expect(getApiStatus('polkadot')).toBe('ready')
	expect(hub.disconnect).toHaveBeenCalledOnce()
	expect(client.terminate).toHaveBeenCalledOnce()
	expect(terminate).toHaveBeenCalledOnce()
})

test('a partial light client setup releases the shared client and worker', async () => {
	client.addChain
		.mockResolvedValueOnce({})
		.mockRejectedValueOnce(new Error('offline'))
	await expect(connect()).rejects.toThrow('offline')
	expect(client.terminate).toHaveBeenCalledOnce()
	expect(terminate).toHaveBeenCalledOnce()
})

test('switching while waiting for the first block stops the worker immediately', async () => {
	const controller = new AbortController()
	const pending =
		Promise.withResolvers<Awaited<ReturnType<typeof DedotClient.new>>>()
	const open = vi.spyOn(DedotClient, 'new').mockReturnValue(pending.promise)
	const result = connect(controller.signal)
	await vi.waitFor(() => expect(open).toHaveBeenCalledOnce())
	controller.abort()
	await vi.waitFor(() => expect(terminate).toHaveBeenCalledOnce())
	pending.reject(new Error('disconnected'))
	await expect(result).rejects.toThrow('disconnected')
	expect(client.terminate).toHaveBeenCalledOnce()
})
