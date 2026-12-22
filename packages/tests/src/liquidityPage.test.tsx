// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only
// @vitest-environment jsdom

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Tooltip as RadixTooltip } from 'radix-ui'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import {
	MemoryRouter,
	Route,
	Routes,
	useLocation,
	useNavigate,
} from 'react-router-dom'
import type { AssetHubMarket, ImportedAccount, StablecoinBalance } from 'types'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { Liquidity } from '../../app-swap/src/pages/Liquidity'
import { getFeeTokenColor, getFeeTokenIcon } from '../../consts/src/stablecoins'
import { SwapPoolTokens, swapAssetId } from '../../consts/src/swap'
import type { LiquidityReserveSnapshot } from '../../plugin-staking-api/src'
import type { LiquidityReservesBar } from '../../ui-graphs/src/graphs/LiquidityReservesBar'
import { subUTCDays } from '../../utils/src/datetime'

const mocked = vi.hoisted(() => ({
	serviceApi: { assetHub: { subscribeMarket: vi.fn() } },
	fetchLiquidityReserves:
		vi.fn<
			typeof import('../../plugin-staking-api/src').fetchLiquidityReserves
		>(),
	chart: vi.fn(({ label }: Parameters<typeof LiquidityReservesBar>[0]) => (
		<canvas aria-label={label} />
	)),
	account: {
		address: 'first-account',
		source: 'extension',
	} as ImportedAccount | null,
	canSign: true,
	getBalance:
		vi.fn<(_chain: string, _symbol: string) => StablecoinBalance | undefined>(),
	liquidityAction: vi.fn<
		(props: {
			valid: boolean
			onComplete: () => void
			onEstimatedFee?: (fee: bigint) => void
		}) => null
	>(() => null),
	listeners: [] as {
		address?: string
		onUpdate: (market: AssetHubMarket) => void
		onError: (error: unknown) => void
		stop: ReturnType<typeof vi.fn>
	}[],
}))
const snapshot = (lpBalance = 100_000n): AssetHubMarket => ({
	hash: '0x1234',
	block: 1,
	fetchedAt: Date.now(),
	pools: [
		{
			asset: 'USDT',
			lpToken: 0,
			reserveDot: 12_878_301_225_779_509n,
			reserveAsset: 2_000_123_456n,
			lpSupply: 1_000_000n,
			lpBalance,
			lpMinBalance: 1n,
			dotMinBalance: 100_000_000n,
			assetMinBalance: 10_000n,
			lpFrozen: false,
			fee: 3_000,
			withdrawalFee: 0,
			minLiquidity: 100n,
			fetchedAt: Date.now(),
		},
	],
})

const dotUsdPool = {
	...snapshot(0n).pools[0],
	asset: 'dotUSD' as const,
	reserveDot: 200_000_000_000n,
	reserveAsset: 100_000_000n,
	withdrawalFee: 10_000,
}
const dotUsdPoolAfterDeposit = {
	...dotUsdPool,
	reserveDot: 210_000_000_000n,
	reserveAsset: 105_000_000n,
	lpSupply: 1_050_000n,
	lpBalance: 50_000n,
}

