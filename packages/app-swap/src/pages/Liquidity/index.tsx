// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import { faHome } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useActiveAccount, useImportedAccounts } from '@polkadot-cloud/connect'
import { SwapPoolTokens } from 'consts/swap'
import { liquidityPosition } from 'dedot-api/assetHub/math'
import { useQuoteExpired } from 'hooks/useQuoteExpired'
import { useLayoutEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, Navigate, useLocation, useParams } from 'react-router-dom'
import type { SwapPoolToken } from 'types'
import { Page } from 'ui-core/base'
import { SendForm } from 'ui-core/input'
import { useAssetHubMarket } from '../../library/AssetHub'
import { ExchangeNotice } from '../../library/ExchangeNotice'
import { percentage, tokenAmount } from '../../library/Swap'
import classes from './index.module.scss'
import { LiquidityEditor } from './LiquidityEditor'
import { PoolList } from './PoolList'

export const Liquidity = () => {
	const { t } = useTranslation(['swap', 'app'])
	const { activeAccount } = useActiveAccount()
	const { getAccount, accountHasSigner } = useImportedAccounts()
	const account = getAccount(activeAccount)
	const canSign = !!account && accountHasSigner(activeAccount)
	const { market, exchange, error } = useAssetHubMarket(account?.address)
	const expired = useQuoteExpired(market?.fetchedAt)
	const { asset } = useParams<{ asset: string }>()
	const { search } = useLocation()
	const selected = SwapPoolTokens.find((token) => token === asset)
	const home = `/liquidity${search}`
	const loading = !market && !error
	const viewRef = useRef<HTMLDivElement>(null)
	const headingRef = useRef<HTMLHeadingElement>(null)
	const previousPool = useRef<SwapPoolToken | undefined>(selected)

	useLayoutEffect(() => {
		const previous = previousPool.current
		previousPool.current = selected
		if (previous === selected) return

		// Search changes and market refreshes must not move focus.
		const trigger =
			!selected && previous
				? viewRef.current?.querySelector<HTMLElement>(
						`[data-pool-action="${previous}"] a, [data-pool-action="${previous}"] button`,
					)
				: null
		const target = trigger ?? headingRef.current
		target?.focus()
	}, [selected])

	if (asset && !selected) return <Navigate to={home} replace />

	const liquidityLabel = t('liquidity')
	const title = selected ? `DOT / ${selected}` : liquidityLabel
	const homeCrumb = (
		<>
			<FontAwesomeIcon icon={faHome} aria-hidden="true" />
			{t('overview', { ns: 'app' })}
		</>
	)

	let content
	if (!selected) {
		content = (
			<PoolList
				pools={market?.pools}
				loading={loading}
				account={account}
				canSign={canSign}
			/>
		)
	} else if (loading) {
		content = (
			<p className={classes.notice} role="status">
				{t('loadingPools')}
			</p>
		)
	} else if (market) {
		const pool = market.pools.find((item) => item.asset === selected)
		const position = pool && account ? liquidityPosition(pool) : undefined
		content =
			pool && account && canSign && exchange ? (
				<LiquidityEditor
					key={`${pool.asset}:${account?.address}:${account?.source}`}
					pool={pool}
					exchange={exchange}
					account={account}
					canSign={canSign}
					fresh={!error && !expired}
				/>
			) : pool ? (
				<SendForm.Card>
					<SendForm.Notes>
						<SendForm.Note label={t('reserves')}>
							{tokenAmount(pool.reserveDot, 'DOT')} DOT +{' '}
							{tokenAmount(pool.reserveAsset, pool.asset)} {pool.asset}
						</SendForm.Note>
						<SendForm.Note label={t('swapFee')}>
							{percentage(pool.fee)}
						</SendForm.Note>
						{position && (
							<SendForm.Note label={t('currentPosition')}>
								{tokenAmount(position.dot, 'DOT')} DOT +{' '}
								{tokenAmount(position.asset, pool.asset)} {pool.asset}
							</SendForm.Note>
						)}
					</SendForm.Notes>
				</SendForm.Card>
			) : (
				<p className={classes.notice}>{t('noPools')}</p>
			)
	}

	return (
		<Page.Row>
			<div className={classes.layout}>
				<nav className={classes.breadcrumb} aria-label={liquidityLabel}>
					<ol>
						<li aria-current={selected ? undefined : 'page'}>
							{selected ? (
								<Link className={classes.breadcrumbHome} to={home}>
									{homeCrumb}
								</Link>
							) : (
								<span className={classes.breadcrumbHome}>{homeCrumb}</span>
							)}
						</li>
						{selected && (
							<>
								<li aria-hidden="true">›</li>
								<li aria-current="page">{title}</li>
							</>
						)}
					</ol>
				</nav>
				<div className={classes.view} key={selected ?? 'list'} ref={viewRef}>
					<SendForm.Header
						title={title}
						headingRef={headingRef}
						subtitle={
							selected && canSign
								? t('manageLiquidity', { pair: title })
								: t('liquidityDescription')
						}
					/>
					{error && <ExchangeNotice status="danger">{error}</ExchangeNotice>}
					{content}
				</div>
			</div>
		</Page.Row>
	)
}
