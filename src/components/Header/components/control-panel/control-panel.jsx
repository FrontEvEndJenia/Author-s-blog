import styled from 'styled-components'
import { Link, useNavigate } from 'react-router-dom'
import { Icon } from '../../../Icon/icon'

const RightPanel = styled.div`
	display: flex;
	justify-content: flex-end;
`
const StyledDiv = styled.div`
	&: hover {
		cursor: pointer;
	}
`
const Button = styled.button`
	font-size: 18px;
	width: 100px;
	height: 32px;
`

const ControlPanelContainer = ({ className }) => {
	const navigate = useNavigate()
	return (
		<div className={className}>
			<RightPanel>
				<Link to="/login">
					<Button>Войти</Button>
				</Link>
			</RightPanel>
			<RightPanel>
				<StyledDiv onClick={() => navigate(-1)}>
					<Icon id="fa-backward" margin="10px 0 0 0" />
				</StyledDiv>

				<Link to="post">
					<Icon id="fa-file-text-o" margin="10px 0 0 16px" />
				</Link>
				<Link to="users">
					<Icon id="fa-users" margin="10px 0 0 16px" />
				</Link>
			</RightPanel>
		</div>
	)
}

export const ControlPanel = styled(ControlPanelContainer)``
