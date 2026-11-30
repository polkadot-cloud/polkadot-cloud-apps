// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import type { IconDefinition } from '@fortawesome/free-solid-svg-icons'
import type {
	ValidatorRetainmentResult,
	ValidatorWarningType,
} from 'plugin-staking-api/types'
import type { Dispatch, ReactNode, SetStateAction } from 'react'
import type {
	AnyFunction,
	DisplayFor,
	NominationSelection,
	Validator,
} from 'types'

export interface GenerateNominationsProps {
	nominator?: string | null
	setters: AnyFunction[]
	canManageNominations?: boolean
	displayFor?: DisplayFor
	eligibilityLoading?: boolean
	ineligibleStatus?: Exclude<ConnectStatus, 'disconnected'>
	menuControls?: (validatorControls: ReactNode) => ReactNode
	selectionActionTarget?: HTMLDivElement | null
	standaloneCards?: boolean
}

export interface NominationsViewProps {
	nominator?: string | null
	cloudValidatorHandler?: FilterHandler
	canManageNominations: boolean
	displayFor: DisplayFor
	eligibilityLoading: boolean
	filterHandlers: FilterHandler[]
	ineligibleStatus?: Exclude<ConnectStatus, 'disconnected'>
	menuControls: (validatorControls: ReactNode) => ReactNode
	selectionActionTarget?: HTMLDivElement | null
	selectHandler: SelectHandler
	standaloneCards: boolean
}

export interface ConfirmActionProps {
	align?: 'start' | 'center' | 'end'
	attached?: boolean
	children: ReactNode
	controlKey: string
	disabled?: boolean
	onConfirm: () => void
	text: string
}

export interface ConnectProps {
	status?: ConnectStatus
}

export type ConnectStatus = 'disconnected' | 'notStaking' | 'validator'

export interface MethodsProps {
	setMethod: Dispatch<SetStateAction<string | null>>
	setNominations: Dispatch<SetStateAction<Validator[]>>
	setFetching: Dispatch<SetStateAction<boolean>>
}

export type NominationValidatorWarningType =
	| ValidatorWarningType
	| 'MISSING_CONTACT_INFO'

export type NominationValidatorWarnings = Record<
	string,
	NominationValidatorWarningType[]
>

export interface NominationHealthProps {
	allValidatorsWaiting: boolean
	isLoading: boolean
	retainmentByAddress: ReadonlyMap<string, ValidatorRetainmentResult | null>
	standalone?: boolean
	validators: Validator[]
	warnings: NominationValidatorWarnings
}

export interface RevertProps {
	disabled: boolean
	onClick: () => void
}

export interface StandaloneStyleProps {
	$standalone?: boolean
}

export type NominationSelectionWithResetCounter = NominationSelection & {
	reset: number
}

export type AddNominationsType =
	| 'High Performance Validator'
	| 'Active Validator'
	| 'Random Validator'

export interface SelectHandler {
	title: string
	popover: {
		text: string
		callback: (args: { selected: Validator[]; callback?: AnyFunction }) => void
	}
}

export interface FilterHandler {
	group: 'cloud' | 'other' | 'search'
	title: string
	onClick: () => void
	disabled: boolean
	disabledTooltip?: string
	icon?: IconDefinition
}

export interface PromptProps {
	callback: (newNominations: Validator[]) => void
	nominations: Validator[]
}
