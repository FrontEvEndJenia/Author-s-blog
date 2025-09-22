export const getCommentsCount = (comments = [], postId) => {
	const commentsPost = comments.filter(({ post_id }) => postId === post_id)

	return commentsPost.length
}
