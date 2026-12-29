// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://zsnahid.github.io',
	integrations: [mdx(), sitemap()],
	markdown: { shikiConfig: { theme: 'github-light' } },
	// Fonts are downloaded at build time and served from this site.
	fonts: [
		{
			provider: fontProviders.google(),
			name: 'Oranienbaum',
			cssVariable: '--font-headline',
			weights: [400],
			styles: ['normal'],
			fallbacks: ['serif'],
		},
		{
			provider: fontProviders.google(),
			name: 'Geist',
			cssVariable: '--font-text',
			weights: ['400 600'],
			styles: ['normal', 'italic'],
			fallbacks: ['sans-serif'],
		},
		{
			provider: fontProviders.google(),
			name: 'JetBrains Mono',
			cssVariable: '--font-code',
			weights: ['400 700'],
			styles: ['normal', 'italic'],
			fallbacks: ['monospace'],
		},
	],
});
