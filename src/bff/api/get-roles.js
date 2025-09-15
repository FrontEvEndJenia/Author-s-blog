export const getRoles = async () => {
	const roles = fetch(`http://localhost:3000/role`).then((data) => data.json())
	return roles
}
