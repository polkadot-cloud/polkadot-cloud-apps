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

// https://vitejs.dev/config/
// - `BASE_URL`env variable is used in the codebase to refer to the supplied base.
export default defineConfig({
	plugins: [
		cloudRpcPlugin(),
		...sharedFaviconPlugins(),
		appMetadataPlugin({
			appName: 'Staking Dashboard',
			host: 'staking.polkadot.cloud',
			imagePath: '/img/og-image.png',
			headline: 'Stake DOT Your Way',
			description:
				'Join a pool or nominate validators. Track your rewards over time.',
		}),
		umamiPlugin({ websiteId: '478d3950-0571-4007-bc2a-9ea74846a758' }),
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
