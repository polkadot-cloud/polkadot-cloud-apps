// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import { beforeEach, expect, test, vi } from 'vitest'
import { createElement } from '../../app-staking/node_modules/react/index.js'
import { renderToStaticMarkup } from '../../app-staking/node_modules/react-dom/server.node.js'
import { MenuControls } from '../../app-staking/src/library/GenerateNominations/Controls/MenuControls'
import { NominationsView } from '../../app-staking/src/library/GenerateNominations/NominationsView'
import type {
	FilterHandler,
	NominationsViewProps,
} from '../../app-staking/src/library/GenerateNominations/types'
import { getValidatorItemWarnings } from '../../app-staking/src/library/GenerateNominations/utils'
import { MenuAction } from '../../app-staking/src/library/ManageNominations/MenuAction'
import type { ValidatorListProps } from '../../app-staking/src/library/ValidatorList/types'
import { ValidatorWarnings } from '../../app-staking/src/library/ValidatorList/ValidatorWarnings'
import statusClasses from '../../ui-core/src/base/StatusCard/index.module.scss'

const { state } = vi.hoisted(() => ({
	state: {
		fetching: false,
		method: 'Optimal Selection' as string | null,
		healthActive: false,
		hasDangerWarnings: false,
		missingContactAddresses: new Set<string>(),
	},
}))
vi.mock('contexts/ManageNominations', () => ({
	useManageNominations: () => ({
		...state,
		nominations: [{ address: 'validator', prefs: null }],
		defaultNominations: [],
	}),
}))
vi.mock('contexts/List', () => import('../../app-staking/src/contexts/List'))
vi.mock('contexts/Validators/ValidatorEntries', () => ({
	useValidators: () => ({
		missingContactAddresses: state.missingContactAddresses,
	}),
}))
vi.mock(
	'library/Prompt/Confirm',
	() => import('../../app-staking/src/library/Prompt/Confirm'),
)
vi.mock('pages/Nominate/Wrappers', () => ({ Subheading: 'div' }))
vi.mock(
	'../../app-staking/node_modules/@polkadot-cloud/connect/index.js',
	() => ({
		useActiveAccount: () => ({ activeAddress: 'nominator' }),
		useImportedAccounts: () => ({
			accountsInitialised: true,
			isReadOnlyAccount: () => false,
		}),
	}),
)
vi.mock('../../hooks/src/useApi', () => ({
	useApi: () => ({ isReady: true, activeEra: { index: 100 } }),
}))
vi.mock('../../hooks/src/useNetwork', () => ({
	useNetwork: () => ({ network: 'polkadot' }),
}))
vi.mock('../../hooks/src/useTheme', () => ({
	useTheme: () => ({ themeElementRef: { current: null } }),
}))
vi.mock('../../data-gate/src/index', () => ({
	useValidatorOverviews: () => ({ data: undefined }),
}))
vi.mock('../../ui-overlay/src/index', () => ({
	useOverlay: () => ({ modal: {} }),
}))
vi.mock('hooks/useNominationHealth', () => ({
	useNominationHealth: () => ({
		active: state.healthActive,
		hasDangerWarnings: state.hasDangerWarnings,
		validatorsWithIssues: [],
		setNominationHealth: vi.fn(),
	}),
}))
vi.mock(
	'library/GenerateNominations/Controls/MenuPopover',
	() =>
		import(
			'../../app-staking/src/library/GenerateNominations/Controls/MenuPopover'
		),
)
vi.mock('../../app-staking/src/library/ManageNominations/Form', () => ({
	Form: () => null,
}))
vi.mock('hooks/useValidatorDetailsEnabled', () => ({
	useValidatorDetailsEnabled: () => false,
}))
vi.mock('../../hooks/src/useValidatorWarnings', () => ({
	useValidatorWarnings: () => ({ warnings: {} }),
}))
vi.mock('library/ValidatorList/useValidatorDetails', () => ({
	useValidatorDetails: () => ({
		isLoading: false,
		retainmentByAddress: new Map(),
	}),
}))
vi.mock('library/ValidatorList', () => ({
	ValidatorListInner: ({
		BeforeListNode,
		validators,
		validatorWarnings,
	}: Pick<
		ValidatorListProps,
		'BeforeListNode' | 'validators' | 'validatorWarnings'
	>) =>
		createElement(
			'section',
			{ 'data-validator-list': true },
			BeforeListNode,
			validators.map(({ address }) =>
				createElement(
					'article',
					{ key: address, 'data-validator-item': address },
					createElement(ValidatorWarnings, {
						format: 'row',
						warnings: getValidatorItemWarnings(validatorWarnings?.[address]),
					}),
				),
			),
		),
}))
vi.mock('../../app-staking/src/library/GenerateNominations/Methods', () => ({
	Methods: () => 'method-selection',
}))
vi.mock('library/NominationWarnings', () => ({
	RetainmentThresholdDanger: () => null,
}))
vi.mock(
	'../../app-staking/node_modules/react-i18next/dist/es/index.js',
	() => ({
		useTranslation: () => ({ t: (key: string) => key }),
	}),
)

const handler = (
	group: FilterHandler['group'],
	title: string,
): FilterHandler => ({
	group,
	title,
	onClick: vi.fn(),
	disabled: false,
})
const filters = [
	handler('cloud', 'cloudValidator'),
	handler('other', 'highRetainer'),
	handler('other', 'highCompounder'),
	handler('other', 'highActivity'),
	handler('search', 'search'),
]
const props: NominationsViewProps = {
	canManageNominations: true,
	displayFor: 'canvas',
	eligibilityLoading: false,
	filterHandlers: filters,
	menuControls: (controls) =>
		createElement(
			'nav',
			{ 'data-control-bar': true },
			createElement(
				MenuControls,
				{ setters: [], allowRevert: false },
				controls,
			),
		),
	selectHandler: {
		title: 'removeSelected',
		popover: { text: '', callback: vi.fn() },
	},
	standaloneCards: false,
}

