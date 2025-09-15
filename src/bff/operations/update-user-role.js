import { setUserRole } from '../api/set-user-role'
import { ROLES } from '../constants/roles'
import { sessions } from '../../bff/sessions'

export const updateUserRole = async (userSession, userId, newRoleId) => {
	const accessRoles = [ROLES.ADMIN]

	if (!sessions.access(userSession, accessRoles)) {
		return {
			error: 'У вас нет прав на это действие',
			response: null,
		}
	}

	setUserRole(userId, newRoleId)

	return {
		error: null,
		response: true,
	}
}
