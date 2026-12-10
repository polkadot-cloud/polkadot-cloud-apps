// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import { faChevronDown } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { SubmittableExtrinsic } from 'dedot'
import { useApi } from 'hooks'
import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { AssetHubMarket, ImportedAccount, SwapToken } from 'types'
import { ButtonSecondary } from 'ui-buttons'
import { SendForm } from 'ui-core/input'
import { ExchangeNotice } from '../ExchangeNotice'
import { ExchangeAction, tokenAmount } from '../Swap'
import classes from './index.module.scss'

export const messageOf = (error: unknown) =>
	error instanceof Error ? error.message : 'Unable to read Asset Hub state'

export const useAssetHubMarket = (address?: string) => {
	const { serviceApi } = useApi()
	const exchange = serviceApi.assetHub
	const [state, setState] = useState<{
		exchange: typeof exchange
		address?: string
		data?: AssetHubMarket
		error?: string
	}>({ exchange: undefined })
	useEffect(() => {
		if (!exchange) return
		let cancelled = false
		const onError = (error: unknown) => {
			if (!cancelled)
				setState((previous) => ({
					exchange,
					address,
					data:
						previous.exchange === exchange && previous.address === address
							? previous.data
							: undefined,
					error: messageOf(error),
				}))
		}
		let unsubscribe: (() => void) | undefined
		try {
			unsubscribe = exchange.subscribeMarket(
				address,
				(data) => {
					if (!cancelled) setState({ exchange, address, data })
				},
				onError,
			)
		} catch (error) {
			onError(error)
		}
		return () => {
			cancelled = true
			unsubscribe?.()
		}
	}, [exchange, address])
	const current =
		state.exchange === exchange && state.address === address ? state : undefined
	return { exchange, market: current?.data, error: current?.error }
}

export const SlippageField = ({
	value,
	onChange,
}: {
	value: number
	onChange: (value: number) => void
}) => {
	const { t } = useTranslation('swap')
	return (
		<label className={classes.setting}>
			{t('slippage')}
			<span className={classes.settingSelect}>
				<select
					value={value}
					onChange={(event) => onChange(Number(event.target.value))}
				>
					{[10, 50, 100, 300, 500].map((bps) => (
						<option key={bps} value={bps}>
							{bps / 100}%
						</option>
					))}
				</select>
				<FontAwesomeIcon icon={faChevronDown} aria-hidden="true" />
			</span>
		</label>
	)
}

type LiquidityActionProps = {
	tx?: SubmittableExtrinsic
	account: ImportedAccount | null
	feeAsset: SwapToken
	spends: Partial<Record<SwapToken, bigint>>
	valid: boolean
	label: string
	onComplete: () => void
	onEstimatedFee?: (fee: bigint) => void
}

export const LiquidityAction = (props: LiquidityActionProps) => (
	<LiquiditySubmission
		key={`${props.account?.address}:${props.account?.source}:${props.feeAsset}:${props.tx?.toHex()}`}
		{...props}
	/>
)

const LiquiditySubmission = ({
	tx,
	account,
	feeAsset,
	spends,
	valid,
	label,
	onComplete,
	onEstimatedFee,
}: LiquidityActionProps) => {
	const { t } = useTranslation('swap')
	const { serviceApi } = useApi()
	const [estimate, setEstimate] = useState<bigint | 'unavailable'>()
	const fee = typeof estimate === 'bigint' ? estimate : undefined
	const [retry, setRetry] = useState(0)
	const payload = useMemo(
		() => serviceApi.stablecoins.fee.paymentOptions('statemint', feeAsset),
		[serviceApi, feeAsset],
	)
	const txHex = tx?.toHex()
	useEffect(() => {
		if (!tx || !account) return
		setEstimate(undefined)
		let stale = false
		void serviceApi.stablecoins.fee
			.estimate({
				chain: 'statemint',
				symbol: feeAsset,
				tx,
				from: account.address,
				payloadOptions: payload,
			})
			.then((value) => {
				if (!stale) setEstimate(value)
			})
			.catch(() => {
				if (!stale) setEstimate('unavailable')
			})
		return () => {
			stale = true
		}
	}, [txHex, account?.address, payload, feeAsset, serviceApi, retry])
	useEffect(() => {
		if (fee !== undefined) onEstimatedFee?.(fee)
	}, [fee, onEstimatedFee])
	let feeLabel = '—'
	if (estimate === undefined && tx && account) feeLabel = t('estimatingFee')
	if (fee !== undefined) feeLabel = `${tokenAmount(fee, feeAsset)} ${feeAsset}`

	return (
		<>
			<SendForm.Notes>
				<SendForm.Note label={t('networkFee')}>{feeLabel}</SendForm.Note>
				{estimate === 'unavailable' && (
					<ExchangeNotice
						status="danger"
						action={
							<ButtonSecondary
								text={t('retry')}
								onClick={() => setRetry((value) => value + 1)}
							/>
						}
					>
						{t('feeUnavailable')}
					</ExchangeNotice>
				)}
			</SendForm.Notes>
			<ExchangeAction
				tx={tx}
				account={account}
				feeAsset={feeAsset}
				estimatedFee={fee}
				spends={spends}
				valid={valid}
				label={label}
				onComplete={onComplete}
			/>
		</>
	)
}
