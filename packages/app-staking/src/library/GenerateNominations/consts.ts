// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import type { NominationValidatorWarningType } from './types'

export const MissingContactInfoWarning = {
	type: 'MISSING_CONTACT_INFO',
	messageKey: 'missingContactInfoWarning',
	labelKey: 'missingContactInfo',
	severity: 'warning',
} as const

// Map each validator warning code to its message, highest severity first.
export const ValidatorWarningDefinitions: {
	type: NominationValidatorWarningType
	messageKey: string
	labelKey: string
	severity: 'danger' | 'warning'
	readMoreUrl?: string
}[] = [
	{
		type: 'ZUG_VALIDATOR',
		messageKey: 'zugValidatorWarning',
		labelKey: 'zugValidatorWarningLabel',
		severity: 'danger',
	},
	{
		type: 'HETZNER',
		messageKey: 'hetznerValidatorWarning',
		labelKey: 'hetznerValidatorWarningLabel',
		severity: 'warning',
	},
	MissingContactInfoWarning,
]
