export const addComment = async (postId, userLogin, content) =>
	fetch('http://localhost:3000/comments', {
		method: 'POST',
		headers: {
			ContentType: 'application/json;charset=utf-8',
		},
		body: JSON.stringify({
			author: userLogin,
			post_id: postId,
			published_at: new Date().toLocaleDateString(),
			content,
		}),
	})
