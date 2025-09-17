import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import styled from 'styled-components'
import { PostContent } from './components/post-content/post-content'
import { Comments } from './components/comments/comments'
import { loadPostAsync } from '../../actions/load-post-async'
import { useServerRequest } from '../../hooks/use-server-request'
import { selectPost } from '../../selectors/select-post'

const PostContainer = ({ className }) => {
	const dispatch = useDispatch()
	const post = useSelector(selectPost)
	const params = useParams()
	const requestServer = useServerRequest()

	useEffect(() => {
		dispatch(loadPostAsync(requestServer, params.id))
	}, [requestServer, dispatch, params.id])
	return (
		<div className={className}>
			<PostContent post={post} />
			<Comments comments={post.comments} postId={post.id} />
		</div>
	)
}

export const Post = styled(PostContainer)`
	padding: 40px 80px;
`