vi.mock('../../hooks/src/index', () => ({
	useApi: () => ({ serviceApi: mocked.serviceApi }),
	useStablecoinBalances: () => ({
		getBalance: mocked.getBalance,
		loading: false,
		refresh: () => Promise.resolve(),
	}),
}))
vi.mock('../../app-swap/src/library/AssetHub', async (importOriginal) => ({
	...(await importOriginal<
		typeof import('../../app-swap/src/library/AssetHub')
	>()),
	LiquidityAction: mocked.liquidityAction,
}))
vi.mock('../../app-swap/node_modules/@polkadot-cloud/connect/index.js', () => ({
	useActiveAccount: () => ({ activeAccount: mocked.account }),
	useImportedAccounts: () => ({
		getAccount: () => mocked.account,
		accountHasSigner: () => mocked.canSign,
	}),
}))
vi.mock('../../app-swap/src/pages/Liquidity/LiquidityEditor', () => ({
	LiquidityEditor: ({
		pool,
		account,
		canSign,
	}: {
		pool: AssetHubMarket['pools'][number]
		account: ImportedAccount | null
		canSign: boolean
	}) => (
		<section
			aria-label="liquidity-editor"
			data-account={account?.address}
			data-can-sign={canSign}
		>
			{pool.lpBalance.toString()}
		</section>
	),
}))
vi.mock('../../ui-app/src/AccountDropdown', () => ({
	AccountDropdown: () => null,
}))
vi.mock('../../ui-app/src/SubmitTx', () => ({ SubmitTx: () => null }))
vi.mock('../../plugin-staking-api/src/index', () => ({
	fetchLiquidityReserves: mocked.fetchLiquidityReserves,
}))
vi.mock('../../ui-graphs/src/index.tsx', () => ({
	LiquidityReservesBar: mocked.chart,
}))
vi.mock('../../ui-core/src/base', async () => {
	const { Row } = await import('../../ui-core/src/base/Page/Row')
	const { DataTable } = await import('../../ui-core/src/base/DataTable')
	const { Loader } = await import('../../ui-core/src/base/Loader')
	const { Tooltip } = await import('../../ui-core/src/base/Tooltip')
	return { Page: { Row }, DataTable, Loader, Tooltip }
})
vi.mock('../../ui-core/src/input', async () => {
	const { SendForm } = await import('../../ui-core/src/input/SendForm')
	return { SendForm }
})
vi.mock('react-i18next', () => ({
	useTranslation: () => ({
		i18n: { resolvedLanguage: 'en' },
		t: (key: string, options?: { pair?: string }) =>
			options?.pair ? `${key} ${options.pair}` : key,
	}),
}))

let client: QueryClient
let root: Root
let container: HTMLDivElement
const Location = () => {
	const { pathname, search } = useLocation()
	const navigate = useNavigate()
	return (
		<button
			type="button"
			aria-label="history-back"
			onClick={() => navigate(-1)}
		>
			{pathname}
			{search}
		</button>
	)
}
const render = (path = '/liquidity') =>
	act(async () => {
		root.render(
			<QueryClientProvider client={client}>
				<RadixTooltip.Provider>
					<MemoryRouter initialEntries={[path]}>
						<Routes>
							<Route path="/liquidity/:asset?" element={<Liquidity />} />
						</Routes>
						<Location />
					</MemoryRouter>
				</RadixTooltip.Provider>
			</QueryClientProvider>,
		)
	})
const button = (text: string) =>
	[...container.querySelectorAll('button')].find(
		(item) => item.textContent === text,
	)!
const click = (element: HTMLElement) => act(async () => element.click())
const positionsFilter = () =>
	container.querySelector<HTMLInputElement>('label > input[type="checkbox"]')!

const settleReserves = async () => {
	// Let the query observer notify React before waiting for the lazy chart.
	await act(async () => new Promise<void>((resolve) => setTimeout(resolve, 0)))
	await act(() => vi.dynamicImportSettled())
}
const chartProps = (asset: string) =>
	mocked.chart.mock.calls.findLast(
		([props]) => props.label === `reserveChartLabel DOT / ${asset}`,
	)![0]

const changeInput = (input: HTMLInputElement, value: string) =>
	act(async () => {
		Object.getOwnPropertyDescriptor(
			HTMLInputElement.prototype,
			'value',
		)!.set!.call(input, value)
		input.dispatchEvent(new Event('input', { bubbles: true }))
	})

beforeEach(() => {
	vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
	vi.stubGlobal(
		'ResizeObserver',
		class {
			observe = vi.fn()
			unobserve = vi.fn()
			disconnect = vi.fn()
		},
	)
	vi.clearAllMocks()
	client = new QueryClient()
	mocked.fetchLiquidityReserves
		.mockReset()
		.mockResolvedValue({ liquidityReserves: [] })
	mocked.account = {
		address: 'first-account',
		source: 'extension',
	} as ImportedAccount
	mocked.canSign = true
	mocked.getBalance.mockReset()
	mocked.listeners.length = 0
	mocked.serviceApi.assetHub.subscribeMarket.mockImplementation(
		(address, onUpdate, onError) => {
			const stop = vi.fn()
			mocked.listeners.push({ address, onUpdate, onError, stop })
			onUpdate(snapshot())
			return stop
		},
	)
	container = document.createElement('div')
	document.body.append(container)
	root = createRoot(container)
})
afterEach(async () => {
	await act(async () => root.unmount())
	client.clear()
	container.remove()
	vi.useRealTimers()
	vi.unstubAllGlobals()
})

