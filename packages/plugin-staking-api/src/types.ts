// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import type {
	ApolloClient,
	ErrorLike,
	OperationVariables,
} from '@apollo/client'

interface Query<T> {
	loading: boolean
	error: ErrorLike | undefined
	refetch: (
		variables?: Partial<OperationVariables> | undefined,
	) => Promise<ApolloClient.QueryResult<T>>
}

export interface QueryReturn<T> extends Query<T> {
	data: T
}

export interface TokenPriceData {
	tokenPrice: TokenPrice
}

export interface TokenPrice {
	price: number
	change: number
}

export interface IdentityCacheData {
	identityCache: (IdentityCache & IdentityContacts)[]
}

export interface ValidatorDiscovery {
	address: string
	countryCode: string | null
	cloudProvider: string | null
}

export interface ValidatorDiscoveryData {
	getValidatorDiscovery: ValidatorDiscovery[]
}

export interface IdentityCache {
	address: string
	display: string | null
	superDisplay: string | null
	superValue: string | null
}

export interface IdentityContacts {
	email: string | null
	twitter: string | null
	website: string | null
	superEmail: string | null
	superTwitter: string | null
	superWebsite: string | null
}

export type RetainmentRankWindow = 'ONE_MONTH' | 'THREE_MONTHS'

export type ValidatorListOrder =
	| 'ACTIVITY'
	| 'RETAINMENT_HIGH'
	| 'RETAINMENT_LOW'

export type ValidatorListGroup =
	| 'ACTIVE'
	| 'INACTIVE'
	| 'MISSING_IDENTITY'
	| 'MISSING_CONTACT_INFO'
	| 'BLOCKED_NOMINATIONS'

export interface ValidatorListFilters {
	excludeBlocked?: boolean
	excludeMissingIdentity?: boolean
	excludeMissingContactInfo?: boolean
	activeOnly?: boolean
	active?: boolean
	matchAny?: ValidatorListGroup[]
	search?: string
}

export interface ValidatorListVariables extends Record<string, unknown> {
	network: string
	page?: number
	pageSize?: number
	order?: ValidatorListOrder
	orderWindow?: RetainmentRankWindow | null
	retainmentWindows?: RetainmentRankWindow[] | null
	filters?: ValidatorListFilters
}

export interface ValidatorListData {
	validatorList: ValidatorListResult
}

export interface ValidatorListResult {
	validators: ValidatorListItem[]
	page: number
	pageSize: number
	total: number
	totalPages: number
	hasNextPage: boolean
	activityEra: number | null
	totalActive: number
}

export interface ValidatorListItem {
	address: string
	prefs: {
		commission: number
		blocked: boolean
	}
	identity: Omit<IdentityCache, 'address'> | null
	active: boolean
	selfStake: string | null
	totalStake: string | null
	activityRank: number | null
	retainment: ValidatorRetainment
}

export type OperatorListOrder =
	| 'RETAINMENT_HIGH'
	| 'RETAINMENT_LOW'
	| 'VALIDATOR_COUNT'
	| 'AVERAGE_SELF_STAKE_HIGH'
	| 'AVERAGE_SELF_STAKE_LOW'

export interface OperatorListVariables extends Record<string, unknown> {
	network: string
	page?: number
	pageSize?: number
	order?: OperatorListOrder
	orderWindow?: RetainmentRankWindow | null
	retainmentWindows?: RetainmentRankWindow[] | null
	filters?: OperatorListFilters
}

export interface OperatorListFilters {
	search?: string
}

export interface OperatorListData {
	operatorList: OperatorListResult
}

export interface OperatorListResult {
	operators: OperatorListItem[]
	page: number
	pageSize: number
	total: number
	totalPages: number
	hasNextPage: boolean
}

export interface OperatorListItem {
	identity: {
		address: string
		display: string | null
	}
	validators: string[]
	validatorCount: number
	activeValidatorCount: number
	combinedSelfStake: string
	retainRank1m: number | null
	retainRank3m: number | null
	retainment: OperatorRetainment
}

export interface OperatorStatsVariables extends Record<string, unknown> {
	network: string
}

export interface OperatorStatsData {
	operatorStats: OperatorStatsResult
}

export interface OperatorStatsResult {
	totalOperators: number
	activeOperators: number
	operatorValidatorCoverage: number
}

export type ValidatorCandidateStrategy =
	| 'ACTIVE'
	| 'CLOUD'
	| 'HIGH_RETAINER'
	| 'HIGH_COMPOUNDER'

