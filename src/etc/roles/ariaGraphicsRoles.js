// Modified from https://github.com/A11yance/aria-query
import graphicsDocumentRole from './graphics/graphicsDocumentRole.js';
import graphicsObjectRole from './graphics/graphicsObjectRole.js';
import graphicsSymbolRole from './graphics/graphicsSymbolRole.js';

/** @type {import('../../types.js').RoleDefinitions} */
const ariaGraphicsRoles = [
  ['graphics-document', graphicsDocumentRole],
  ['graphics-object', graphicsObjectRole],
  ['graphics-symbol', graphicsSymbolRole]
];

export default ariaGraphicsRoles;
