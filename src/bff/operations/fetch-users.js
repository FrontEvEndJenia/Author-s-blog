import { sessions } from '../sessions'
import { ROLES } from '../constants/roles'
import { getUsers } from '../api/get-users'

export const fetchUsers = async (userSession) => {
	const accessRoles = [ROLES.ADMIN]

	if (!sessions.access(userSession, accessRoles)) {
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
