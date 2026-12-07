// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import { faChevronDown } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { SubmittableExtrinsic } from 'dedot'
import { useApi } from 'hooks'
import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { AssetHubMarket, ImportedAccount, SwapToken } from 'types'
import { Dropdown } from 'ui-app/Dropdown'
import { ButtonSecondary } from 'ui-buttons'
import { SendForm } from 'ui-core/input'
import { ExchangeNotice } from '../ExchangeNotice'
import { ExchangeAction, tokenAmount, tokenOptions } from '../Swap'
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
					...(previous.exchange === exchange && previous.address === address
						? previous
						: { exchange, address }),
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

type TransactionActionProps = {
	tx?: SubmittableExtrinsic
	account: ImportedAccount | null
	feeAsset: SwapToken
	spends: Partial<Record<SwapToken, bigint>>
	valid: boolean
	label: string
	onComplete: () => void
	onEstimatedFee?: (fee: bigint) => void
}

export const TransactionAction = (props: TransactionActionProps) => (
	<TransactionActionInner
		key={`${props.account?.address}:${props.account?.source}:${props.feeAsset}:${props.tx?.toHex()}`}
		{...props}
	/>
)

const TransactionActionInner = ({
	tx,
	account,
	feeAsset,
	spends,
	valid,
	label,
	onComplete,
	onEstimatedFee,
}: TransactionActionProps) => {
	const { t } = useTranslation('swap')
	const { serviceApi } = useApi()
	const [fee, setFee] = useState<bigint>()
	const [error, setError] = useState<string>()
	const [retry, setRetry] = useState(0)
	const payload = useMemo(
		() => serviceApi.stablecoins.fee.paymentOptions('statemint', feeAsset),
		[serviceApi, feeAsset],
	)
	const txHex = tx?.toHex()
	useEffect(() => {
		if (!tx || !account) return
		setFee(undefined)
		setError(undefined)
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
				if (!stale) setFee(value)
			})
			.catch(() => {
				if (!stale) setError(t('feeUnavailable'))
			})
		return () => {
			stale = true
		}
	}, [txHex, account?.address, payload, feeAsset, serviceApi, retry])
	useEffect(() => {
		if (fee !== undefined) onEstimatedFee?.(fee)
	}, [fee, onEstimatedFee])
	return (
		<>
			<SendForm.Notes>
				<SendForm.Note label={t('networkFee')}>
					{error
						? '—'
						: fee === undefined
							? tx && account
								? t('estimatingFee')
								: '—'
							: `${tokenAmount(fee, feeAsset)} ${feeAsset}`}
				</SendForm.Note>
				{error && (
					<ExchangeNotice
						status="danger"
						action={
							<ButtonSecondary
								text={t('retry')}
								onClick={() => setRetry((value) => value + 1)}
							/>
						}
					>
						{error}
					</ExchangeNotice>
				)}
			</SendForm.Notes>
			<ExchangeAction
				tx={tx}
				account={account}
				feeAsset={feeAsset}
				estimatedFee={fee}
				spends={spends}
				valid={valid && !error}
				label={label}
				onComplete={onComplete}
			/>
		</>
	)
}

export const FeeField = ({
	value,
	onChange,
}: {
	value: SwapToken
	onChange: (token: SwapToken) => void
}) => {
	const { t } = useTranslation('swap')
	return (
		<SendForm.Segment title={t('payFeesIn')}>
			<Dropdown
				options={tokenOptions}
				selected={tokenOptions.find((option) => option.value === value)!}
				onSelect={(option) => onChange(option.value)}
				variant="full"
			/>
		</SendForm.Segment>
	)
}
