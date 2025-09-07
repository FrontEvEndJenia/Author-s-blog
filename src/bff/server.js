import { findUsers } from './find-users'
import { addUser } from './add-user'
import { sessions } from './sessions'

export const server = {
	async logout(session) {
		sessions.remove(session)
	},
	async authorization(authLogin, authPassword) {
		const users = await findUsers()

		const user = users.find((user) => user.login === authLogin)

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

		return {
			error: null,
			response: {
				id: user.id,
				login: user.login,
				roleId: user.role_id,
				session: sessions.create(user),
			},
		}
	},

	async register(regLogin, regPassword) {
		const users = await findUsers()

		const user = users.find((user) => user.login === regLogin) // simply user?

		if (user) {
			return {
				error: 'Такой пользователь уже существует',
				response: null,
			}
		}
		await addUser(regLogin, regPassword)

		return {
			error: null,
			response: {
				id: user.id,
				login: user.login,
				roleId: user.role_id,
				session: sessions.create(user),
			},
		}
	},
}
