import { actionTypes } from '@servicenow/ui-core';
import { createHttpEffect } from '@servicenow/ui-effect-http';

const { COMPONENT_BOOTSTRAPPED,COMPONENT_PROPERTY_CHANGED } = actionTypes;

export const actionHandlers = {
        [COMPONENT_BOOTSTRAPPED]: (coeffects) => {
            const { dispatch, state } = coeffects;
            const { properties } = state;
            const { table, sysId } = properties;
            dispatch('FETCH_RECORD', {
                tableName: table,
                sys_id: sysId
            });
            dispatch('FETCH_ATTACHMENTS', {
                sysparm_query: `table_name=${table}^table_sys_id=${sysId}`,
                sysparm_limit: 10
            });
        },
        'FETCH_RECORD': createHttpEffect('api/now/table/:tableName/:sys_id', {
            method: 'GET',
            pathParams: ['tableName', 'sys_id'],
            successActionType: 'FETCH_SUCCESS',
            errorActionType: 'FETCH_FAILED'
        }),
        'FETCH_SUCCESS': (coeffects) => {
            const { action, updateState } = coeffects;
            const { result } = action.payload;
            const { number, short_description } = result;
            updateState({ number, short_description });
        },
        'FETCH_FAILED': (coeffects) => {
            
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
            updateState({ attachments: result || [], filteredAttachments: result || [] });
        },
        'FETCH_ATTACHMENT_FAILURE': (coeffects) => {
            // const { action, updateState } = coeffects;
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
        'SEND_CUSTOM_ACTION': ({ state, dispatch }) => {
            dispatch('CUSTOM_ACTION', {
                attachments: state.attachments
            });
        },
        'SELECTED_FILE_NAME': ({ state, dispatch }) => {
            dispatch('SELECTED_FILE', {
                selectedIds: state.selectedIds
            });
        }, 'TOGGLE_ATTACHMENT': ({ action, state, updateState }) => {
            const { sysId, checked } = action.payload;

            const updated = checked
                ? [...state.selectedIds, sysId]
                : state.selectedIds.filter(id => id !== sysId);

            updateState({ selectedIds: updated });
        },
        'SEARCH_ATTACHMENTS': ({ action, state, updateState }) => {

            const term = action.payload.term?.toLowerCase() || '';
            if (!term) {
                updateState({
                    filteredAttachments: state.attachments
                });
                return;
            }
            const filtered = state.attachments.filter(att =>
                att.file_name.toLowerCase().includes(term)
            );

            updateState({ filteredAttachments: filtered });
        },
        [COMPONENT_PROPERTY_CHANGED]: (coeffects) => {
            
            const { dispatch, state } = coeffects;
            const { properties } = state;
            const { table, sysId } = properties;
            dispatch('FETCH_RECORD', {
                tableName: table,
                sys_id: sysId
            });
            dispatch('FETCH_ATTACHMENTS', {
                sysparm_query: `table_name=${table}^table_sys_id=${sysId}`,
                sysparm_limit: 10
            });
        },

    }