export type ValidatorCandidate = Pick<ValidatorListItem, 'address' | 'prefs'>

export interface ValidatorCandidateBatchVariables
	extends Record<string, unknown> {
	network: string
	strategies: ValidatorCandidateStrategy[]
	active?: boolean
	excludeAddresses?: string[]
	topPercent?: number
}

export interface OptimalValidatorBatchVariables
	extends Record<string, unknown> {
	network: string
	active?: boolean
	excludeAddresses?: string[]
}

export interface OptimalValidatorBatchData {
	fetchOptimalValidatorBatch: ValidatorCandidate[]
}

export interface AllRewardsData {
	allRewards: StakingReward[]
}

interface StakingRewardFields {
	era: number
	reward: string
	claimed: boolean
	timestamp: number
	validator: string
	page: number | null
	chainId: number | null
}

export interface NominatorReward extends StakingRewardFields {
	type: 'nominator'
}

export interface ValidatorIncentiveReward extends StakingRewardFields {
	type: 'validator-incentive'
	page: number
	chainId: number
}

export type StakingReward = NominatorReward | ValidatorIncentiveReward

export interface UnclaimedRewardsData {
	unclaimedRewards: UnclaimedRewards
}

export interface ValidatorRewardsData {
	validatorRewards: ValidatorReward[]
}

export interface ValidatorReward {
	era: number
	reward: string
	start: number
}

export interface PoolRewardData {
	poolRewards: PoolReward[]
}

export interface CombinedPoolRewardsData {
	combinedPoolRewards: CombinedPoolRewardsResult
}

export interface CombinedPoolRewardsResult {
	entries: CombinedPoolReward[]
	nextCursor: string | null
	hasNextPage: boolean
}

export interface PoolEraRewardsData {
	poolEraRewards: PoolReward[]
}

export interface EraActiveNominatorCountData {
	eraActiveNominatorCount: number
}

export interface EraTotalNominatorsData {
	eraTotalNominators: {
		totalNominators: number
	}
}

export interface NominatorRewardTrendData {
	nominatorRewardTrend: RewardTrend
}

export interface PoolRewardTrendData {
	poolRewardTrend: RewardTrend
}

export interface PayeeNominatorRewardsData {
	payeeNominatorRewards: PayeeNominatorRewardsResult
}

export interface PayeeNominatorRewardsResult {
	total: string
	rewards: PayeeEraReward[]
	active: PayeeNominatorReward[]
}

export interface PayeeEraReward {
	era: number
	reward: string
}

export interface PayeeNominatorReward {
	address: string
	label: string | null
	stakedBalance: string
	validatorApy: number
	incomingPayouts: string
}

export interface RewardTrend {
	reward: string
	previous: string
	change: {
		percent: string
		value: string
	}
}

export interface ActiveValidatorRanksData {
	activeValidatorRanks: ActiveValidatorRank[]
}

export interface ActiveValidatorRank {
	validator: string
	rank: number
}

export interface ValidatorEraPointsData {
	validatorEraPoints: ValidatorEraPoints[]
}

export interface UnclaimedRewards {
	total: string
	entries: EraUnclaimedReward[]
}
export interface EraUnclaimedReward {
	era: number
	reward: string
	validators: ValidatorUnclaimedReward[]
}

export interface ValidatorUnclaimedReward {
	validator: string
	reward: string
	page: number | null
}

export interface ValidatorEraPoints {
	era: number
	points: string
	start: number
}

export interface ValidatorEraPointsBatchData {
	validatorEraPointsBatch: ValidatorEraPointsBatch[]
}

export interface ValidatorEraPointsBatch {
	validator: string
	points: ValidatorEraPoints[]
}

export interface ValidatorAvgRewardRateBatchData {
	validatorAvgRewardRateBatch: ValidatorAvgRewardRateBatch[]
}

export interface ValidatorAvgRewardRateBatch {
	validator: string
	rate: number
}

export interface ValidatorRetainmentBatch {
	validator: string
	result: ValidatorRetainmentResult | null
}

export interface ValidatorRetainmentResult {
	months: ValidatorRetainmentWindow[]
	retainment: ValidatorRetainment
}

export interface ValidatorRetainmentData {
	validatorRetainment: ValidatorRetainmentResult | null
}

export interface RetainmentWindows<Window> {
	oneMonth: Window | null
	threeMonths: Window | null
}

export interface GraphRetainmentWindow {
	month: number
	year: number
	windowMonths: number
	includedMonthCount: number
	fromEra: number
	toEra: number
	fromTimestamp: number
	toTimestamp: number
	graphRewards: string
	netInflow: string
	retained: string
	retainmentRate: number | null
}

