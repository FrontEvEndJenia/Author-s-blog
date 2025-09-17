import { delUser } from '../api/del-user'
import { ROLES } from '../constants/roles'
import { sessions } from '../sessions'

export const removeUser = async (hash, userId) => {
	const accessRoles = [ROLES.ADMIN]

	const access = await sessions.access(hash, accessRoles)

	if (!access) {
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