test('the pool table reserves space, staggers the loaded rows and updates them in place', async () => {
	mocked.serviceApi.assetHub.subscribeMarket.mockImplementationOnce(
		(address, onUpdate, onError) => {
			const stop = vi.fn()
			mocked.listeners.push({ address, onUpdate, onError, stop })
			return stop
		},
	)
	await render()
	const table = container.querySelector('table[aria-label="pools"]')!
	const body = table.querySelector('tbody')!
	expect(table.closest('[aria-busy="true"]')).not.toBeNull()
	expect(body.getAttribute('aria-hidden')).toBe('true')
	expect(body.rows).toHaveLength(SwapPoolTokens.length)
	const loadingStatus = container.querySelector('[role="status"]')!
	expect(loadingStatus.textContent).toBe('loadingPools')
	expect(button('manage')).toBeUndefined()

	const market = snapshot()
	market.pools = SwapPoolTokens.map((asset, lpToken) => ({
		...market.pools[0],
		asset,
		lpToken,
	}))
	await act(async () => mocked.listeners[0].onUpdate(market))
	expect(container.querySelector('table')).toBe(table)
	expect(body.getAttribute('aria-hidden')).toBeNull()
	const rows = Array.from(body.rows)
	expect(rows.map((row) => row.style.animationDelay)).toEqual([
		'0ms',
		'60ms',
		'120ms',
	])
	expect(loadingStatus.isConnected).toBe(false)
	expect(table.closest('[aria-busy="true"]')).toBeNull()
	expect(button('manage')).toBeDefined()

	await act(async () =>
		mocked.listeners[0].onUpdate({ ...market, block: market.block + 1 }),
	)
	for (const [index, row] of rows.entries()) {
		expect(body.rows[index]).toBe(row)
	}
})

test('pool management has its own URL and breadcrumb, returning to the same pool filter', async () => {
	await render('/liquidity?network=polkadot')
	const listBreadcrumb = container.querySelector('nav[aria-label="liquidity"]')!
	const listView = listBreadcrumb.nextElementSibling
	expect(
		listBreadcrumb.querySelector('[aria-current="page"]')?.textContent,
	).toBe('overview')
	expect(listView?.querySelector('h1')?.textContent).toBe('liquidity')
	expect(
		listBreadcrumb.querySelector(
			'[aria-current="page"] svg[aria-hidden="true"]',
		),
	).not.toBeNull()
	expect(listBreadcrumb.querySelector('a')).toBeNull()
	const table = container.querySelector('table[aria-label="pools"]')!
	expect(
		Array.from(
			table.querySelectorAll('thead th[scope="col"]'),
			(cell) => cell.textContent,
		),
	).toEqual(['pool', 'reserves', 'swapFee', 'yourShare', 'options'])
	const poolHeader = table.querySelector('tbody th[scope="row"]')!
	expect(poolHeader.textContent).toContain('DOT / USDT')
	expect(
		Array.from(poolHeader.querySelectorAll('img'), (icon) =>
			icon.getAttribute('src'),
		),
	).toEqual([getFeeTokenIcon('DOT'), getFeeTokenIcon('USDT')])
	expect(container.querySelector('[aria-label="liquidity-editor"]')).toBeNull()
	expect(button('refresh')).toBeUndefined()
	await click(positionsFilter())
	expect(positionsFilter().checked).toBe(true)
	expect(
		container.querySelector('[aria-label="history-back"]')?.textContent,
	).toBe('/liquidity?network=polkadot')
	expect(listBreadcrumb.nextElementSibling).toBe(listView)
	await click(button('manage'))
	expect(
		container.querySelector('[aria-label="history-back"]')?.textContent,
	).toBe('/liquidity/USDT?network=polkadot')
	expect(container.querySelector('table')).toBeNull()
	expect(
		container.querySelector('[aria-label="liquidity-editor"]'),
	).not.toBeNull()
	expect(container.querySelector('[aria-current="page"]')?.textContent).toBe(
		'DOT / USDT',
	)
	const breadcrumb = container.querySelector('nav')!
	expect(breadcrumb).toBe(listBreadcrumb)
	expect(breadcrumb.querySelector('a')?.textContent).toBe('overview')
	expect(breadcrumb.querySelector('a svg[aria-hidden="true"]')).not.toBeNull()
	expect(breadcrumb.nextElementSibling).not.toBe(listView)
	expect(breadcrumb.closest('header')).toBeNull()
	expect(breadcrumb.nextElementSibling?.querySelector('h1')?.textContent).toBe(
		'DOT / USDT',
	)
	expect(breadcrumb.nextElementSibling?.querySelector('p')?.textContent).toBe(
		'manageLiquidity DOT / USDT',
	)
	await click(container.querySelector('nav a')!)
	expect(container.querySelector('table')).not.toBeNull()
	expect(positionsFilter().checked).toBe(true)
	expect(mocked.serviceApi.assetHub.subscribeMarket).toHaveBeenCalledOnce()
})

