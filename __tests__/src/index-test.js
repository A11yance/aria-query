import { describe, expect, test } from 'vitest';
import * as index from '../../src/index.js';
import aria from '../../src/ariaPropsMap.js';
import dom from '../../src/domMap.js';
import roles from '../../src/rolesMap.js';
import elementRoles from '../../src/elementRoleMap.js';
import roleElements from '../../src/roleElementMap.js';

test('exports each map', () => {
	expect(Object.keys(index).sort()).toEqual([
		'aria',
		'dom',
		'elementRoles',
		'roleElements',
		'roles'
	]);
	expect(index.aria).toBe(aria);
	expect(index.dom).toBe(dom);
	expect(index.roles).toBe(roles);
	expect(index.elementRoles).toBe(elementRoles);
	expect(index.roleElements).toBe(roleElements);
});

describe.each(Object.entries(index))('%s', (_, m) => {
	const map = /** @type {import('../../src/types.js').QueryMap<unknown, unknown>} */ (m);
	const entries = map.entries();

	test('keys, values, iteration and forEach match entries', () => {
		expect(map.keys()).toEqual(entries.map(([key]) => key));
		expect(map.values()).toEqual(entries.map(([, value]) => value));
		expect([...map]).toEqual(entries);

		/** @type {typeof entries} */
		const seen = [];
		map.forEach((value, key) => seen.push([key, value]));
		expect(seen).toEqual(entries);
	});

	test('has finds every key, even through an equal copy of it', () => {
		for (const [key] of entries) {
			expect(map.has(structuredClone(key))).toBe(true);
		}
	});

	test('spreading into an object does not copy the iterator', () => {
		expect(Object.getOwnPropertySymbols({ ...map })).toEqual([]);
	});
});
