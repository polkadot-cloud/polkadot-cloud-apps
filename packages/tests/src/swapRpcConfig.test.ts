// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only
// @vitest-environment jsdom

import type { NetworkConfig } from 'types'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'

const mocked = vi.hoisted(() => ({
	getDefaultService: vi.fn(),
	start: vi.fn(),
	unsubscribe: vi.fn(async () => {}),
}))
// Keep startup, storage and configuration notifications real; replace chain I/O.
vi.mock('../../dedot-api/src/start', () => ({
	getDefaultService: mocked.getDefaultService,
}))

const savedEndpoints = {
	polkadot: 'LuckyFriday',
	'people-polkadot': 'Sys Dotters',
	statemint: 'DeServe',
}
const cloudEndpoints = {
	...savedEndpoints,
	'people-polkadot': 'Polkadot Cloud',
	statemint: 'Polkadot Cloud',
}

const cloudConfig: NetworkConfig = {
	network: 'polkadot',
	rpcEndpoints: cloudEndpoints,
	providerType: 'ws',
	autoRpc: false,
}
const savedConfig: NetworkConfig = {
	network: 'polkadot',
	rpcEndpoints: savedEndpoints,
	providerType: 'sc',
	autoRpc: true,
}
const expectStartup = (config: NetworkConfig) =>
	expect(mocked.getDefaultService).toHaveBeenCalledExactlyOnceWith(
		config,
		{},
		expect.any(AbortSignal),
	)

beforeEach(() => {
	vi.resetModules()
	vi.clearAllMocks()
	vi.stubEnv('PROD', true)
	vi.stubEnv('CLOUD_RPC_PROXY_PATH', undefined)
	localStorage.clear()
	localStorage.setItem('migrationVersion', '2')
	localStorage.setItem('polkadotRpcEndpoints', JSON.stringify(savedEndpoints))
	window.history.replaceState({}, '', '/')
	mocked.getDefaultService.mockImplementation(async () => ({
		interface: {},
		start: mocked.start,
		unsubscribe: mocked.unsubscribe,
	}))
})

afterEach(() => {
	vi.useRealTimers()
	vi.restoreAllMocks()
	vi.unstubAllEnvs()
	localStorage.clear()
})

const startService = async (forceCloudRpc = true) => {
	const { initDedotService } = await import('../../dedot-api/src')
	await initDedotService({ network: 'polkadot', forceCloudRpc })
	await vi.waitFor(() => expect(mocked.start).toHaveBeenCalledOnce())
	return import('../../global-bus/src/networkConfig')
}

test.each([
	null,
	'',
	'   ',
	'{"polkadot":',
	'not JSON',
	'null',
	'[]',
	'"LuckyFriday"',
	'42',
	'true',
	'{}',
	JSON.stringify({ polkadot: 'LuckyFriday' }),
	JSON.stringify({ ...savedEndpoints, statemint: 'Unknown provider' }),
	JSON.stringify({ ...savedEndpoints, statemint: 42 }),
])(
	'local swap starts with default RPCs when saved endpoints are %j',
	async (saved) => {
		vi.stubEnv('PROD', false)
		vi.spyOn(Math, 'random').mockReturnValue(0)
		if (saved === null) {
			localStorage.removeItem('polkadotRpcEndpoints')
		} else {
			localStorage.setItem('polkadotRpcEndpoints', saved)
		}
		const { getDefaultRpcEndpoints } = await import('../../consts/src/util/rpc')
		const defaults = getDefaultRpcEndpoints('polkadot')
		const { getNetworkConfig } = await startService()
		expectStartup({ ...cloudConfig, rpcEndpoints: defaults })
		expect(getNetworkConfig().rpcEndpoints).toEqual(defaults)
		expect(JSON.parse(localStorage.getItem('polkadotRpcEndpoints')!)).toEqual(
			defaults,
		)
	},
)

test('Paseo excludes the misrouted Asset Hub RPC from saved and Auto RPC choices', async () => {
	const { getRpcEndpointList } = await import('../../consts/src/rpc')
	const { getInitialRpcEndpoints } = await import('../../global-bus/src/util')
	const saved = {
		paseo: 'StakeWorld',
		'people-paseo': 'Amforc',
		paseomint: 'StakeWorld',
	}
	localStorage.setItem('paseoRpcEndpoints', JSON.stringify(saved))
	expect((await getInitialRpcEndpoints('paseo')).paseomint).toBe('TurboFlakes')
	expect(getRpcEndpointList('paseomint')).not.toContain(
		'wss://pas-rpc.stakeworld.io/assethub',
	)

	saved.paseomint = 'IBP1'
	localStorage.setItem('paseoRpcEndpoints', JSON.stringify(saved))
	expect(await getInitialRpcEndpoints('paseo')).toEqual(saved)
})

test.each([
	['ws', false],
	['ws', true],
	['sc', false],
	['sc', true],
] as const)(
	'Cloud RPCs override saved %s transport and Auto RPC %s',
	async (providerType, autoRpc) => {
		localStorage.setItem('providerType', providerType)
		localStorage.setItem('autoRpc', String(autoRpc))
		const { getNetworkConfig } = await startService()
		expectStartup(cloudConfig)
		expect(getNetworkConfig()).toEqual(cloudConfig)
		expect(JSON.parse(localStorage.getItem('polkadotRpcEndpoints')!)).toEqual(
			cloudEndpoints,
		)
	},
)

