export const getPosts = async (searchPhrase, page, limit) =>
	fetch(
		`http://localhost:3000/posts?title=${searchPhrase}&_page=${page}&_per_page=${limit}`,
	).then((postsData) => postsData.json())
