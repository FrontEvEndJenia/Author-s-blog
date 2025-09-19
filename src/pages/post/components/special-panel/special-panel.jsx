import { styled } from 'styled-components'
import { Icon } from '../../../../components/Icon/icon'
import { useDispatch } from 'react-redux'
import { openModal } from '../../../../actions/open-modal'
import { CLOSE_MODAL } from '../../../../actions/close-modal'
import { removePostAsync } from '../../../../actions/remove-post-async'
import { useServerRequest } from '../../../../hooks/use-server-request'
import { useNavigate } from 'react-router-dom'

const SpecialPanelContainer = ({ className, id, published_at, editButton }) => {
	const dispatch = useDispatch()
	const requestServer = useServerRequest()
	const navigate = useNavigate()

	const onPostRemove = (id) => {
		dispatch(
			openModal({
				text: 'Вы действительно хотите удалить статью?',
				onConfirm: () => {
					dispatch(removePostAsync(id, requestServer)).then(() => navigate('/'))
					dispatch(CLOSE_MODAL)
				},
				onCancel: () => dispatch(CLOSE_MODAL),
			}),
		)
	}

	return (
		<div className={className}>
			<div className="published-at">
				{published_at && <Icon id="fa-calendar-o" />}
				{published_at}
			</div>

			<div className="buttons">
				{editButton}
				<div onClick={() => onPostRemove(id)}>
					{published_at && <Icon id="fa-trash-o" />}
				</div>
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