test('later configuration changes cannot switch Cloud connections to saved alternatives', async () => {
	const { setNetworkConfig } = await startService()
	setNetworkConfig('polkadot', savedEndpoints, 'sc', true)
	// The effective configuration is unchanged, so the running service stays connected.
	await Promise.resolve()
	expect(mocked.getDefaultService).toHaveBeenCalledOnce()
	expect(mocked.unsubscribe).not.toHaveBeenCalled()
	setNetworkConfig(
		'polkadot',
		{ ...savedEndpoints, polkadot: 'OnFinality' },
		'sc',
		true,
	)
	await vi.waitFor(() => expect(mocked.start).toHaveBeenCalledTimes(2))
	expect(mocked.unsubscribe).toHaveBeenCalledOnce()
	expect(mocked.getDefaultService).toHaveBeenLastCalledWith(
		{
			...cloudConfig,
			rpcEndpoints: { ...cloudEndpoints, polkadot: 'OnFinality' },
		},
		{},
		expect.any(AbortSignal),
	)
})

test('an older connection cannot replace the latest RPC selection', async () => {
	const { setRpcEndpoints } = await startService(false)
	const { getServiceInterface } = await import(
		'../../global-bus/src/serviceInterface'
	)
	const pending = Promise.withResolvers<unknown>()
	mocked.getDefaultService.mockReturnValueOnce(pending.promise)
	setRpcEndpoints('polkadot', { ...savedEndpoints, statemint: 'StakeWorld' })
	await vi.waitFor(() =>
		expect(mocked.getDefaultService).toHaveBeenCalledTimes(2),
	)
	setRpcEndpoints('polkadot', savedEndpoints)
	await vi.waitFor(() => expect(mocked.start).toHaveBeenCalledTimes(2))
	const current = getServiceInterface()
	expect(mocked.getDefaultService.mock.calls[1][2].aborted).toBe(true)
	pending.resolve({
		interface: {},
		start: mocked.start,
		unsubscribe: mocked.unsubscribe,
	})
	await vi.waitFor(() => expect(mocked.unsubscribe).toHaveBeenCalledTimes(2))
	expect(getServiceInterface()).toBe(current)
	expect(mocked.start).toHaveBeenCalledTimes(2)
})

test('failed startup retries, and switching RPC cancels pending retries', async () => {
	const { initDedotService } = await import('../../dedot-api/src')
	const { getApiStatus } = await import('../../global-bus/src/apiStatus')
	const { setRpcEndpoints } = await import('../../global-bus/src/networkConfig')
	vi.useFakeTimers()
	vi.spyOn(console, 'warn').mockImplementation(() => {})
	mocked.getDefaultService.mockRejectedValueOnce(new Error('RPC offline'))
	await initDedotService({ network: 'polkadot' })
	await vi.advanceTimersByTimeAsync(0)
	expect(getApiStatus('polkadot')).toBe('disconnected')
	expect(getApiStatus('statemint')).toBe('disconnected')
	await vi.advanceTimersByTimeAsync(10_000)
	expect(getApiStatus('polkadot')).toBe('ready')
	expect(getApiStatus('statemint')).toBe('ready')

	mocked.start.mockRejectedValueOnce(new Error('Failed to fetch constants'))
	setRpcEndpoints('polkadot', { ...savedEndpoints, statemint: 'StakeWorld' })
	await vi.advanceTimersByTimeAsync(0)
	expect(mocked.unsubscribe).toHaveBeenCalledTimes(2)
	expect(getApiStatus('polkadot')).toBe('disconnected')
	setRpcEndpoints('polkadot', savedEndpoints)
	await vi.advanceTimersByTimeAsync(10_000)
	expect(getApiStatus('polkadot')).toBe('ready')
	expect(mocked.getDefaultService).toHaveBeenCalledTimes(4)
})

test('other apps retain their saved RPC, transport and Auto RPC choices', async () => {
	localStorage.setItem('providerType', 'sc')
	localStorage.setItem('autoRpc', 'true')
	const { initDedotService } = await import('../../dedot-api/src')
	await initDedotService({ network: 'polkadot' })
	await vi.waitFor(() => expect(mocked.start).toHaveBeenCalledOnce())
	expectStartup(savedConfig)
})

test('development without Cloud enabled retains the saved configuration', async () => {
	vi.stubEnv('PROD', false)
	localStorage.setItem('providerType', 'sc')
	localStorage.setItem('autoRpc', 'true')
	await startService()
	expectStartup(savedConfig)
})

test('development with the authenticated proxy pins both Cloud RPCs', async () => {
	vi.stubEnv('PROD', false)
	vi.stubEnv('CLOUD_RPC_PROXY_PATH', '/__cloud_rpc')
	await startService()
	const { RpcEndpointsByChain } = await import('../../consts/src/rpc')
	expectStartup(cloudConfig)
	expect(RpcEndpointsByChain['people-polkadot']['Polkadot Cloud']).toBe(
		`${window.location.origin.replace(/^http/, 'ws')}/__cloud_rpc/people`,
	)
})

test('only chains with enabled Cloud endpoints are overridden', async () => {
	const { SystemChainList } = await import('../../consts/src/networks')
	const { resolveServiceNetworkConfig } = await import(
		'../../dedot-api/src/networkConfig'
	)
	const original = SystemChainList.statemint.endpoints.rpc
	try {
		SystemChainList.statemint.endpoints.rpc = { DeServe: original.DeServe }
		const config: NetworkConfig = {
			network: 'polkadot',
			rpcEndpoints: savedEndpoints,
			providerType: 'ws',
			autoRpc: false,
		}
		expect(resolveServiceNetworkConfig(config, true).rpcEndpoints).toEqual({
			...savedEndpoints,
			'people-polkadot': 'Polkadot Cloud',
		})
		expect(config.rpcEndpoints).toEqual(savedEndpoints)
	} finally {
		SystemChainList.statemint.endpoints.rpc = original
	}
})
