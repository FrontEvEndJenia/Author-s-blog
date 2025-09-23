import styled from 'styled-components'
import { useEffect, useMemo, useState } from 'react'
import { useServerRequest } from '../../hooks/use-server-request'
import { PostCard } from './components/post-card/post-card'
import { Pagination } from './components/pagination/pagination'
import { Search } from './components/search/search'
import { PAGINATION_LIMIT } from '../../constants/pagination-limit'
import { debounce } from './components/utils/debounce'

const MainContainer = ({ className }) => {
	const requestServer = useServerRequest()
	const [posts, setPosts] = useState([])
	const [page, setPage] = useState(1)
	const [lastPage, setLastPage] = useState(1)
	const [shouldSearch, setShouldSearch] = useState(false)
	const [searchPhrase, setSearchPhrase] = useState('')

	useEffect(() => {
		requestServer(
			'fetchPosts',
			page,
			PAGINATION_LIMIT,
			setLastPage,
			searchPhrase,
		).then((posts) => {
			setPosts(posts.response)
		})
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [requestServer, page, shouldSearch])

	// чтобы не создавать startDelaySearch при каждом рендере
	const startDelaySearch = useMemo(() => debounce(setShouldSearch, 2000), [])

	const onSearch = ({ target }) => {
		setSearchPhrase(target.value)
		startDelaySearch(!shouldSearch)
	}

	return (
		<div className={className}>
			<Search searchPhrase={searchPhrase} onChange={onSearch} />
			{posts.length ? (
				<div className="post-list">
					{posts.map(
						({ id, title, image_url, published_at, commentsCount }) => (
							<PostCard
								key={id}
								id={id}
								title={title}
								image_url={image_url}
								published_at={published_at}
								commentsCount={commentsCount}
							/>
						),
					)}
				</div>
			) : (
				<div className="posts-nit-found">Статьи не найдены</div>
			)}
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

	& .posts-nit-found {
		text-align: center;
		font-size: 18px;
		margin-top: 20px;
	}
`
