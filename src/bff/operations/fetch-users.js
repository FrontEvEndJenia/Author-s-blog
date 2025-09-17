import { sessions } from '../sessions'
import { ROLES } from '../constants/roles'
import { getUsers } from '../api/get-users'

export const fetchUsers = async (hash) => {
	const accessRoles = [ROLES.ADMIN]

	const access = await sessions.access(hash, accessRoles)

	if (!access) {
		return {
			error: 'У вас нет прав на это действие',
			response: null,
		}
	}
	const users = await getUsers()

	return {
		error: null,
		response: users,
	}
}
