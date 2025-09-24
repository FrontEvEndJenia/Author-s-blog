export const getPost = async (postId) => {
	const post = await fetch(`http://localhost:3000/posts/${postId}`)
		.then((response) => {
			if (response.ok) {
				return response
			}
			const error =
				response.status === 404
					? `Статья с индексом ${postId} не найдена`
					: `Ошибка загрузки страницы`

			return Promise.reject(error)
		})
		.then((data) => data.json())
	return post
}
