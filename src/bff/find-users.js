export const findUsers = () =>
	fetch('http://localhost:3000/users').then((data) => data.json())
