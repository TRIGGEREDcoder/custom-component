export const viewHtml = ({
    state,
    dispatch,
    allSelected,
    allAttachmentAction,
    toggleSelection,
    selectedIds,
    filteredAttachments
}) =>(
		<div className="attachment-container">
			<div className="header-row">
				<h2>Attachments</h2>
				<div className="header-actions">
					{/* <now-icon icon="sort-ascending-outline" size="md"></now-icon> */}
					{/* <now-icon icon="ellipsis-v-outline" size="md"></now-icon> */}
					<now-dropdown
						icon="ellipsis-v-outline"
						variant="tertiary"
						size="md"
						tooltipContent="More actions"
						select="none"
						config-aria={{ 'aria-label': 'More actions' }}
						items={[
							{ id: 'transfer', label: 'Transfer Attachments', icon: 'export-outline' }
						]}
						// Captures the click on the "Transfer" button
						on-now-dropdown-item-clicked={({ detail: { item } }) => {
							if (item.id === 'transfer') {
								dispatch('TRANSFER_ATTACHMENTS');
							}
						}}
					></now-dropdown>
					<now-button-iconic
						// The icon name (use "export-outline" or "transfer-outline")
						icon="ellipsis-v-outline"
						// "tertiary" or "ghost" makes it look like a clean header icon
						variant="tertiary"
						size="md"
						// Hover text for accessibility
						tooltipContent="Transfer attachments"
						// The event listener
						on-click={() => {
							dispatch('TRANSFER_ATTACHMENTS_ACTION');
						}}
					></now-button-iconic>

				</div>
			</div>

			{/* <div className="search-container"> Not working as expected
				<now-typeahead
					placeholder="Search attachments"
					icon="search-outline"
					on-input={(e) =>
						dispatch('SEARCH_ATTACHMENTS', {
							term: e.target.value
						})
					}
				>

				</now-typeahead>
			</div> */}
			<div className="select-all-row">
				<now-checkbox
					checked={allSelected}
					label="Select All"
					on-click={() => allAttachmentAction()}
				></now-checkbox>
			</div>

			<div className="attachment-list">
				{/* Map over filteredAttachments instead of attachments */}
				{/* {attachments.map(att => ( */}
				{filteredAttachments.length>0?(
				filteredAttachments.map(att => (
					<div key={att.sys_id} className="attachment-card">
						<now-checkbox
							checked={selectedIds.includes(att.sys_id)}
							on-click={() => toggleSelection(att.sys_id)}
						></now-checkbox>

						<div className="attachment-content">
							<div className="attachment-icon">
								{/* Use a generic image icon or logic to determine type */}
								<now-icon icon="document-outline" size="lg"></now-icon>
							</div>
							<div className="attachment-details">
								<span className="file-name">{att.file_name}</span>
								<span className="file-size">{(att.size_bytes / 1024).toFixed(1)} KB</span>
							</div>
							<now-button-icon icon="ellipsis-v-outline" variant="tertiary" size="sm"></now-button-icon>
						</div>
					</div>
				))):(/* This message shows only if the list is empty */
        <div className="no-attachments-message">
            <now-icon icon="info-circle-outline" size="lg"></now-icon>
            <p>No attachments found for this record.</p>
        </div>)}
			</div>

			<div className="footer-actions">
				<now-button
					label={`Download Selected (${selectedIds.length})`}
					variant="primary"
					disabled={selectedIds.length === 0}
					on-click={() => dispatch('DOWNLOAD_SELECTED')}
				></now-button>
				<now-rich-text html={`<strong>Selected Records (${selectedIds.length})</strong>`}/>
				{/* <now-button
					label={`Selected Records (${selectedIds.length})`}
					variant="primary"
				></now-button> */}
			</div>
		</div>
	);