import styled from 'styled-components'
import { Routes, Route } from 'react-router-dom'
import { Header } from './components/Header/header'
import { Content } from './components/Content/content'
import { Footer } from './components/Footer/footer'
import { AuthForm } from './pages/authorization/authorization'
import { RegForm } from './pages/registration/registration'
import { Users } from './pages/users/users'

const AppColumn = styled.div`
	display: flex;
	justify-content: space-between;
	flex-direction: column;
	width: 1000px;
	min-height: 100%;
	background-color: #fff;
	margin: 0 auto;
`
const Page = styled.div`
	padding: 120px 0;
`

export const Blog = () => {
	return (
		<AppColumn>
			<Header />
			<Page>
				<Routes>
					<Route path="/" element={<div>Главная страница</div>} />
					<Route path="/login" element={<AuthForm />} />
					<Route path="/register" element={<RegForm />} />
					<Route path="/users" element={<Users />} />
					<Route path="/post" element={<div>Новая статья</div>} />
					<Route path="/post/:postId" element={<div>Статья</div>} />
					<Route path="*" element={<div>Ошибка</div>} />
				</Routes>
			</Page>
			<Footer />
		</AppColumn>
	)
}
