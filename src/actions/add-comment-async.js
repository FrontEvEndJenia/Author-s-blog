import { setPostData } from './set-post-data'

export const addCommentAsync =
	(requestServer, postId, userLogin, content) => (dispatch) => {
		requestServer('addPostComment', postId, userLogin, content).then((postData) => {
			dispatch(setPostData(postData.response))
		})
	}
