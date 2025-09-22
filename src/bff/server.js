import { register } from './operations/register'
import { authorization } from './operations/authorize'
import { logout } from './operations/logout'
import { fetchRoles } from './operations/fetch-roles'
import { fetchUsers } from './operations/fetch-users'
import { updateUserRole } from './operations/update-user-role'
import { removeUser } from './operations/remove-user'
import { fetchPost } from './operations/fetch-post'
import { addPostComment } from './operations/add-comment'
import { removePostComment } from './operations/remove-post-comment'
import { savePost } from './operations/save-post'
import { removePost } from './operations/remove-post'
import { fetchPosts } from './operations/fetch-posts'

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
	removePostComment,
	savePost,
	removePost,
	fetchPosts,
}
