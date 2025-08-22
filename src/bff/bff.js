import { findUsers } from './find-users'
import { getSession } from './session'
import { addUser } from './add-user'

export const server = {
	async authorization(authLogin, authPassword) {
		const users = await findUsers()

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

		return {
			error: null,
			response: getSession(user.role_id),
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
			response: getSession(user.role_id),
		}
	},
}