test('pool reserves use K and M with up to four decimal places and reveal exact amounts on focus', async () => {
	await render()
	const trigger = container.querySelector<HTMLButtonElement>('tbody td button')!
	expect(Array.from(trigger.children, (amount) => amount.textContent)).toEqual([
		'1.2878M',
		'2.0001K',
	])
	const reserveIcons = Array.from(trigger.querySelectorAll('img'), (icon) => [
		icon.alt,
		icon.getAttribute('src'),
	])
	expect(reserveIcons).toEqual([
		['DOT', getFeeTokenIcon('DOT')],
		['USDT', getFeeTokenIcon('USDT')],
	])
	await act(async () => trigger.focus())
	const tooltip = document.getElementById(
		trigger.getAttribute('aria-describedby') ?? '',
	)
	expect(tooltip?.getAttribute('role')).toBe('tooltip')
	expect(tooltip?.textContent).toContain('1,287,830.1225779509 DOT')
	expect(tooltip?.textContent).toContain('2,000.123456 USDT')
})

test('tiny positive pool shares show a threshold and reveal a nonzero percentage on focus', async () => {
	await render()
	const setSupply = (lpSupply: bigint) =>
		act(async () => {
			const market = snapshot(1n)
			market.pools[0].lpSupply = lpSupply
			mocked.listeners[0].onUpdate(market)
		})
	await setSupply(9_000_000n)
	const share =
		container.querySelector<HTMLTableRowElement>('tbody tr')!.cells[3]
	const trigger = share.querySelector('button')!
	expect(trigger.textContent).toBe('<0.0001%')
	await act(async () => trigger.focus())
	const tooltip = document.getElementById(
		trigger.getAttribute('aria-describedby')!,
	)
	expect(tooltip?.textContent).toBe('0.0000111111%')

	await setSupply(2n ** 128n - 1n)
	expect(tooltip?.textContent).toBe(
		'0.000000000000000000000000000000000000293873%',
	)
	await setSupply(1_000_000n)
	expect(share.querySelector('button')).toBeNull()
	expect(share.firstChild?.textContent).toBe('0.0001%')
})

test('reserve history shows a heading and placeholder while loading and can retry a failed request', async () => {
	const pending = Promise.withResolvers<{
		liquidityReserves: LiquidityReserveSnapshot[]
	}>()
	mocked.fetchLiquidityReserves.mockReturnValueOnce(pending.promise)
	await render()
	const history = container.querySelector('section:has([aria-busy="true"])')!
	expect(history.querySelector('h2')?.textContent).toBe('reserveHistory')
	expect(history.querySelector('[role="status"]')?.textContent).toBe(
		'loadingReserveHistory',
	)
	expect(history.querySelector('p, article')).toBeNull()
	pending.reject(new Error('offline'))
	await settleReserves()
	expect(history.querySelector('[role="alert"]')?.textContent).toContain(
		'reserveHistoryUnavailable',
	)
	await click(button('retry'))
	await settleReserves()
	expect(history.querySelector('[role="alert"], [aria-busy="true"]')).toBeNull()
	expect(history.querySelectorAll('article')).toHaveLength(
		SwapPoolTokens.length,
	)
	expect(history.textContent).toContain('noReserveHistory')
	expect(mocked.fetchLiquidityReserves).toHaveBeenCalledTimes(2)
})

