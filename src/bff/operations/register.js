import { sessions } from '../sessions'
import { getUser } from '../api/get-user'
import { addUser } from '../api/add-user'

export const register = async (regLogin, regPassword) => {
	const findedUser = await getUser(regLogin)

	if (findedUser) {
		console.log('object')
		return {
			error: 'Такой пользователь уже существует',
			response: null,
		}
	}

	const user = await addUser(regLogin, regPassword)

	return {
		error: null,
		response: {
			id: user.id,
			login: user.login,
			roleId: user.role_id,
			session: sessions.create(user),
		},
	}
}
