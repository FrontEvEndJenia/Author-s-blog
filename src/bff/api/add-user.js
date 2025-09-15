export const addUser = async (login, password) =>
	fetch('http://localhost:3000/users', {
		method: 'POST',
		headers: {
			ContentType: 'application/json;charset=utf-8',
		},
		body: JSON.stringify({
			login,
			password,
			registered_at: new Date().toLocaleDateString(),
			role_id: '2',
		}),
	}).then((user) => user.json())
