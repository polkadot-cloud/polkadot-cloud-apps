// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import type { Plugin } from 'vite'

interface AppMetadata {
	appName: string
	host: string
	imagePath: `/${string}`
	headline: string
	description: string
}

export const appMetadataPlugin = ({
	appName,
	host,
	imagePath,
	headline,
	description,
}: AppMetadata): Plugin => ({
	name: 'polkadot-cloud-app-metadata',
	transformIndexHtml() {
		const title = `Polkadot Cloud ${appName}`
		const url = `https://${host}`
		const image = `${url}${imagePath}`
		const alt = `${headline}. ${description} ${host}`
		const openGraph = {
			'og:type': 'website',
			'og:url': url,
			'og:title': title,
			'og:description': description,
			'og:image': image,
			'og:image:type': 'image/png',
			'og:image:width': '1200',
			'og:image:height': '630',
			'og:image:alt': alt,
		}
		const twitter = {
			'twitter:card': 'summary_large_image',
			'twitter:url': url,
			'twitter:title': title,
			'twitter:description': description,
			'twitter:image': image,
			'twitter:image:alt': alt,
		}

		// Vite escapes attributes but inserts title children as raw HTML.
		return [
			{
				tag: 'title',
				children: title.replaceAll('&', '&amp;').replaceAll('<', '&lt;'),
			},
			{ tag: 'meta', attrs: { name: 'title', content: title } },
			{ tag: 'meta', attrs: { name: 'description', content: description } },
			...Object.entries(openGraph).map(([property, content]) => ({
				tag: 'meta',
				attrs: { property, content },
			})),
			...Object.entries(twitter).map(([name, content]) => ({
				tag: 'meta',
				attrs: { name, content },
			})),
		]
	},
})
