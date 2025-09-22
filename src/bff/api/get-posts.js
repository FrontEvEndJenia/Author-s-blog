export const getPosts = async (page, limit) =>
	fetch(`http://localhost:3000/posts?_page=${page}&_per_page=${limit}`).then(
		(postsData) => postsData.json(),
	)
