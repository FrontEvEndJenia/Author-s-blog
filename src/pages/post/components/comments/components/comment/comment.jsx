import styled from 'styled-components'
import { Icon } from '../../../../../../components/Icon/icon'

const CommentContainer = ({
	className,
	/*id,*/
	authLogin,
	published_at,
	content,
}) => {
	return (
		<div className={className}>
			<div className="comment">
				<div className="information-panel">
					<div className="author">
						<Icon id="fa-user-circle-o" margin=" 0 10px 0 0" />
						{authLogin}
					</div>
					<div className="published-at">
						<Icon id="fa-calendar-o" margin=" 0 10px 0 0" />
						{published_at}
					</div>
				</div>
				<div className="content-text">{content}</div>
			</div>
			<div>
				<Icon id="fa-trash-o" margin="0 0 0 13px" />
			</div>
		</div>
	)
}

export const Comment = styled(CommentContainer)`
	display: flex;
	margin-top: 10px;

	& .information-panel {
		display: flex;
		justify-content: space-between;
	}
	& .author {
		display: flex;
	}
	& .published-at {
		display: flex;
	}
	& .comment {
		border: 1px solid #000;
		width: 100%;
		padding: 5px 10px;
	}
`
