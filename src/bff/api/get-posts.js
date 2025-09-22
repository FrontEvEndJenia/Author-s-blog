export const getPosts = async () => {
	const posts = fetch(`http://localhost:3000/posts`).then((postsData) =>
		postsData.json(),
	)
	return posts
}