const dailySnapshots = (date: string) => ({
	liquidityReserves: SwapPoolTokens.map((asset) => ({
		date,
		assetId: swapAssetId(asset),
		reserveDot: '10000000000',
		reserveAsset: '2500000',
	})),
})

test('reserve history is cached across navigation and refreshed on the next UTC day', async () => {
	vi.useFakeTimers({ toFake: ['Date'] })
	vi.setSystemTime('2026-12-22T12:00:00Z')
	mocked.fetchLiquidityReserves
		.mockResolvedValueOnce(dailySnapshots('2026-12-22'))
		.mockResolvedValueOnce(dailySnapshots('2026-12-23'))
	await render()
	await settleReserves()
	const visitPool = async (at: string) => {
		await click(button('manage'))
		vi.setSystemTime(at)
		await click(container.querySelector('nav a')!)
		await settleReserves()
	}
	await visitPool('2026-12-22T23:59:59Z')
	expect(mocked.fetchLiquidityReserves).toHaveBeenCalledOnce()
	expect(chartProps('USDT').dates.at(-1)).toBe('2026-12-22')
	await visitPool('2026-12-23T00:03:00Z')
	expect(mocked.fetchLiquidityReserves).toHaveBeenCalledTimes(2)
	expect(chartProps('USDT').dates.at(-1)).toBe('2026-12-23')
})

test('an open page refreshes at UTC rollover and rechecks delayed snapshots', async () => {
	vi.useFakeTimers({ toFake: ['Date', 'setInterval', 'clearInterval'] })
	vi.setSystemTime('2026-12-22T23:59:50Z')
	mocked.fetchLiquidityReserves
		.mockResolvedValueOnce(dailySnapshots('2026-12-22'))
		.mockResolvedValueOnce(dailySnapshots('2026-12-22'))
		.mockResolvedValueOnce(dailySnapshots('2026-12-23'))
	await render()
	await settleReserves()
	const advance = async (ms: number) => {
		await act(async () => {
			await vi.advanceTimersByTimeAsync(ms)
		})
		await settleReserves()
	}
	await advance(10_000)
	expect(mocked.fetchLiquidityReserves).toHaveBeenCalledTimes(2)
	expect(chartProps('USDT').series[0].values.slice(-2)).toEqual(['1', null])
	await advance(5 * 60_000)
	expect(chartProps('USDT').series[0].values.at(-1)).toBe('1')
	await advance(60 * 60_000)
	expect(mocked.fetchLiquidityReserves).toHaveBeenCalledTimes(3)
})

test('the reserve charts show 30 days at each asset’s precision, with gaps for missing days', async () => {
	mocked.account = null
	vi.useFakeTimers({ toFake: ['Date'] })
	vi.setSystemTime('2026-12-22T12:00:00Z')
	const date = (daysAgo: number) =>
		subUTCDays(new Date(), daysAgo).toISOString().slice(0, 10)
	const snapshots: LiquidityReserveSnapshot[] = [
		{
			date: date(5),
			assetId: swapAssetId('dotUSD'),
			reserveDot: '10000000000',
			reserveAsset: '2500000',
		},
		{
			date: date(29),
			assetId: swapAssetId('USDC'),
			reserveDot: '10000000001',
			reserveAsset: '0',
		},
		{
			date: date(2),
			assetId: swapAssetId('USDT'),
			reserveDot: '12878301225779509',
			reserveAsset: '2000123456',
		},
	]
	mocked.fetchLiquidityReserves.mockResolvedValue({
		liquidityReserves: snapshots,
	})
	await render()
	await settleReserves()
	const charts = container.querySelector('section:has(article)')!
	expect(mocked.fetchLiquidityReserves).toHaveBeenCalledExactlyOnceWith(
		30,
		expect.objectContaining({ fetchPolicy: 'no-cache', throwOnError: true }),
	)
	expect(charts.textContent).not.toContain('reservesAsOf')
	expect(charts.querySelector('button')).toBeNull()
	expect(
		Array.from(charts.querySelectorAll('h3'), ({ textContent }) => textContent),
	).toEqual(SwapPoolTokens.map((asset) => `DOT / ${asset}`))
	for (const asset of SwapPoolTokens) {
		const { series, dates } = chartProps(asset)
		expect(dates).toHaveLength(30)
		expect(series.map(({ color }) => color)).toEqual([
			'#626672',
			getFeeTokenColor(asset),
		])
		expect(series.map(({ unit }) => unit)).toEqual(['DOT', asset])
	}
	const usdt = chartProps('USDT')
	expect(usdt.dates.slice(-3)).toEqual([date(2), date(1), date(0)])
	expect(usdt.series.map(({ values }) => values.slice(-3))).toEqual([
		['1287830.1225779509', null, null],
		['2000.123456', null, null],
	])
	expect(chartProps('USDC').series.map(({ values }) => values[0])).toEqual([
		'1.0000000001',
		'0',
	])
	expect(
		charts.querySelector('[title="1287830.1225779509 DOT"]'),
	).not.toBeNull()
	const canvases = charts.querySelectorAll('canvas')
	const renders = mocked.chart.mock.calls.length
	await click(positionsFilter())
	expect(container.querySelector('section:has(article)')).toBe(charts)
	expect([...canvases].every((canvas) => canvas.isConnected)).toBe(true)
	expect(mocked.chart).toHaveBeenCalledTimes(renders)
})

