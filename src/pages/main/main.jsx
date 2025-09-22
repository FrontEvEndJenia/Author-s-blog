import styled from 'styled-components'
import { useEffect, useState } from 'react'
import { useServerRequest } from '../../hooks/use-server-request'
import { PostCard } from './components/post-card/post-card'
import { Pagination } from './components/pagination/pagination'
import { PAGINATION_LIMIT } from '../../constants/pagination-limit'

const MainContainer = ({ className }) => {
	const requestServer = useServerRequest()
	const [posts, setPosts] = useState([])
	const [page, setPage] = useState(1)
	const [lastPage, setLastPage] = useState(1)

	useEffect(() => {
		requestServer('fetchPosts', page, PAGINATION_LIMIT, setLastPage).then((posts) => {
			setPosts(posts.response)
		})
	}, [requestServer, page])

	console.log(posts)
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
			{lastPage > 1 && (
				<Pagination page={page} setPage={setPage} lastPage={lastPage} />
			)}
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
