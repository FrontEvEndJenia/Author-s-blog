const ALL_COMMENTS = 'http://localhost:3000/comments'
const POST_COMMENTS = 'http://localhost:3000/comments?post_id='

export const getComments = async (post_id) => {
	const url = post_id === undefined ? ALL_COMMENTS : POST_COMMENTS + post_id
	const comments = fetch(url).then((data) => data.json())
	return comments
}