export interface ValidatorRetainmentWindow extends GraphRetainmentWindow {
	validatorRewards: string
	selfStakeChange: string
	compounded: string
	compoundRate: number | null
}

export type OperatorRetainmentWindow = GraphRetainmentWindow
export type ValidatorRetainment = RetainmentWindows<ValidatorRetainmentWindow>
export type OperatorRetainment = RetainmentWindows<OperatorRetainmentWindow>

export interface ValidatorDetailsBatchData
	extends ValidatorAvgRewardRateBatchData,
		ValidatorEraPointsBatchData {
	validatorRetainmentBatch: ValidatorRetainmentBatch[]
}

export interface PoolReward {
	reward: string
	timestamp: number
	who: string
	poolId: number
	source?: string
}

export interface CombinedPoolReward extends PoolReward {
	source: string
}

export interface PoolEraPointsData {
	poolEraPoints: PoolEraPoints[]
}

export interface PoolEraPoints {
	era: number
	points: string
	start: number
}

export interface PoolCandidatesData {
	poolCandidates: number[]
}

export interface PoolMembersData {
	poolMembers: PoolMembers
}

export interface PoolMembers {
	poolId: number
	totalMembers: number
	members: PoolMember[]
}

export interface PoolMember {
	poolId: number
	address: string
	points: string
	claimPermission: PoolMemberClaimPermission | null
	unbondingEras: {
		era: number
		amount: string
	}[]
}

export type PoolMemberClaimPermission =
	| 'Permissioned'
	| 'PermissionlessCompound'
	| 'PermissionlessWithdraw'
	| 'PermissionlessAll'

export interface PayoutsAndClaims extends Array<StakingReward | PoolReward> {}

export type RewardResult = StakingReward | PoolReward
export interface RewardResults extends Array<RewardResult> {}

export interface AverageRewardRateResult {
	rate: number
}

export interface ValidatorRanksResult
	extends Array<{ validator: string; rank: number }> {}

export interface ValidatorStatsData {
	validatorStats: ValidatorStats
}

export interface ValidatorStats {
	averageRewardRate: AverageRewardRateResult
	activeValidatorRanks: ValidatorRanksResult
}

export interface SearchValidatorsData {
	searchValidators: SearchValidators
}

export interface SanitizeNomineeCandidatesData {
	sanitizeNomineeCandidates: SanitizeNomineeCandidate[]
}

export interface SanitizeNomineeCandidate {
	address: string
	prefs: SanitizeNomineeCandidatePrefs
}

export interface SanitizeNomineeCandidatePrefs {
	commission: number
	blocked: boolean
}

export interface SearchValidators {
	total: number
	validators: {
		address: string
		commission: number
		blocked: boolean
		display: string
		superDisplay: string
	}[]
}

export interface GetNomineesStatusData {
	getNomineesStatus: { statuses: NomineeStatusEntry[] }
}

export interface GetNomineesInEraData {
	getNomineesInEra: string[]
}

export interface GetActiveStakerWithNomineesData {
	isActiveStaker: {
		active: boolean
	}
	getNomineesStatus: {
		statuses: NomineeStatusEntry[]
	}
}
export interface ActiveStatusWithNominees {
	active: boolean
	statuses: NomineeStatusEntry[]
}

export interface NomineeStatusEntry {
	address: string
	status: string
	// The supplied nominator's active stake backing this validator, in planck.
	activeBacking: string
}

export type StakerNominationStatus = 'active' | 'inactive' | 'waiting'

export interface GetNominationStatusData {
	getNominationStatus: {
		status: StakerNominationStatus
	}
}

export type ValidatorWarningType =
	| 'ZUG_VALIDATOR'
	| 'HETZNER'
	| 'LOW_HISTORICAL_BACKING'

export type ValidatorWarnings = Record<string, ValidatorWarningType[]>

export interface GetValidatorWarningsData {
	getValidatorWarnings: {
		candidate: string
		warnings: ValidatorWarningType[]
	}[]
}

export type PoolWarningType =
	| 'DESTROYING'
	| 'NO_CHANGE_RATE'
	| 'HIGH_COMMISSION'

export interface PoolWarningsData {
	poolWarnings: {
		warnings: ApiPoolWarning[]
	}
}

export interface ApiPoolWarning {
	poolId: number
	address: string
	warningTypes: PoolWarningType[]
}

export interface PoolWarningsResult {
	warnings: ApiPoolWarning[]
}
