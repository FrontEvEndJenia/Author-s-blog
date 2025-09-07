import { deleteComment } from './session-methods/methods'
import { ROLES } from '../constants/roles'

export const createSession = (role) => {
	const session = {
		logout() {
			Object.keys(createSession).forEach((key) => delete createSession[key])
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
