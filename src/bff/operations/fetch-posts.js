import { getPosts } from '../api/get-posts'
import { getComments } from '../api/get-comments'
import { getCommentsCount } from '../api/utils/get-comments-count'

export const fetchPosts = async (page, limit, setLastPage, searchPhrase) => {
	const [posts, comments] = await Promise.all([
		getPosts(searchPhrase, page, limit),
		getComments(),
	])

	setLastPage(posts.last)
	return {
		error: null,
		response: posts.data.map((post) => ({
			...post,
			commentsCount: getCommentsCount(comments, post.id),
		})),
	}
}
