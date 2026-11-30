// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import type { ListFormat } from 'contexts/List/types'
import type { ValidatorListEntry } from 'contexts/Validators/types'
import type {
	NominationValidatorWarnings,
	NominationValidatorWarningType,
} from 'library/GenerateNominations/types'
import type { ValidatorListConfig } from 'library/StakingApiValidatorList/filtersConfig'
import type {
	ValidatorAvgRewardRateBatch,
	ValidatorEraPoints,
	ValidatorRetainmentResult,
} from 'plugin-staking-api/types'
import type { ReactNode } from 'react'
import type { DisplayFor, Validator } from 'types'

export interface ValidatorDetailsData {
	detailedAddresses: ReadonlySet<string>
	eraPointsByAddress: ReadonlyMap<string, ValidatorEraPoints[]>
	isLoading: boolean
	rateByAddress: ReadonlyMap<string, ValidatorAvgRewardRateBatch['rate']>
	retainmentByAddress: ReadonlyMap<string, ValidatorRetainmentResult | null>
}

export interface ValidatorListProps {
	validators: Validator[]
	showShareLink?: boolean
	toggleFavorites?: boolean
	itemsPerPage?: number
	selectable?: boolean
	displayFor?: DisplayFor
	allowListFormat?: boolean
	forceListFormat?: ListFormat
	highlightRetainmentWarnings?: boolean
	defaultConfig?: ValidatorListConfig
	BeforeListNode?: ReactNode
	validatorDetails?: ValidatorDetailsData
	validatorWarnings?: NominationValidatorWarnings
	onRemove?: (params: {
		selected: Validator[]
		resetSelection?: () => void
	}) => void
}

export interface ItemProps {
	validator: ValidatorListEntry
	displayFor: DisplayFor
	format: ListFormat
	highlightRetainmentWarnings?: boolean
	showShareLink?: boolean
	toggleFavorites?: boolean
	eraPoints: ValidatorEraPoints[]
	rate?: number
	retainment?: ValidatorRetainmentResult | null
	warnings?: NominationValidatorWarningType[]
	isPreloading?: boolean
	onRemove?: (params: {
		selected: Validator[]
		resetSelection?: () => void
	}) => void
}
