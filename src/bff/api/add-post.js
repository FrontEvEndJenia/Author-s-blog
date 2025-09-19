export const addPost = async ({ image_url, title, content }) =>
	fetch('http://localhost:3000/posts', {
		method: 'POST',
		headers: {
			ContentType: 'application/json;charset=utf-8',
		},
		body: JSON.stringify({
			image_url,
			published_at: new Date().toLocaleDateString(),
			title,
			content,
		}),
	}).then((post) => post.json())
