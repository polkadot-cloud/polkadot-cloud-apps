// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import { ConnectProvider } from '@polkadot-cloud/connect'
import { LedgerAdaptor } from '@polkadot-cloud/connect-ledger'
import { SwapDappName } from 'consts'
import { DataGateProvider } from 'data-gate'
import { Tooltip } from 'radix-ui'
import { HashRouter } from 'react-router-dom'
import { OverlayProvider } from 'ui-overlay'
import { ThemedRouter } from './Themes'

const network = 'polkadot'
const ss58 = 0

export const Providers = () => (
	<ConnectProvider
		network={network}
		dappName={SwapDappName}
		ss58={ss58}
		adaptors={[LedgerAdaptor]}
	>
		<HashRouter basename="/">
			<OverlayProvider>
				<Tooltip.Provider>
					<DataGateProvider>
						<ThemedRouter />
					</DataGateProvider>
				</Tooltip.Provider>
			</OverlayProvider>
		</HashRouter>
	</ConnectProvider>
)
