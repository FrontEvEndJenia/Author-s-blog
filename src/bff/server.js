import { register } from './operations/register'
import { authorization } from './operations/authorize'
import { logout } from './operations/logout'
import { fetchRoles } from './operations/fetch-roles'
import { fetchUsers } from './operations/fetch-users'
import { updateUserRole } from './operations/update-user-role'
import { removeUser } from './operations/remove-user'

export const server = {
	register,
	authorization,
	logout,
	fetchUsers,
	fetchRoles,
	updateUserRole,
	removeUser,
}
