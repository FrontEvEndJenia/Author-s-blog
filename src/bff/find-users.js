export const findUser = async (regLogin) => {
	const user = fetch(`http://localhost:3000/users?login=${regLogin}`)
		.then((data) => data.json())
		.then(([user]) => user)
	return user
}
