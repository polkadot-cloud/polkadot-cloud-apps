// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import { JSDOM } from 'jsdom'
import { createServer } from 'vite'
import { expect, test } from 'vitest'
import { appMetadataPlugin } from '../../vite-shared/src/index'

test('page and social tags reference the configured static image and copy', async ({
	onTestFinished,
}) => {
	const description = 'Join a pool. Track your rewards.'
	const server = await createServer({
		configFile: false,
		server: { middlewareMode: true, ws: false, watch: null },
		plugins: [
			appMetadataPlugin({
				appName: 'Pools & Rewards',
				host: 'pools.example.org',
				imagePath: '/img/pools.png',
				headline: 'Stake Your DOT',
				description,
			}),
		],
	})
	onTestFinished(() => server.close())
	const html = await server.transformIndexHtml(
		'/',
		'<html><head></head><body></body></html>',
	)
	const { document } = new JSDOM(html).window
	const meta = (key: string) => {
		const tags = document.head.querySelectorAll(
			`meta[name="${key}"], meta[property="${key}"]`,
		)
		expect(tags).toHaveLength(1)
		const attribute = key.startsWith('og:') ? 'property' : 'name'
		expect(tags[0].getAttribute(attribute)).toBe(key)
		return tags[0].getAttribute('content')
	}

	expect(document.title).toBe('Polkadot Cloud Pools & Rewards')
	expect(meta('title')).toBe(document.title)
	expect(meta('description')).toBe(description)
	expect(meta('twitter:card')).toBe('summary_large_image')
	expect(meta('og:type')).toBe('website')
	expect(meta('og:image:type')).toBe('image/png')
	expect(meta('og:image:width')).toBe('1200')
	expect(meta('og:image:height')).toBe('630')
	for (const prefix of ['og', 'twitter']) {
		expect(meta(`${prefix}:title`)).toBe(document.title)
		expect(meta(`${prefix}:description`)).toBe(description)
		expect(meta(`${prefix}:url`)).toBe('https://pools.example.org')
		expect(meta(`${prefix}:image`)).toBe(
			'https://pools.example.org/img/pools.png',
		)
		expect(meta(`${prefix}:image:alt`)).toBe(
			`Stake Your DOT. ${description} pools.example.org`,
		)
	}
})
