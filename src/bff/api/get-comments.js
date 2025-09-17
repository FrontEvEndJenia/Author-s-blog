export const getComments = async (post_id) => {
	const comments = fetch(`http://localhost:3000/comments?post_id=${post_id}`).then(
		(data) => data.json(),
	)
	return comments
}
