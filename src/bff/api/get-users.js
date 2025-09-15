export const getUsers = async () => {
	const users = fetch(`http://localhost:3000/users`).then((data) => data.json())
	return users
}
