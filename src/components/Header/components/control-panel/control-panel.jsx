import styled from 'styled-components'
import { Link, useNavigate } from 'react-router-dom'
import { Icon } from '../../../Icon/icon'
import { Button } from '../../../Button/button'
import { useSelector } from 'react-redux'
import { selectUserRole } from '../../../../selectors/select-user-role'
import { selectUserLogin } from '../../../../selectors/select-user-login'
import { selectUserSession } from '../../../../selectors/select-user-session'
import { ROLES } from '../../../../constants/roles'
import { logout } from '../../../../actions/logout'
import { useDispatch } from 'react-redux'

const RightPanel = styled.div`
	display: flex;
	justify-content: flex-end;
	align-items: center;
`
const StyledDiv = styled.div`
	&: hover {
		cursor: pointer;
	}
`
const LoginDiv = styled.div`
	font-size: 18px;
	font-weight: 500;
	text-align: right;
	height: 32px;
	width: 71.42px;
`

const ControlPanelContainer = ({ className }) => {
	const navigate = useNavigate()
	const dispatch = useDispatch()
	const roleId = useSelector(selectUserRole)
	const login = useSelector(selectUserLogin)
	const session = useSelector(selectUserSession)
	return (
		<div className={className}>
			<RightPanel>
				{roleId === ROLES.GUEST ? (
					<Button width={100}>
						<Link to="/login">Войти</Link>
					</Button>
				) : (
					<>
						<LoginDiv>{login}</LoginDiv>
						<StyledDiv onClick={() => dispatch(logout(session))}>
							<Link to="/">
								<Icon id="fa-sign-out" margin="0 0 8px 10px" />
							</Link>
						</StyledDiv>
					</>
				)}
			</RightPanel>
			<RightPanel>
				<StyledDiv onClick={() => navigate(-1)}>
					<Icon id="fa-backward" margin="10px 0 0 0" />
				</StyledDiv>

				<Link to="/post">
					<Icon id="fa-file-text-o" margin="10px 0 0 16px" />
				</Link>
				<Link to="/users">
					<Icon id="fa-users" margin="10px 0 0 16px" />
				</Link>
			</RightPanel>
		</div>
	)
}

export const ControlPanel = styled(ControlPanelContainer)``
