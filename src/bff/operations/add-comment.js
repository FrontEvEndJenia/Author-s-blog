import { addComment } from '../api/add-comment'
import { getPost } from '../api/get-post'
import { getComments } from '../api/get-comments'
import { sessions } from '../sessions'
import { ROLES } from '../constants/roles'

export const addPostComment = async (hash, postId, userLogin, content) => {
	const accessRoles = [ROLES.ADMIN, ROLES.MODERATOR, ROLES.READER]

	const access = await sessions.access(hash, accessRoles)

	if (!access) {
		return {
			error: 'У вас нет прав на это действие',
			response: null,
		}
	}

	await addComment(postId, userLogin, content)
	const post = await getPost(postId)

	const comments = await getComments(postId)

	return {
		error: null,
		response: { ...post, comments },
	}
}