test('the positions checkbox filters only the pool rows without navigation or chart updates', async () => {
	await render()
	await settleReserves()
	const table = container.querySelector('table')!
	const history = container.querySelector('section:has(article)')!
	const cards = Array.from(history.querySelectorAll('article'))
	expect(cards.map((card) => card.style.animationDelay)).toEqual([
		'0ms',
		'60ms',
		'120ms',
	])
	const market = snapshot()
	market.pools = [
		{ ...market.pools[0], asset: 'dotUSD', lpBalance: 0n },
		...market.pools,
	]
	await act(async () => mocked.listeners[0].onUpdate(market))
	const usdtRow = table.tBodies[0].rows[1]

	const filter = positionsFilter()
	await click(filter)
	expect(filter.checked).toBe(true)
	expect(container.querySelector('table')).toBe(table)
	expect(table.tBodies[0].rows).toHaveLength(1)
	expect(table.tBodies[0].rows[0]).toBe(usdtRow)
	expect(cards.every((card) => card.isConnected)).toBe(true)

	await click(filter)
	expect(filter.checked).toBe(false)
	expect(container.querySelector('table')).toBe(table)
	expect(table.tBodies[0].rows).toHaveLength(2)
	expect(cards.every((card) => card.isConnected)).toBe(true)
	expect(mocked.fetchLiquidityReserves).toHaveBeenCalledOnce()
})

test('a direct pool URL and browser back navigation work', async () => {
	await render('/liquidity/USDT')
	expect(container.querySelector('h1')?.textContent).toBe('DOT / USDT')
	await click(container.querySelector('nav a')!)
	await click(button('manage'))
	await click(container.querySelector('[aria-label="history-back"]')!)
	expect(container.querySelector('table')).not.toBeNull()
})

const setupEditor = async (fresh = true) => {
	const { LiquidityEditor } = await vi.importActual<
		typeof import('../../app-swap/src/pages/Liquidity/LiquidityEditor')
	>('../../app-swap/src/pages/Liquidity/LiquidityEditor')
	const exchange = {
		...mocked.serviceApi.assetHub,
		market: vi.fn(),
		addLiquidity: vi.fn(),
		removeLiquidity: vi.fn(),
	}
	const renderEditor = (pool: AssetHubMarket['pools'][number]) =>
		act(async () => {
			root.render(
				<LiquidityEditor
					pool={pool}
					exchange={exchange}
					account={mocked.account}
					canSign={mocked.canSign}
					fresh={fresh}
				/>,
			)
		})
	return { renderEditor, exchange }
}

