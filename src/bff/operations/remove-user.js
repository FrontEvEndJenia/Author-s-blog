import { delUser } from '../api/del-user'
import { ROLES } from '../constants/roles'
import { sessions } from '../sessions'

export const removeUser = async (userSession, userId) => {
	const accessRoles = [ROLES.ADMIN]

	if (!sessions.access(userSession, accessRoles)) {
		return {
			error: 'У вас нет прав на это действие',
			response: null,
		}
	}

	delUser(userId)

	return {
		error: null,
		response: true,
	}
}
