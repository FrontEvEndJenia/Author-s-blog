import { register } from './operations/register'
import { authorization } from './operations/authorize'
import { logout } from './operations/logout'
import { fetchRoles } from './operations/fetch-roles'
import { fetchUsers } from './operations/fetch-users'
import { updateUserRole } from './operations/update-user-role'
import { removeUser } from './operations/remove-user'
import { fetchPost } from './operations/fetch-post'
import { addPostComment } from './operations/add-comment'

export const server = {
	register,
	authorization,
	logout,
	fetchUsers,
	fetchRoles,
	updateUserRole,
	removeUser,
	fetchPost,
	addPostComment,
}