test('liquidity mode tabs sit above the card and switch the form inside it', async () => {
	mocked.account = null
	mocked.canSign = false
	const { renderEditor } = await setupEditor(false)
	await renderEditor(snapshot().pools[0])
	const addTab = button('addLiquidity')
	const removeTab = button('removeLiquidity')
	const tabs = addTab.closest('section')!
	const card = tabs.nextElementSibling!
	expect(tabs.contains(removeTab)).toBe(true)
	expect(addTab.getAttribute('aria-pressed')).toBe('true')
	expect(card.textContent).toContain('depositDot')
	await click(removeTab)
	expect(removeTab.getAttribute('aria-pressed')).toBe('true')
	const slider = card.querySelector<HTMLInputElement>('input[type="range"]')!
	expect(slider.value).toBe('100')
	const half = button('50%')
	await click(half)
	expect(half.getAttribute('aria-pressed')).toBe('true')
	expect(slider.value).toBe('50')
	expect(slider.getAttribute('aria-valuetext')).toBe('50%')
	await changeInput(slider, '60')
	expect(slider.getAttribute('aria-valuetext')).toBe('60%')
	expect(half.getAttribute('aria-pressed')).toBe('false')
	await click(addTab)
	expect(card.textContent).toContain('depositDot')
})

test('invalid pool URLs return to Liquidity', async () => {
	await render('/liquidity/unsupported')
	expect(
		container.querySelector('[aria-label="history-back"]')?.textContent,
	).toBe('/liquidity')
	expect(container.querySelector('table')).not.toBeNull()
})

test('a DOT / dotUSD deposit updates the existing pool row and appears in Your positions', async () => {
	await render()
	const listener = mocked.listeners[0]
	await act(async () =>
		listener.onUpdate({ ...snapshot(), pools: [dotUsdPool] }),
	)
	const row = container.querySelector<HTMLTableRowElement>('tbody tr')!
	expect(row.cells[3].textContent).toBe('0%')
	await act(async () =>
		listener.onUpdate({
			...snapshot(),
			block: 2,
			pools: [dotUsdPoolAfterDeposit],
		}),
	)
	expect(container.querySelector('tbody tr')).toBe(row)
	expect(row.cells[3].textContent).toBe('4.7619%5 dotUSD + 1 DOT')
	await click(positionsFilter())
	expect(container.querySelector('tbody tr')).toBe(row)
})

test('a deposit updates the position above the withdrawal slider and leaves withdrawal available', async () => {
	const { renderEditor, exchange } = await setupEditor()
	await renderEditor(dotUsdPool)
	const dotInput = container.querySelector<HTMLInputElement>(
		'input[aria-label="DOT amount"]',
	)!
	await changeInput(dotInput, '1')
	const [deposit] = mocked.liquidityAction.mock.lastCall!
	expect(deposit.valid).toBe(true)
	await click(button('removeLiquidity'))
	expect(container.textContent).toContain('noPositionInPool')
	await act(async () => deposit.onComplete())
	await renderEditor(dotUsdPoolAfterDeposit)
	const slider = container.querySelector<HTMLInputElement>(
		'input[type="range"]',
	)!
	const position = slider.closest('label')?.previousElementSibling
	expect(position?.textContent).toBe('currentPosition1 DOT + 5 dotUSD')
	expect(container.textContent).toContain(
		'estimatedWithdrawal0.99 DOT + 4.95 dotUSD',
	)
	expect(container.textContent).not.toContain('noPositionInPool')
	expect(mocked.liquidityAction.mock.lastCall?.[0].valid).toBe(true)
	expect(exchange.removeLiquidity).toHaveBeenLastCalledWith(
		dotUsdPoolAfterDeposit,
		50_000n,
		mocked.account?.address,
		50,
	)
	await click(button('50%'))
	expect(position?.textContent).toBe('currentPosition1 DOT + 5 dotUSD')
	expect(container.textContent).toContain(
		'estimatedWithdrawal0.495 DOT + 2.475 dotUSD',
	)
})

