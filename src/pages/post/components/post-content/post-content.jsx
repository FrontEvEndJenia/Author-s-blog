import styled from 'styled-components'
import { Icon } from '../../../../components/Icon/icon'

const PostContentContainer = ({
	className,
	post: { /*id,*/ title, image_url, content, published_at },
}) => {
	return (
		<div className={className}>
			<img src={image_url} alt={title} />
			<h2>{title}</h2>
			<div className="special-panel">
				<div className="published-at">
					<Icon id="fa-calendar-o" margin=" 0 10px 0 0" />
					{published_at}
				</div>
				<div className="buttons">
					<Icon id="fa-pencil-square-o" margin=" 0 5px 0 20px" />
					<Icon id="fa-trash-o" />
				</div>
			</div>
			<div className="post-text">{content}</div>
		</div>
	)
}

export const PostContent = styled(PostContentContainer)`
	& img {
		float: left;
		margin: 0 20px 10px 0;
	}

	& .special-panel {
		display: flex;
		justify-content: space-between;
		margin: -10px 0 20px 0;
		font-size: 18px;
	}

	& .published-at {
		display: flex;
	}

	& i {
		font-size: 18px;
		position: relative;
		top: -1px;
	}

	& .buttons {
		display: flex;
		font-size: 18px;
	}

	& .post-text {
		font-size: 18px;
	}
`
