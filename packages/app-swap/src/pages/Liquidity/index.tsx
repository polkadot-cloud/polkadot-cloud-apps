// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import { faHome } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useActiveAccount, useImportedAccounts } from '@polkadot-cloud/connect'
import { SwapPoolTokens } from 'consts/swap'
import { useQuoteExpired } from 'hooks/useQuoteExpired'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, Navigate, useLocation, useParams } from 'react-router-dom'
import { Page } from 'ui-core/base'
import { SendForm } from 'ui-core/input'
import { useAssetHubMarket } from '../../library/AssetHub'
import { ExchangeNotice } from '../../library/ExchangeNotice'
import classes from './index.module.scss'
import { LiquidityEditor } from './LiquidityEditor'
import { PoolList } from './PoolList'
import { ReserveHistory } from './ReserveHistory'

export const Liquidity = () => {
	const { t } = useTranslation(['swap', 'app'])
	const { activeAccount } = useActiveAccount()
	const { getAccount, accountHasSigner } = useImportedAccounts()
	const account = getAccount(activeAccount)
	const { market, exchange, error } = useAssetHubMarket(account?.address)
	const expired = useQuoteExpired(market?.fetchedAt)
	const { asset } = useParams<{ asset: string }>()
	const { search } = useLocation()
	const [positionsOnly, setPositionsOnly] = useState(
		() => new URLSearchParams(search).get('tab') === 'positions',
	)
	const selected = SwapPoolTokens.find((token) => token === asset)
	const home = `/liquidity${search}`
	const loading = !market && !error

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
			<>
				<PoolList
					pools={market?.pools}
					loading={loading}
					hasAccount={!!account}
					positionsOnly={positionsOnly}
					onPositionsOnlyChange={setPositionsOnly}
				/>
				<ReserveHistory />
			</>
		)
	} else if (loading) {
		content = (
			<p className={classes.notice} role="status">
				{t('loadingPools')}
			</p>
		)
	} else if (market) {
		const pool = market.pools.find((item) => item.asset === selected)
		content =
			pool && exchange ? (
				<LiquidityEditor
					key={`${pool.asset}:${account?.address}:${account?.source}`}
					pool={pool}
					exchange={exchange}
					account={account}
					canSign={accountHasSigner(activeAccount)}
					fresh={!error && !expired}
				/>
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
				<div className={classes.view} key={selected ?? 'list'}>
					<SendForm.Header
						title={title}
						subtitle={
							selected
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
