// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import { useLiquidityReserves } from 'data-gate'
import { VisuallyHidden } from 'radix-ui'
import { lazy, memo, Suspense, useId } from 'react'
import { useTranslation } from 'react-i18next'
import { ButtonSecondary } from 'ui-buttons'
import { Loader } from 'ui-core/base'
import { ExchangeNotice } from '../../library/ExchangeNotice'
import styles from './ReserveHistory.module.scss'

const historyDays = 30
const ReserveCards = lazy(() => import('./ReserveCards'))

const ReservePlaceholder = () => {
	const { t } = useTranslation('swap')
	return (
		<div aria-busy="true">
			<VisuallyHidden.Root role="status">
				{t('loadingReserveHistory')}
			</VisuallyHidden.Root>
			<Loader className={styles.placeholder} />
		</div>
	)
}

export const ReserveHistory = memo(() => {
	const { t } = useTranslation('swap')
	const headingId = useId()
	const { data, error, isPending, refetch } = useLiquidityReserves(historyDays)

	return (
		<section className={styles.history} aria-labelledby={headingId}>
			<h2 id={headingId}>{t('reserveHistory')}</h2>
			{error && (
				<ExchangeNotice
					status="danger"
					action={
						<ButtonSecondary text={t('retry')} onClick={() => void refetch()} />
					}
				>
					{t('reserveHistoryUnavailable')}
				</ExchangeNotice>
			)}
			{isPending && <ReservePlaceholder />}
			{data && (
				<Suspense fallback={<ReservePlaceholder />}>
					<ReserveCards {...data} />
				</Suspense>
			)}
		</section>
	)
})
