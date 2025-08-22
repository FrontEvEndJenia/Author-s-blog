import { deleteComment } from './session-methods/methods'
import { ROLES } from '../constants/roles'

export const getSession = (role) => {
	const session = {
		logout() {
			Object.keys(getSession).forEach((key) => delete getSession[key])
		},
	}

	switch (role) {
		case ROLES.ADMIN: {
			session.deleteComment = deleteComment()
			break
		}
		case ROLES.MODERATOR: {
			session.deleteComment = deleteComment()
			break
		}
		case ROLES.READER: {
			break
		}
		default:
	}

	return session
}
