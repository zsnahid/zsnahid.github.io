import { defineConfig } from '@playwright/test';

const port = 4322;

// Tests run against the production build, because some bugs only appear once the CSS is
// minified. Run `npm run build` first. Uses the installed Google Chrome, so no browser download.
export default defineConfig({
	testDir: 'tests',
	fullyParallel: true,
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 1 : 0,
	reporter: process.env.CI ? 'github' : 'list',
	timeout: 20_000,
	use: {
		baseURL: `http://localhost:${port}`,
		channel: 'chrome',
		viewport: { width: 1440, height: 900 },
	},
	webServer: {
		// --ignore-lock keeps the server in the foreground so Playwright can stop it.
		command: `npx astro preview --port ${port} --ignore-lock`,
		url: `http://localhost:${port}`,
	},
});
