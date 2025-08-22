export const server = {
	async authorization(authLogin, authPassword) {
		const users = await fetch('http://localhost:3000/users').then((data) =>
			data.json(),
		)

		const user = users.find((user) => user.login === authLogin) // simply user?

		if (!user) {
			return {
				error: 'Такого пользователя не существует',
				response: null,
			}
		}

		if (user.password !== authPassword) {
			return {
				error: 'Неверный пароль',
				response: null,
			}
		}

		const session = {
			logout() {
				Object.keys(session).forEach((key) => delete session[key])
			},
			deleteComment() {
				console.log('remove comment')
			},
		}

		return {
			error: null,
			response: session,
		}
	},
}
