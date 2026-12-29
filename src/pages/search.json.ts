import { CATEGORIES } from '../lib/categories';
import { getPosts, postUrl } from '../lib/posts';

/** The index read by SearchDialog. */
export async function GET() {
	const posts = await getPosts();
	return Response.json(
		posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			category: CATEGORIES[post.data.category].name,
			url: postUrl(post),
		})),
	);
}
