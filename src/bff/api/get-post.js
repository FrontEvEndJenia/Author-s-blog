export const getPost = async (postId) => {
	const post = await fetch(`http://localhost:3000/posts/${postId}`).then((data) =>
		data.json(),
	)
	return post
}
