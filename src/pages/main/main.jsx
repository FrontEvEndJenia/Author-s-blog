import styled from 'styled-components'
import { useEffect, useState } from 'react'
import { useServerRequest } from '../../hooks/use-server-request'
import { PostCard } from './components/post-card'

const MainContainer = ({ className }) => {
	const requestServer = useServerRequest()
	const [posts, setPosts] = useState([])
	useEffect(() => {
		requestServer('fetchPosts').then((posts) => {
			setPosts(posts.response)
		})
	}, [requestServer])
	return (
		<div className={className}>
			<div className="post-list">
				{posts.map(({ id, title, image_url, published_at, commentsCount }) => (
					<PostCard
						key={id}
						id={id}
						title={title}
						image_url={image_url}
						published_at={published_at}
						commentsCount={commentsCount}
					/>
				))}
			</div>
		</div>
	)
}

export const Main = styled(MainContainer)`
	& .post-list {
		display: flex;
		flex-wrap: wrap;
		padding: 20px;
	}
`
