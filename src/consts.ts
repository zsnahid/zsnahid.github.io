import type { ImageMetadata } from 'astro';
import type { IconName } from './lib/icons';

// PLACEHOLDERS: everything in this file is meant to be replaced with your own details.

/** Also drawn as the wordmark. The dot on its first "i", if it has one, is blue. */
export const SITE_TITLE = 'Untitled';
export const SITE_TAGLINE = 'Personal Blog';
export const SITE_DESCRIPTION = 'A one-line description of this blog goes here.';

export const AUTHOR: { name: string; role: string; bio: string; photo?: ImageMetadata } = {
	name: 'Your Name',
	role: 'What you do',
	bio: 'Two or three short sentences about you and what you write about. They appear beside every story.',
	// Import an image from src/assets and set it here. Initials are shown until then.
	photo: undefined,
};

/** Replace each "#" with your profile URL, or delete the line. */
export const SOCIAL_LINKS: { label: string; icon: IconName; href: string }[] = [
	{ label: 'GitHub', icon: 'github', href: '#' },
	{ label: 'X', icon: 'x', href: '#' },
	{ label: 'LinkedIn', icon: 'linkedin', href: '#' },
	{ label: 'RSS feed', icon: 'rss', href: '/rss.xml' },
];

/**
 * GitHub Pages can't process forms. Set these to the URLs given by a form or
 * newsletter service. While empty, the forms tell visitors nothing was sent.
 */
export const NEWSLETTER_FORM_ACTION = '';
export const CONTACT_FORM_ACTION = '';
