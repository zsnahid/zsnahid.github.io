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
			name: 'Instrument Serif',
			cssVariable: '--font-serif',
			weights: [400],
			styles: ['normal'],
			fallbacks: ['serif'],
		},
		{
			provider: fontProviders.google(),
			name: 'Geist',
			cssVariable: '--font-sans',
			weights: ['400 600'],
			styles: ['normal'],
			fallbacks: ['sans-serif'],
		},
		{
			// Inter at its largest optical size is Inter Display.
			provider: fontProviders.google(),
			name: 'Inter',
			cssVariable: '--font-display',
			weights: ['400 600'],
			styles: ['normal'],
			fallbacks: ['sans-serif'],
			options: { experimental: { variableAxis: { opsz: [['14', '32']] } } },
		},
	],
});
