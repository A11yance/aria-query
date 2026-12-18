import test from 'tape';

import * as index from '../../src/index.js';
import aria from '../../src/ariaPropsMap.js';
import dom from '../../src/domMap.js';
import roles from '../../src/rolesMap.js';
import elementRoles from '../../src/elementRoleMap.js';
import roleElements from '../../src/roleElementMap.js';

test('index', (t) => {
  const expected = { aria, dom, roles, elementRoles, roleElements };
  t.deepEqual(Object.keys(index).sort(), Object.keys(expected).sort(), 'exports each map');
  for (const [name, map] of Object.entries(expected)) {
    t.equal(index[name], map, `exports ${name}`);
  }
  t.end();
});
