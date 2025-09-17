export const getSession = async (hash) => {
	const user1 = await fetch(`http://localhost:3000/sessions?hash=${hash}`)
		.then((data) => data.json())
		.then(
			([dbSession]) =>
				dbSession && {
					id: dbSession.id,
					user: dbSession.user,
					hash: dbSession.hash,
				},
		)
	return user1
}
