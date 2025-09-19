import { updatePost } from '../api/update-post'
import { ROLES } from '../constants/roles'
import { sessions } from '../../bff/sessions'

export const savePost = async (hash, newPostData) => {
	const accessRoles = [ROLES.ADMIN]

	const access = await sessions.access(hash, accessRoles)

	if (!access) {
		return {
			error: 'У вас нет прав на это действие',
			response: null,
		}
	}
	const updatedPost = await updatePost(newPostData)

	return {
		error: null,
		response: updatedPost,
	}
}
