import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import styled from 'styled-components'
import { UserRow } from './components/user-row'
import { TableRow } from './components/table-row'
import { useServerRequest } from '../../hooks/use-server-request'
import { PrivateContent } from '../../components/PrivateContent/private-content'
import { ROLES } from '../../bff/constants/roles'
import { checkAccess } from '../../utils/check-access'
import { selectUserRole } from '../../selectors/select-user-role'

const UsersContainer = ({ className }) => {
	const [users, setUsers] = useState([])
	const [roles, setRoles] = useState([])
	const [updateFlag, setUpdateFlag] = useState(false)
	const [errorMessage, setErrorMessage] = useState(null)
	const requestServer = useServerRequest()
	const userRole = useSelector(selectUserRole)

	useEffect(() => {
		if (!checkAccess([ROLES.ADMIN], userRole)) {
			return
		}
		Promise.all([requestServer('fetchUsers'), requestServer('fetchRoles')]).then(
			([userRes, rolesRes]) => {
				if (userRes.error || rolesRes.error) {
					setErrorMessage(userRes.error || rolesRes.error)
					return
				}
				setUsers(userRes.response)
				setRoles(rolesRes.response)
			},
		)
	}, [requestServer, updateFlag, userRole])

	const onUserRemove = (userId) => {
		if (!checkAccess([ROLES.ADMIN], userRole)) {
			return
		}
		requestServer('removeUser', userId).then(() => {
			setUpdateFlag(!updateFlag)
		})
	}

	return (
		<div className={className}>
			<PrivateContent access={[ROLES.ADMIN]} serverError={errorMessage}>
				<h2>Пользователи</h2>
				<div>
					<TableRow>
						<div className="login-column">Login</div>
						<div className="registered-column">Registered</div>
						<div className="role-column">Role</div>
					</TableRow>
					{users.map(({ id, login, registered_at, role_id }) => (
						<UserRow
							key={id}
							id={id}
							login={login}
							registered_at={registered_at}
							role_id={role_id}
							roles={roles.filter((role) => role.id !== ROLES.GUEST)}
							onUserRemove={() => {
								onUserRemove(id)
							}}
						/>
					))}
				</div>
			</PrivateContent>
		</div>
	)
}

export const Users = styled(UsersContainer)`
	display: flex;
	align-items: center;
	flex-direction: column;
	width: 570px;
	margin: 0 auto;
`
