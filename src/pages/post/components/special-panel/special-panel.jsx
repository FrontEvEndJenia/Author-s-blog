import { styled } from 'styled-components'
import { Icon } from '../../../../components/Icon/icon'

const SpecialPanelContainer = ({ className, published_at, editButton }) => {
	return (
		<div className={className}>
			<div className="published-at">
				<Icon id="fa-calendar-o" margin=" 0 10px 0 0" />
				{published_at}
			</div>
			<div className="buttons">
				{editButton}
				<Icon id="fa-trash-o" />
			</div>
		</div>
	)
}

export const SpecialPanel = styled(SpecialPanelContainer)`
	display: flex;
	justify-content: space-between;
	margin: ${({ margin }) => margin};
	font-size: 18px;

	& .buttons {
		display: flex;
		font-size: 18px;
	}

	& i {
		font-size: 18px;
		position: relative;
		top: -1px;
	}

	& .published-at {
		display: flex;
	}
`
