// Modified from https://github.com/A11yance/aria-query
import ariaAbstractRoles from './etc/roles/ariaAbstractRoles.js';
import ariaLiteralRoles from './etc/roles/ariaLiteralRoles.js';
import ariaDpubRoles from './etc/roles/ariaDpubRoles.js';
import ariaGraphicsRoles from './etc/roles/ariaGraphicsRoles.js';
import { create_map } from './util/create_map.js';

/**
 * Lists every role, with the props each one inherits from its superclasses merged in
 */
function build_roles() {
  /** @type {import('./types.js').RoleDefinitions} */
  const roles = [
    ...ariaAbstractRoles,
    ...ariaLiteralRoles,
    ...ariaDpubRoles,
    ...ariaGraphicsRoles,
  ];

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
