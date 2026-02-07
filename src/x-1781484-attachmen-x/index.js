import { createCustomElement, actionTypes } from '@servicenow/ui-core';
import snabbdom from '@servicenow/ui-renderer-snabbdom';
import { createHttpEffect } from '@servicenow/ui-effect-http';
import styles from './styles.scss';

const initialState = {
	attachments: [],
	selectedIds: []
};
const { COMPONENT_BOOTSTRAPPED } = actionTypes;

const view = (state, { updateState, dispatch }) => {
	const isDownloadDisabled = state.selectedIds.length === 0;
	const { number = 'Loading number', short_description = 'Loading short description' } = state;
	const { properties } = state;
	const allSelected =
		state.attachments.length > 0 &&
		state.selectedIds.length === state.attachments.length;
	const toggleSelection = (sysId) => {
		const selected = state.selectedIds.includes(sysId)
			? state.selectedIds.filter(id => id !== sysId)
			: [...state.selectedIds, sysId];

		updateState({ selectedIds: selected });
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


	return (
		<div>
			<h3>Attachments for</h3>
			<h3>Attachments for {properties.table}</h3>
			<p>{number} - {short_description}</p>
			{/* <div style="margin-bottom: 8px; font-size: 12px; color: #555;">
				<div><strong>Table:</strong> {properties.table}</div>
				<div><strong>Sys ID:</strong> {properties.sysId}</div>
			</div> */}
			<ul>
				<input
					type="checkbox"
					checked={allSelected}
					on-change={() => allAttachmentAction()}
				/>
				{state.attachments.map(att => (
					<li>
						<input
							type="checkbox"
							checked={state.selectedIds.includes(att.sys_id)}
							on-change={() => toggleSelection(att.sys_id)}
						/>
						{att.file_name}
					</li>
				))}
			</ul>
			<div style="display:flex; gap:8px; margin-top:10px;">
				<button>
					Selected ({state.selectedIds.length})
				</button>

				<button
					disabled={isDownloadDisabled}
					on-click={() => dispatch('DOWNLOAD_SELECTED')}
				>
					Download Selected ({state.selectedIds.length})
				</button>
				<button on-click={() => dispatch('SEND_MESSAGE_REACT')}>
					Do Custom Action
				</button>
			</div>

		</div>
	);
};
createCustomElement('x-1781484-attachmen-x', {
	renderer: { type: snabbdom },
	view,
	styles,
	initialState,
	properties: {
		table: { default: 'sn_customerservice_case' },
		sysId: { default: '577d0002db190300ae2e361b7c9619f1' }
	},
	actionHandlers: {
		[COMPONENT_BOOTSTRAPPED]: (coeffects) => {
			const { dispatch, state } = coeffects;
			const { properties } = state;
			const { table, sysId } = properties;
			dispatch('FETCH_LATEST_CASE', {
				tableName: table,
				sys_id: sysId
			});
			dispatch('FETCH_ATTACHMENTS', {
				sysparm_query: `table_name=${table}^table_sys_id=${sysId}`,
				sysparm_limit: 10
			});
		},
		'FETCH_LATEST_CASE': createHttpEffect('api/now/table/:tableName/:sys_id', {
			method: 'GET',
			pathParams: ['tableName', 'sys_id'],
			successActionType: 'FETCH_LATEST_INCIDENT_SUCCESS',
			errorActionType: 'FETCH_CASE_FAILED'
		}),
		'FETCH_LATEST_INCIDENT_SUCCESS': (coeffects) => {
			const { action, updateState } = coeffects;
			const { result } = action.payload;
			const { number, short_description } = result;
			updateState({ number, short_description });
		},
		'FETCH_CASE_FAILED': (coeffects) => {
			// const { action, updateState } = coeffects;
			console.log('check error results');
		},
		'FETCH_ATTACHMENTS': createHttpEffect('api/now/attachment', {
			method: 'GET',
			queryParams: ['sysparm_query', 'sysparm_limit'],
			successActionType: 'FETCH_ATTACHMENT_SUCCESSFUL',
			errorActionType: 'FETCH_ATTACHMENT_FAILURE'
		}),
		'FETCH_ATTACHMENT_SUCCESSFUL': (coeffects) => {
			const { action, updateState } = coeffects;
			const { result } = action.payload;
			console.log(result);
			updateState({ attachments: result || [] });
		},
		'FETCH_ATTACHMENT_FAILURE': (coeffects) => {
			// const { action, updateState } = coeffects;
			console.log('check error results for attachment.');
		},
		'DOWNLOAD_SELECTED': ({ state }) => {

			const selected = state.selectedIds;

			if (!selected.length) return;

			selected.forEach(sysId => {

				const url = `/sys_attachment.do?sys_id=${sysId}`;

				// triggers browser download
				window.open(url, '_blank');
			});
		},
		'SEND_MESSAGE_REACT':({state,dispatch})=>{
			console.log('UIF internal log');
			dispatch('SEND_MESSAGE', { 
                attachments:state.attachments
            });
		}
	}
});

//Next assignment - create event.