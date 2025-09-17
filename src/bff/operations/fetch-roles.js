import { sessions } from '../sessions'
import { getRoles } from '../api/get-roles'
import { ROLES } from '../constants/roles'

export const fetchRoles = async (hash) => {
	const accessRoles = [ROLES.ADMIN]

	const access = await sessions.access(hash, accessRoles)

	if (!access) {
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
