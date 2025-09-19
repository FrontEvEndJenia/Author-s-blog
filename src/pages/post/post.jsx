import { useEffect, useLayoutEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import styled from 'styled-components'
import { PostContent } from './components/post-content/post-content'
import { Comments } from './components/comments/comments'
import { loadPostAsync } from '../../actions/load-post-async'
import { RESET_POST_DATA } from '../../actions/reset-post-data'
import { useServerRequest } from '../../hooks/use-server-request'
import { selectPost } from '../../selectors/select-post'
import { useMatch } from 'react-router-dom'
import { PostForm } from './components/post-form/post-form'

const PostContainer = ({ className }) => {
	const dispatch = useDispatch()
	const post = useSelector(selectPost)
	const params = useParams()
	const requestServer = useServerRequest()
	const isEditing = useMatch('/posts/:id/edit') !== null
	const isCreating = useMatch('/post') !== null

	useLayoutEffect(() => {
		dispatch(RESET_POST_DATA)
	}, [dispatch, isCreating])

	useEffect(() => {
		if (isCreating) {
			return
		}
		dispatch(loadPostAsync(requestServer, params.id))
	}, [requestServer, dispatch, params.id, isCreating])
	return (
		<div className={className}>
			{isEditing || isCreating ? (
				<PostForm post={post} />
			) : (
				<>
					<PostContent post={post} />
					<Comments comments={post.comments} postId={post.id} />
				</>
			)}
		</div>
	)
}

export const Post = styled(PostContainer)`
	padding: 40px 80px;
`
