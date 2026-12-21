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
			appName: 'Nomination Manager',
			host: 'nominate.polkadot.cloud',
			imagePath: '/img/og-image.png',
			headline: 'Fine-Tune Your Nominations',
			description:
				'Generate and edit a validator list for your account or pool.',
		}),
		umamiPlugin({ websiteId: '27876fa8-4ec5-4353-8a78-65c791f18070' }),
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
