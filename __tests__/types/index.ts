import { expectTypeOf, test } from 'vitest';
import type * as declared from '../../src/index.js';
import aria from '../../src/ariaPropsMap.js';
import dom from '../../src/domMap.js';
import roles from '../../src/rolesMap.js';
import elementRoles from '../../src/elementRoleMap.js';
import roleElements from '../../src/roleElementMap.js';

test('the source matches the declared types', () => {
	expectTypeOf(aria).toEqualTypeOf<typeof declared.aria>();
	expectTypeOf(dom).toEqualTypeOf<typeof declared.dom>();
	expectTypeOf(roles).toEqualTypeOf<typeof declared.roles>();
	expectTypeOf(elementRoles).toEqualTypeOf<typeof declared.elementRoles>();
	expectTypeOf(roleElements).toEqualTypeOf<typeof declared.roleElements>();
});
