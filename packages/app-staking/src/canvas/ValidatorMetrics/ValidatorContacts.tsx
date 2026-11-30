// Copyright 2026 @polkadot-cloud/polkadot-cloud-apps authors & contributors
// SPDX-License-Identifier: GPL-3.0-only

import { faXTwitter } from '@fortawesome/free-brands-svg-icons'
import { faEnvelope, faGlobe } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useIdentityCache } from 'plugin-staking-api'
import { useTranslation } from 'react-i18next'
import type { NetworkId } from 'types'
import { Badge } from 'ui-core/base'
import { Subheading } from 'ui-core/canvas'
import classes from './index.module.scss'

const emailContact = (value: string | null) => {
	const email = value?.trim().replace(/^mailto:/i, '')
	if (!email || !/^[^\s@/?#]+@[^\s@/?#]+\.[^\s@/?#]+$/.test(email)) return null

	const address = encodeURIComponent(email).replace('%40', '@')
	return { href: `mailto:${address}`, label: email, icon: faEnvelope }
}

const xContact = (value: string | null) => {
	const profile = value
		?.trim()
		.replace(/^(?:https?:\/\/)?(?:www\.)?(?:x|twitter)\.com\//i, '')
	const handle = profile?.match(/^@?([a-z0-9_]+)\/?(?:[?#].*)?$/i)?.[1]
	return handle
		? { href: `https://x.com/${handle}`, label: `@${handle}`, icon: faXTwitter }
		: null
}

const websiteContact = (value: string | null) => {
	const website = value?.trim()
	if (!website) return null

	try {
		const url = new URL(
			website.includes('://') ? website : `https://${website}`,
		)
		if (
			!['https:', 'http:'].includes(url.protocol) ||
			!url.hostname.includes('.') ||
			url.username ||
			url.password
		) {
			return null
		}
		return { href: url.href, label: url.host, icon: faGlobe }
	} catch {
		return null
	}
}

export const ValidatorContacts = ({
	network,
	address,
}: {
	network: NetworkId
	address: string
}) => {
	const { t } = useTranslation('app')
	const { data, error } = useIdentityCache({ network, addresses: [address] })
	const identity = data.identityCache.find((entry) => entry.address === address)
	if (error || !identity) return null

	const contacts = [
		emailContact(identity.email) ?? emailContact(identity.superEmail),
		xContact(identity.twitter) ?? xContact(identity.superTwitter),
		websiteContact(identity.website) ?? websiteContact(identity.superWebsite),
	].filter((contact) => contact !== null)

	if (contacts.length === 0) return null

	return (
		<section>
			<Subheading>
				<h3>{t('contact')}</h3>
			</Subheading>
			<div className={classes.contacts}>
				{contacts.map(({ href, label, icon }) => (
					<a
						key={icon.iconName}
						href={href}
						target={href.startsWith('mailto:') ? undefined : '_blank'}
						rel="noopener noreferrer"
					>
						<Badge.Inner variant="secondary">
							<FontAwesomeIcon icon={icon} aria-hidden="true" />
							{label}
						</Badge.Inner>
					</a>
				))}
			</div>
		</section>
	)
}
