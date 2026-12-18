import type * as declared from '../../src/index.js';
import aria from '../../src/ariaPropsMap.js';
import dom from '../../src/domMap.js';
import roles from '../../src/rolesMap.js';
import elementRoles from '../../src/elementRoleMap.js';
import roleElements from '../../src/roleElementMap.js';

export const source_matches_declared_types: typeof declared = {
	aria,
	dom,
	roles,
	elementRoles,
	roleElements
};
