import { sessions } from '../sessions'
import { getRoles } from '../api/get-roles'
import { ROLES } from '../constants/roles'

export const fetchRoles = async (userSession) => {
	const accessRoles = [ROLES.ADMIN]

	if (!sessions.access(userSession, accessRoles)) {
		return {
			error: 'У вас нет прав на это действие',
			response: null,
		}
	}

	const roles = await getRoles()

	return {
		error: null,
		response: roles,
	}
}
