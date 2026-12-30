import type { IconName } from './icons';

/** Keys are the values allowed for `category` in post frontmatter, and the URL slugs.
 * `figure` names the file in src/figures/ that the category page draws. */
export const CATEGORIES = {
	notes: {
		name: 'Notes',
		icon: 'edit',
		figure: 'notepad',
		description: 'Short thoughts and things worth remembering.',
	},
	tutorials: {
		name: 'Tutorials',
		icon: 'mortar-board',
		figure: 'stairs',
		description: 'Step-by-step guides to things I figured out.',
	},
	projects: {
		name: 'Projects',
		icon: 'package',
		figure: 'blocks',
		description: 'What I am building, and how it is going.',
	},
	reading: {
		name: 'Reading',
		icon: 'book',
		figure: 'bookshelf',
		description: 'Books and articles that stuck with me.',
	},
} satisfies Record<string, { name: string; icon: IconName; figure: string; description: string }>;

export type CategorySlug = keyof typeof CATEGORIES;
export const CATEGORY_SLUGS = Object.keys(CATEGORIES) as [CategorySlug, ...CategorySlug[]];
