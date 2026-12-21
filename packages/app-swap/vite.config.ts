// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import checker from 'vite-plugin-checker'
import svgr from 'vite-plugin-svgr'
import {
	appMetadataPlugin,
	cloudRpcPlugin,
	sharedFaviconPlugins,
	umamiPlugin,
} from 'vite-shared'

export default defineConfig({
	plugins: [
		cloudRpcPlugin(),
		...sharedFaviconPlugins(),
		appMetadataPlugin({
			appName: 'Swap',
			host: 'swap.polkadot.cloud',
			imagePath: '/img/og-image.png',
			headline: 'DeFi, Made Simple',
			description:
				'Swap, send or bridge DOT and stablecoins. Manage liquidity on Polkadot Asset Hub.',
		}),
		umamiPlugin({ websiteId: 'bf21bf6c-e0f0-4ab3-8456-ba9be2482e13' }),
		react(),
		svgr(),
		checker({
			typescript: true,
		}),
	],
	resolve: {
		tsconfigPaths: true,
	},
	build: {
		outDir: 'build',
		rolldownOptions: {
			output: {
				// Keep CSS-in-JS module evaluation deterministic across split chunks.
				strictExecutionOrder: true,
			},
		},
	},
	server: {
		fs: {
			strict: false,
		},
	},
	optimizeDeps: {
		include: ['react/jsx-runtime'],
	},
	worker: {
		format: 'es',
	},
})
