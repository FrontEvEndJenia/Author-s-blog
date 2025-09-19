import styled from 'styled-components'
import { Icon } from '../../../../components/Icon/icon'
import { Input } from '../../../../components/Input/input'
import { SpecialPanel } from '../special-panel/special-panel'
import { useRef } from 'react'
import { useDispatch } from 'react-redux'
import { savePostAsync } from '../../../../actions/save-post-async'
import { useNavigate } from 'react-router-dom'
import { useServerRequest } from '../../../../hooks/use-server-request'

const PostFormContainer = ({
	className,
	post: { id, title, image_url, content, published_at },
}) => {
	const imageRef = useRef(null)
	const titleRef = useRef(null)
	const contentRef = useRef(null)
	const dispatch = useDispatch()
	const navigate = useNavigate()
	const requestServer = useServerRequest()

	const onSave = () => {
		if (imageRef.current.value) {
			image_url = imageRef.current.value
		}
		if (titleRef.current.value) {
			title = titleRef.current.value
		}
		if (contentRef.current.innerText) {
			content = contentRef.current.innerText
		}
		dispatch(savePostAsync(requestServer, { id, image_url, title, content })).then(
			() => navigate(`/posts/${id}`),
		)
	}

	return (
		<div className={className}>
			<Input ref={imageRef} defaultValue={image_url} placeholder="Изображение..." />
			<Input ref={titleRef} defaultValue={title} placeholder="Заголовок..." />
			<SpecialPanel
				id={id}
				margin="20px 0 20px 0"
				published_at={published_at}
				editButton={
					<div onClick={onSave}>
						<Icon id="fa-floppy-o" margin=" 0 5px 0 20px" />
					</div>
				}
			/>
			<div
				ref={contentRef}
				contentEditable="true"
				suppressContentEditableWarning="false"
				className="post-text"
			>
				{content}
			</div>
		</div>
	)
}

export const PostForm = styled(PostFormContainer)`
	& img {
		float: left;
		margin: 0 20px 10px 0;
	}

	& .post-text {
		font-size: 18px;
		white-space: pre-line;
	}
`
