import type { ImageMetadata } from 'astro';
import type { IconName } from './lib/icons';

// PLACEHOLDERS: everything in this file is meant to be replaced with your own details.

/** Also drawn as the wordmark. */
export const SITE_TITLE = 'Untitled';
export const SITE_TAGLINE = 'Personal Blog';
export const SITE_DESCRIPTION = 'A one-line description of this blog goes here.';

export const AUTHOR: { name: string; photo?: ImageMetadata } = {
	name: 'Your Name',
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
 * GitHub Pages can't process forms. Set this to the URL given by a newsletter
 * service. While empty, the form tells visitors nothing was sent.
 */
export const NEWSLETTER_FORM_ACTION = '';

/** Set to true to show the newsletter form in the footer. */
export const SHOW_NEWSLETTER_FORM: boolean = false;