beforeEach(() => {
	state.fetching = false
	state.method = 'Optimal Selection'
	state.healthActive = false
	state.hasDangerWarnings = false
	state.missingContactAddresses.clear()
})

test.each([
	['canvas', false],
	['card', false],
	['default', true],
] as const)(
	'%s standalone=%s shares one bar with the validator list selection provider',
	(displayFor, standaloneCards) => {
		const markup = renderToStaticMarkup(
			createElement(NominationsView, { ...props, displayFor, standaloneCards }),
		)
		const bars = [
			...markup.matchAll(
				/<nav[^>]*data-control-bar="true"[^>]*>[\s\S]*?<\/nav>/g,
			),
		]
		expect(bars).toHaveLength(1)
		const bar = bars[0][0]
		for (const label of [
			'generate',
			'cloudValidator',
			'otherValidators',
			'search',
		]) {
			expect(bar).toContain(label)
			expect(markup.replace(bar, '')).not.toContain(label)
		}
		// Candidate strategies belong to the closed dropdown, not a second row.
		for (const label of ['highRetainer', 'highCompounder', 'highActivity'])
			expect(markup).not.toContain(label)
	},
)

test('regeneration keeps the unified bar visible and disables every validator action', () => {
	state.fetching = true
	const markup = renderToStaticMarkup(createElement(NominationsView, props))
	const bar = markup.match(/<nav[^>]*>[\s\S]*?<\/nav>/)?.[0] ?? ''
	expect(bar.match(/disabled=""/g)).toHaveLength(4)
	expect(markup).toContain('fetchingValidators')
})

test.each([
	{ scenario: 'selected validator lacks contact details', showWarning: true },
	{ scenario: 'no confirmed missing contact details', missing: [] },
	{
		scenario: 'only an unselected validator lacks contact details',
		missing: ['other'],
	},
	{ scenario: 'health check is disabled', healthActive: false },
	{ scenario: 'editor is embedded', standaloneCards: false },
])(
	'contact warning above the list and on the item when $scenario',
	({
		missing = ['validator'],
		standaloneCards = true,
		healthActive = true,
		showWarning = false,
	}) => {
		state.healthActive = healthActive
		state.missingContactAddresses = new Set(missing)
		const markup = renderToStaticMarkup(
			createElement(NominationsView, {
				...props,
				displayFor: 'default',
				standaloneCards,
			}),
		)
		const itemStart = markup.indexOf('<article data-validator-item=')
		expect(itemStart).toBeGreaterThan(-1)
		const summary = markup.slice(0, itemStart)
		const item = markup.slice(itemStart)
		expect(summary.includes('missingContactInfoWarning')).toBe(showWarning)
		expect(summary.includes(statusClasses.warning)).toBe(showWarning)
		expect(item.includes('missingContactInfo')).toBe(showWarning)
		expect(item.includes('data-severity="warning"')).toBe(showWarning)
		expect(markup).not.toContain(statusClasses.danger)
		expect(markup).not.toContain('data-severity="danger"')
	},
)

test.each([{ canManageNominations: false }, { eligibilityLoading: true }])(
	'ineligible or loading accounts cannot see validator additions',
	(overrides) => {
		const markup = renderToStaticMarkup(
			createElement(NominationsView, { ...props, ...overrides }),
		)
		for (const label of ['cloudValidator', 'otherValidators', 'search'])
			expect(markup).not.toContain(label)
	},
)

test('method selection does not expose validator additions before a method is chosen', () => {
	state.method = null
	const markup = renderToStaticMarkup(createElement(NominationsView, props))
	expect(markup).toContain('method-selection')
	for (const label of ['cloudValidator', 'otherValidators', 'search'])
		expect(markup).not.toContain(label)
})

test.each([
	[false, false, false, 'submit', true],
	[true, false, true, 'submit', false],
	[false, true, true, 'submit', false],
	[true, true, false, 'fixIssues', false],
	[true, true, true, 'fixIssues', false],
] as const)(
	'health=%s warnings=%s valid=%s shows %s with disabled=%s',
	(healthActive, hasDangerWarnings, valid, label, disabled) => {
		Object.assign(state, { healthActive, hasDangerWarnings })
		const markup = renderToStaticMarkup(
			createElement(MenuAction, {
				isPool: false,
				valid,
				submitExtrinsic: {
					txInitiated: false,
					uid: 0,
					onSubmit: vi.fn(),
					proxySupported: false,
					submitAccount: null,
					proxyAccount: null,
				},
			}),
		)
		expect(markup).toContain(label)
		expect(markup.includes('disabled=""')).toBe(disabled)
	},
)

test.each([true, false])(
	'Other Validators disables only when every candidate is unavailable: %s',
	(allDisabled) => {
		const markup = renderToStaticMarkup(
			createElement(NominationsView, {
				...props,
				filterHandlers: filters.map((filter) => ({
					...filter,
					disabled: filter.title === 'highRetainer' || allDisabled,
				})),
			}),
		)
		const otherButton = [
			...markup.matchAll(/<button\b[^>]*>[\s\S]*?<\/button>/g),
		].find(([button]) => button.includes('otherValidators'))?.[0]
		expect(otherButton).toBeDefined()
		expect(otherButton?.includes('disabled=""')).toBe(allDisabled)
	},
)
