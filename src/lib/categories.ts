import type { IconName } from './icons';

/** Keys are the values allowed for `category` in post frontmatter, and the URL slugs. */
export const CATEGORIES = {
	notes: {
		name: 'Notes',
		icon: 'edit',
		description: 'Short thoughts and things worth remembering.',
	},
	tutorials: {
		name: 'Tutorials',
		icon: 'mortar-board',
		description: 'Step-by-step guides to things I figured out.',
	},
	projects: {
		name: 'Projects',
		icon: 'package',
		description: 'What I am building, and how it is going.',
	},
	reading: {
		name: 'Reading',
		icon: 'book',
		description: 'Books and articles that stuck with me.',
	},
} satisfies Record<string, { name: string; icon: IconName; description: string }>;

export type CategorySlug = keyof typeof CATEGORIES;
export const CATEGORY_SLUGS = Object.keys(CATEGORIES) as [CategorySlug, ...CategorySlug[]];
