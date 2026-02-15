import { viewHtml } from "./viewhtml";
export const view = (state, { updateState, dispatch }) => {
	const { attachments, selectedIds, number, short_description, properties, searchTerm, filteredAttachments } = state;
	const allSelected = attachments.length > 0 && selectedIds.length === attachments.length;
	// Filter the attachments based on the search term
	// const filteredAttachments = attachments.filter(att =>
	// 	att.file_name.toLowerCase().includes(searchTerm.toLowerCase())
	// );
	const toggleSelection = (sysId) => {
		const selected = selectedIds.includes(sysId)
			? selectedIds.filter(id => id !== sysId)
			: [...selectedIds, sysId];
		updateState({ selectedIds: selected });
		dispatch('SELECTED_FILE_NAME');
	};
	const updateSearchTerm = (e) => {
		updateState({ searchTerm: e.target.value });
	};
	const allAttachmentAction = () => {

		if (allSelected) {
			updateState({ selectedIds: [] });
		} else {
			updateState({
				selectedIds: state.attachments.map(a => a.sys_id)
			});
		}
	};
    return viewHtml({
        state,
        dispatch,
        allSelected,
        allAttachmentAction,
        toggleSelection,
        selectedIds,
        filteredAttachments
    });
};