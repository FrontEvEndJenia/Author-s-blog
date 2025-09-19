export const updatePost = ({ id, image_url, title, content }) =>
	fetch(`http://localhost:3000/posts/${id}`, {
		method: 'PATCH',
		headers: {
			ContentType: 'application/json;charset=utf-8',
		},
		body: JSON.stringify({
			image_url,
			title,
			content,
		}),
	}).then((response) => response.json())
