export const getUser = async (regLogin) => {
	const user = fetch(`http://localhost:3000/users?login=${regLogin}`)
		.then((data) => data.json())
		.then(
			([user]) =>
				user && {
					id: user.id,
					login: user.login,
					password: user.password,
					registeredAt: user.registered_at,
					roleId: user.role_id,
				},
		)
	return user
}
