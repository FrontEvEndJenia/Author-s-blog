import { deleteComment } from '../api/delete-comment'
import { getPost } from '../api/get-post'
import { getComments } from '../api/get-comments'
import { sessions } from '../sessions'
import { ROLES } from '../constants/roles'

export const removePostComment = async (hash, postId, id) => {
	const accessRoles = [ROLES.ADMIN, ROLES.MODERATOR]

	const access = await sessions.access(hash, accessRoles)

	if (!access) {
		return {
			error: 'У вас нет прав на это действие',
			response: null,
		}
	}

	await deleteComment(id)
	const post = await getPost(postId)

	const comments = await getComments(postId)

	return {
		error: null,
		response: { ...post, comments },
	}
}
