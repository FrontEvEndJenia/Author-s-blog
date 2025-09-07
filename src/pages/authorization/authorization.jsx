import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { server } from '../../bff/server'
import { useState } from 'react'
import { styled } from 'styled-components'
import { Input } from '../../components/Input/input'
import { Button } from '../../components/Button/button'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { setUser } from '../../actions/set-user'

const authSchema = yup.object().shape({
	login: yup
		.string()
		.required('Login - обязательное поле')
		.min(3, 'минимум 3 символа')
		.max(20, 'максимум 20 символов')
		.matches(/^\w+$/, 'Логин должен быть из букв и цифр'),
	password: yup
		.string()
		.required('Password - обязательное поле')
		.min(5, 'минимум 5 символов')
		.max(20, 'максимум 20 символов')
		.matches(/^\w+$/, 'Пароль должен быть из букв и цифр'),
})
export const AuthFormContainer = ({ className }) => {
	const dispatch = useDispatch()

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm({
		defaultValues: {
			login: '',
			password: '',
		},

		resolver: yupResolver(authSchema),
	})

	const [serverError, setServerError] = useState(null)
	const navigate = useNavigate()

	const onSubmit = ({ login, password }) => {
		server.authorization(login, password).then(({ error, response }) => {
			if (error) {
				setServerError(`Ошибка сервера: ${error}`)
			} else {
				dispatch(setUser(response))
				reset()
				navigate('/')
			}
		})
	}

	const formError = errors.login?.message || errors.password?.message
	const errorMessage = serverError || formError

	return (
		<div className={className}>
			<h2>Авторизация</h2>
			<form onSubmit={handleSubmit(onSubmit)}>
				<Input
					type="text"
					placeholder="Login"
					autoComplete="username"
					{...register('login', { onChange: () => setServerError(null) })}
				/>
				<Input
					type="password"
					placeholder="Password"
					autoComplete="current-password"
					{...register('password', {
						onChange: () => {
							setServerError(null)
						},
					})}
				/>
				{errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}
				<Button type="submit" disabled={!!formError}>
					Войти
				</Button>
				<StyledLink to="/register">Регистрация</StyledLink>
			</form>
		</div>
	)
}
const ErrorMessage = styled.div`
	background-color: #fcadad;
	font-size: 18px;
	margin: 10px 0;
	padding: 10px;
`
const StyledLink = styled(Link)`
	text-align: center;
	text-decoration: underline;
	margin: 20px 0;
	font-size: 18px;
`

export const AuthForm = styled(AuthFormContainer)`
	display: flex;
	align-items: center;
	flex-direction: column;
	form {
		display: flex;
		flex-direction: column;
		width: 260px;
	}
`
