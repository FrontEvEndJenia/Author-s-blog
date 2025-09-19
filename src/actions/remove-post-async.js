export const removePostAsync = (id, requestServer) => () =>
	requestServer('removePost', id)
