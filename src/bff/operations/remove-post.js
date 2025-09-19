import { deletePost } from '../api/delete-post'
import { sessions } from '../sessions'
import { ROLES } from '../constants/roles'
import { deleteComment } from '../api/delete-comment'
import { getComments } from '../api/get-comments'

export const removePost = async (hash, id) => {
	const accessRoles = [ROLES.ADMIN]

	const access = await sessions.access(hash, accessRoles)

	if (!access) {
		return {
			error: 'У вас нет прав на это действие',
			response: null,
		}
	}

	await deletePost(id)
	const comments = await getComments(id)
	Promise.all(comments.map(({ id: commentId }) => deleteComment(commentId)))

	return {
		error: null,
		response: true,
	}
}
