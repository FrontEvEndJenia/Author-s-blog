import { setPostData } from './set-post-data'

export const removeCommentAsync = (id, postId, requestServer) => (dispatch) => {
	requestServer('removePostComment', id, postId).then((postData) => {
		dispatch(setPostData(postData.response))
	})
}
