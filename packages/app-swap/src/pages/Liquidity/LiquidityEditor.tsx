// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import { minBigInt } from '@polkadot-cloud/utils'
import { DefaultSwapSlippageBps, swapDecimals } from 'consts/swap'
import {
	liquidityContribution,
	liquidityPosition,
	liquidityWithdrawal,
} from 'dedot-api/assetHub/math'
import { useStablecoinBalances } from 'hooks'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type {
	AssetHubExchange,
	AssetHubPool,
	ImportedAccount,
	SwapToken,
} from 'types'
import { BalanceInputMulti } from 'ui-app/BalanceInput'
import { PageTabs } from 'ui-app/PageTabs'
import { SendForm } from 'ui-core/input'
import { ceilDiv, maxSendableBalance, slippageLimit } from 'utils'
import {
	FeeField,
	messageOf,
	SlippageField,
	TransactionAction,
} from '../../library/AssetHub'
import {
	percentage,
	swapFeeReserve,
	tokenAmount,
	tokenOptions,
} from '../../library/Swap'
import formClasses from '../Send/Send.module.scss'
import { toPlanck } from '../Send/utils'
import classes from './index.module.scss'

export const LiquidityEditor = ({
	pool,
	exchange,
	account,
	canSign,
	fresh,
}: {
	pool: AssetHubPool
	exchange: AssetHubExchange
	account: ImportedAccount | null
	canSign: boolean
	fresh: boolean
}) => {
	const { t } = useTranslation('swap')
	const balances = useStablecoinBalances(account?.address)
	const [mode, setMode] = useState<'add' | 'remove'>('add')
	const [deposit, setDeposit] = useState<{
		dot: string
		asset: string
		max?: SwapToken
	}>()
	const [withdrawal, setWithdrawal] = useState({
		percent: 100,
		complete: false,
	})
	const [slippage, setSlippage] = useState(DefaultSwapSlippageBps)
	const [feeAsset, setFeeAsset] = useState<SwapToken>('DOT')
	useEffect(() => {
		void balances.refresh()
	}, [balances.refresh])
	const dotAmount = toPlanck(deposit?.dot ?? '', swapDecimals('DOT'))
	const assetAmount = toPlanck(deposit?.asset ?? '', swapDecimals(pool.asset))
	// Keep both desired amounts fixed until the user edits their deposit.
	const depositAmounts = (token: SwapToken, value: string) => {
		const input = toPlanck(value, swapDecimals(token))
		return token === 'DOT'
			? {
					dot: value,
					asset: input
						? tokenAmount(
								ceilDiv(input * pool.reserveAsset, pool.reserveDot),
								pool.asset,
							)
						: '',
				}
			: {
					asset: value,
					dot: input
						? tokenAmount(
								ceilDiv(input * pool.reserveDot, pool.reserveAsset),
								'DOT',
							)
						: '',
				}
	}
	const removePercent = withdrawal.percent
	const burn = (pool.lpBalance * BigInt(removePercent)) / 100n
	const position = mode === 'remove' ? liquidityPosition(pool) : undefined
	const complete = mode === 'remove' && withdrawal.complete
	let amounts: { dot: bigint; asset: bigint; lp?: bigint } | undefined
	let tx
	let error: string | undefined
	try {
		if (mode === 'add' && dotAmount > 0n && assetAmount > 0n)
			amounts = liquidityContribution(pool, dotAmount, assetAmount)
		if (mode === 'remove' && burn > 0n)
			amounts = liquidityWithdrawal(pool, burn)
		if (amounts && account && fresh && !complete)
			tx =
				mode === 'add'
					? exchange.addLiquidity(
							pool,
							dotAmount,
							assetAmount,
							account.address,
							slippage,
						)
					: exchange.removeLiquidity(pool, burn, account.address, slippage)
	} catch (caught) {
		error = messageOf(caught)
	}
	const maximumDeposit = (token: SwapToken, reservedFee = 0n) => {
		const feeBalance = balances.getBalance('statemint', feeAsset)
		const spendable = (symbol: SwapToken) =>
			maxSendableBalance(
				balances.getBalance('statemint', symbol),
				feeBalance,
				reservedFee,
			)
		const dot = spendable('DOT')
		const asset = spendable(pool.asset)
		return token === 'DOT'
			? minBigInt(dot, (asset * pool.reserveDot) / pool.reserveAsset)
			: minBigInt(asset, (dot * pool.reserveAsset) / pool.reserveDot)
	}
	const chooseMode = (value: 'add' | 'remove') => {
		setMode(value)
		setWithdrawal((previous) => ({ ...previous, complete: false }))
	}
	const chooseRemovePercent = (value: number) => {
		setWithdrawal({ percent: value, complete: false })
	}
	return (
		<SendForm.Container
			className={formClasses.form}
			style={{ maxWidth: 'none' }}
		>
			<PageTabs
				tabs={[
					{
						title: t('addLiquidity'),
						active: mode === 'add',
						onClick: () => chooseMode('add'),
					},
					{
						title: t('removeLiquidity'),
						active: mode === 'remove',
						onClick: () => chooseMode('remove'),
					},
				]}
			/>
			<SendForm.Card style={{ marginTop: '1.4rem' }}>
				{mode === 'add' ? (
					(['DOT', pool.asset] as const).map((token) => {
						const option = tokenOptions.find((item) => item.value === token)!
						const maximum = tokenAmount(maximumDeposit(token), token)
						return (
							<BalanceInputMulti
								key={token}
								label={t(token === 'DOT' ? 'depositDot' : 'depositAsset')}
								value={(token === 'DOT' ? deposit?.dot : deposit?.asset) ?? ''}
								onChange={(value) => setDeposit(depositAmounts(token, value))}
								maxAvailable={maximum}
								onMax={() =>
									setDeposit({ ...depositAmounts(token, maximum), max: token })
								}
								maxDecimals={swapDecimals(token)}
								syncing={balances.loading}
								options={[option]}
								selected={option}
								onSelect={() => undefined}
							/>
						)
					})
				) : (
					<>
						<div className={classes.withdrawAmount}>
							{position && (
								<SendForm.Note
									label={t('currentPosition')}
									className={classes.withdrawPosition}
								>
									{tokenAmount(position.dot, 'DOT')} DOT +{' '}
									{tokenAmount(position.asset, pool.asset)} {pool.asset}
								</SendForm.Note>
							)}
							<label className={classes.withdrawSlider}>
								<span className={classes.withdrawSliderHeading}>
									{t('withdrawPercentage')}
									<span className={classes.withdrawPercent} aria-hidden="true">
										{removePercent}%
									</span>
								</span>
								<input
									type="range"
									aria-valuetext={`${removePercent}%`}
									min={1}
									max={100}
									value={removePercent}
									onChange={(event) =>
										chooseRemovePercent(Number(event.target.value))
									}
								/>
							</label>
							<PageTabs
								inline
								tabClassName={classes.withdrawPreset}
								tabs={[25, 50, 75, 100].map((value) => ({
									title: `${value}%`,
									active: removePercent === value,
									onClick: () => chooseRemovePercent(value),
								}))}
							/>
						</div>
						{pool.lpBalance === 0n && (
							<p className={classes.notice}>{t('noPositionInPool')}</p>
						)}
					</>
				)}
				{amounts && (
					<SendForm.Notes>
						<SendForm.Note
							label={t(
								mode === 'add' ? 'estimatedDeposit' : 'estimatedWithdrawal',
							)}
						>
							{tokenAmount(amounts.dot, 'DOT')} DOT +{' '}
							{tokenAmount(amounts.asset, pool.asset)} {pool.asset}
						</SendForm.Note>
						<SendForm.Note label={t('minimumAmounts')}>
							{tokenAmount(slippageLimit(amounts.dot, slippage), 'DOT')} DOT +{' '}
							{tokenAmount(slippageLimit(amounts.asset, slippage), pool.asset)}{' '}
							{pool.asset}
						</SendForm.Note>
						{mode === 'remove' && (
							<SendForm.Note label={t('withdrawalFee')}>
								{percentage(pool.withdrawalFee)}
							</SendForm.Note>
						)}
					</SendForm.Notes>
				)}
				{error && (
					<p className={classes.notice} role="alert">
						{error}
					</p>
				)}
				<SlippageField value={slippage} onChange={setSlippage} />
				<FeeField value={feeAsset} onChange={setFeeAsset} />
				<TransactionAction
					tx={tx}
					account={account}
					feeAsset={feeAsset}
					spends={
						mode === 'add' ? { DOT: dotAmount, [pool.asset]: assetAmount } : {}
					}
					valid={canSign && !!amounts && !error && fresh && !complete}
					label={t(mode === 'add' ? 'addLiquidity' : 'removeLiquidity')}
					onEstimatedFee={
						mode === 'add' && deposit?.max
							? (fee) => {
									const token = deposit.max!
									const max = maximumDeposit(token, swapFeeReserve(fee))
									if (max < (token === 'DOT' ? dotAmount : assetAmount)) {
										setDeposit((current) =>
											current === deposit
												? {
														...depositAmounts(token, tokenAmount(max, token)),
														max: token,
													}
												: current,
										)
									}
								}
							: undefined
					}
					onComplete={() => {
						if (mode === 'add') {
							setDeposit((current) =>
								current === deposit ? undefined : current,
							)
						} else {
							setWithdrawal((current) =>
								current === withdrawal
									? { ...current, complete: true }
									: current,
							)
						}
					}}
				/>
			</SendForm.Card>
		</SendForm.Container>
	)
}
