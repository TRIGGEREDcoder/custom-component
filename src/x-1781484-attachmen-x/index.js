import { createCustomElement } from '@servicenow/ui-core';
import snabbdom from '@servicenow/ui-renderer-snabbdom';
import styles from './styles.scss';
import '@servicenow/now-button';
import '@servicenow/now-checkbox';
import '@servicenow/now-icon';
import '@servicenow/now-typeahead';
import '@servicenow/now-input';
import '@servicenow/now-dropdown';

import { view } from "./utils/view";
import { actionHandlers } from "./utils/actionhandlers";
import { initialState } from "./utils/state";
import { properties } from "./utils/properties";

createCustomElement('x-1781484-attachmen-x', {
	renderer: { type: snabbdom },
	view,
	styles,
	initialState,
	properties,
	actionHandlers
});

//Next assignment - create event.
//Next - download the selected attachment
// Copy the attachment to child incident or related case
//Imp q- do we need to do these effect related OPS on framework side or in UIB it should be done.

/*In the Next Experience UI Framework, "innerComponents" refers to the list of components that a given component depends on to render properly.
These dependencies must be specified in the now-ui.json configuration file under the relevant component's configuration.
If you fail to list a required dependency in "innerComponents," your component may not render correctly, but listing extra (unused) dependencies does not cause negative effects.
This approach helps ensure all necessary subcomponents are available when your main component is used */

/*https://www.youtube.com/watch?v=ZUezZqW6y8Q
http://youtube.com/watch?v=lM-swfp8pN8*/