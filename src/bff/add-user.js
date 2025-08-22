export const addUser = (login, password) => {
	fetch('http://localhost:3000/users'),
		{
			method: 'POST',
			headers: {
				ContentType: 'application/json;charset=utf-8',
			},
			body: {
				login: login,
				password: password,
				registered_at: new Date().toLocaleDateString(),
				role_id: '2',
			},
		}
}
