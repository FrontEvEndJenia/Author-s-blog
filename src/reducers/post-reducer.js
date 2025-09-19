import { ACTION_TYPE } from '../actions/action-type'

const initialState = {
	id: '',
	title: '',
	image_url: '',
	content: '',
	published_at: '',
	comments: [],
}

export const postReducer = (state = initialState, action) => {
	switch (action.type) {
		case ACTION_TYPE.SET_POST_DATA:
			return {
				...state,
				...action.payload,
			}

		case ACTION_TYPE.RESET_POST_DATA:
			return initialState

		default:
			return state
	}
}
