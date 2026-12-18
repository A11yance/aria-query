// Modified from https://github.com/A11yance/aria-query
import role_definitions from './etc/roles.js';
import { create_map } from './util/create_map.js';

/**
 * Lists every role, with the props each one inherits from its superclasses merged in
 */
function build_roles() {
	const roles = role_definitions;

	for (const [, definition] of roles) {
		// Conglomerate the properties
		for (const stack of definition.superClass) {
			for (const name of stack) {
				const super_class = roles.find(([key]) => key === name)?.[1];
				if (!super_class) continue;

				/** @type {Record<string, unknown>} */
				const props = definition.props;
				/** @type {Record<string, unknown>} */
				const inherited = super_class.props;

				for (const prop of Object.keys(inherited)) {
					if (!Object.prototype.hasOwnProperty.call(props, prop)) {
						props[prop] = inherited[prop];
					}
				}
			}
		}
	}

	return roles;
}

export default /*#__PURE__*/ create_map(/*#__PURE__*/ build_roles());
