// Interface icons are Microsoft's Codicons (CC BY 4.0, credited on the terms page).
// Browse them at https://microsoft.github.io/vscode-codicons/dist/codicon.html
import book from '@vscode/codicons/src/icons/book.svg?raw';
import close from '@vscode/codicons/src/icons/close.svg?raw';
import edit from '@vscode/codicons/src/icons/edit.svg?raw';
import link from '@vscode/codicons/src/icons/link.svg?raw';
import mail from '@vscode/codicons/src/icons/mail.svg?raw';
import mortarBoard from '@vscode/codicons/src/icons/mortar-board.svg?raw';
import packageIcon from '@vscode/codicons/src/icons/package.svg?raw';
import rss from '@vscode/codicons/src/icons/rss.svg?raw';
import search from '@vscode/codicons/src/icons/search.svg?raw';
// Brand logos are Simple Icons (CC0). Browse them at https://simpleicons.org
import facebook from 'simple-icons/icons/facebook.svg?raw';
import github from 'simple-icons/icons/github.svg?raw';
import x from 'simple-icons/icons/x.svg?raw';
// Simple Icons no longer includes LinkedIn. This is the file from its 13.21.0 release.
import linkedin from '../assets/icons/linkedin.svg?raw';

/** To add an icon, import its SVG above and list it here. */
export const icons = {
	book,
	close,
	edit,
	link,
	mail,
	'mortar-board': mortarBoard,
	package: packageIcon,
	rss,
	search,
	facebook,
	github,
	linkedin,
	x,
};

export type IconName = keyof typeof icons;