test('maximum deposit reserves both assets and the network fee, and a late inclusion preserves a newer draft', async () => {
	const { renderEditor } = await setupEditor()
	mocked.getBalance.mockImplementation((_, symbol) => ({
		chain: 'statemint',
		symbol: symbol as 'DOT' | 'dotUSD',
		decimals: symbol === 'DOT' ? 10 : 6,
		free: symbol === 'DOT' ? 10_100_000_000n : 10_010_000n,
		frozen: 0n,
		existentialDeposit: symbol === 'DOT' ? 100_000_000n : 10_000n,
	}))
	await renderEditor(dotUsdPool)
	const field = (token: string) =>
		container.querySelector<HTMLInputElement>(
			`input[aria-label="${token} amount"]`,
		)!
	await click(button('5 dotUSD'))
	expect(field('dotUSD').value).toBe('5')
	const initial = mocked.liquidityAction.mock.lastCall![0]
	await act(async () => initial.onEstimatedFee!(100_000_000n))
	expect(field('DOT').value).toBe('0.989')
	expect(field('dotUSD').value).toBe('4.945')
	const submitted = mocked.liquidityAction.mock.lastCall![0]
	await changeInput(field('DOT'), '0.5')
	await act(async () => submitted.onComplete())
	expect(field('DOT').value).toBe('0.5')
	expect(field('dotUSD').value).toBe('2.5')
})

test('reinclusion of an earlier withdrawal preserves the next selected percentage', async () => {
	const { renderEditor } = await setupEditor()
	await renderEditor(dotUsdPoolAfterDeposit)
	await click(button('removeLiquidity'))
	const original = mocked.liquidityAction.mock.lastCall![0]
	await act(async () => original.onComplete())
	expect(mocked.liquidityAction.mock.lastCall![0].valid).toBe(false)
	await click(button('25%'))
	await act(async () => original.onComplete())
	expect(mocked.liquidityAction.mock.lastCall![0].valid).toBe(true)
	expect(
		container.querySelector<HTMLInputElement>('input[type=range]')?.value,
	).toBe('25')
})

test('subscription updates remove closed positions and recover from errors without refreshing', async () => {
	await render('/liquidity?tab=positions')
	const listener = mocked.listeners[0]
	await act(async () => listener.onError(new Error('Connection interrupted')))
	expect(container.querySelector('[role="alert"]')?.textContent).toBe(
		'Connection interrupted',
	)
	await act(async () => listener.onUpdate(snapshot(0n)))
	expect(container.querySelector('[role="alert"]')).toBeNull()
	expect(container.querySelector('tbody')?.children).toHaveLength(0)
	expect(container.textContent).toContain('noPositions')
	await click(positionsFilter())
	expect(container.querySelector('tbody')?.children).toHaveLength(1)
})

test('account changes unsubscribe and ignore late updates from the previous account', async () => {
	await render('/liquidity/USDT')
	const previous = mocked.listeners[0]
	expect(previous.address).toBe('first-account')
	mocked.account = {
		address: 'second-account',
		source: 'extension',
	} as ImportedAccount
	await render('/liquidity/USDT')
	expect(previous.stop).toHaveBeenCalledOnce()
	expect(mocked.listeners[1].address).toBe('second-account')
	expect(
		container
			.querySelector('[aria-label="liquidity-editor"]')
			?.getAttribute('data-account'),
	).toBe('second-account')
	await act(async () => mocked.listeners[1].onUpdate(snapshot(50n)))
	await act(async () => previous.onUpdate(snapshot(9_999n)))
	expect(
		container.querySelector('[aria-label="liquidity-editor"]')?.textContent,
	).toBe('50')
	await act(async () => root.unmount())
	expect(mocked.listeners[1].stop).toHaveBeenCalledOnce()
	root = createRoot(container)
})

test('the positions filter prompts for an account within the pool list', async () => {
	mocked.account = null
	await render()
	const table = container.querySelector('table')!
	expect(table.tBodies[0].rows[0].cells[3].textContent).toBe('—')
	await click(positionsFilter())
	expect(container.textContent).toContain('selectAccountForPositions')
	expect(container.querySelector('table')).toBe(table)
	expect(table.tBodies[0].rows).toHaveLength(0)
	expect(mocked.listeners[0].address).toBeUndefined()
})

test('read-only active accounts can view their positions without enabling signing', async () => {
	mocked.canSign = false
	await render('/liquidity/USDT')
	expect(mocked.listeners[0].address).toBe('first-account')
	expect(
		container
			.querySelector('[aria-label="liquidity-editor"]')
			?.getAttribute('data-can-sign'),
	).toBe('false')
})
