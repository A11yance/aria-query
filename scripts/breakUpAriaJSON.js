#!/usr/bin/env node

// Modified from https://github.com/A11yance/aria-query

// Generates src/etc/roles.js from scripts/roles.json. Each role's superClass is
// expanded into every chain up to the root, and props it inherits without a
// default value are dropped so that rolesMap can merge in the inherited ones.

import fs from 'node:fs';

const out_file = 'src/etc/roles.js';

// Apache-2.0 section 4(b) requires changed files to say so
const notice = '// Modified from https://github.com/A11yance/aria-query';

/** @type {Record<string, any>} */
const roles = JSON.parse(fs.readFileSync('scripts/roles.json', 'utf8'));

/** @type {Record<string, string[]>} roles are listed abstract first, then literal, DPUB and graphics */
const groups = { abstract: [], literal: [], dpub: [], graphics: [] };

for (const name of Object.keys(roles)) {
	groups[group_for(name)].push(name);
}

// All roles go in one module because loading one file per role made importing
// the package take more than twice as long
const content = [
	notice,
	"/** @type {import('../types.js').RoleDefinitions} */",
	'const roles = [',
	...Object.values(groups)
		.flat()
		.map((name) => `  [${quote(name)}, ${serialize(role_definition(name), 1)}],`),
	'];',
	'',
	'export default roles;',
	''
].join('\n');

fs.mkdirSync('src/etc', { recursive: true });
fs.writeFileSync(out_file, content);
console.log(`Wrote ${out_file}`);

/** @param {string} name */
function group_for(name) {
	if (roles[name].abstract) return 'abstract';
	if (name.startsWith('doc-')) return 'dpub';
	if (name.startsWith('graphics-')) return 'graphics';
	return 'literal';
}

/**
 * Every chain of superclasses from the root down to the role's direct parent
 * @param {string} name
 * @returns {string[][]}
 */
function superclass_chains(name) {
	/** @type {string[][]} */
	const chains = [];
	for (const parent of roles[name].superClass) {
		if (!roles[parent]) throw new Error(`Role '${name}' has unknown superclass '${parent}'`);
		const above = superclass_chains(parent);
		if (above.length === 0) chains.push([parent]);
		else for (const chain of above) chains.push([...chain, parent]);
	}
	return chains;
}

/**
 * A prop is written as `name`, or as `[name, default]` when it has a default value
 * @param {string | [string, string]} prop
 */
function prop_name(prop) {
	return Array.isArray(prop) ? prop[0] : prop;
}

/**
 * Props this role lists, with its required props merged in, minus any it
 * inherits without a default value
 * @param {string} name
 */
function own_props(name) {
	const inherited = new Set();
	for (const ancestor of new Set(superclass_chains(name).flat())) {
		for (const prop of [...roles[ancestor].props, ...roles[ancestor].requiredProps]) {
			inherited.add(prop_name(prop));
		}
	}

	const props = [...roles[name].props];
	for (const required of roles[name].requiredProps) {
		const index = props.findIndex((prop) => prop_name(prop) === prop_name(required));
		if (index === -1) props.push(required);
		else props[index] = required;
	}

	return props.filter((prop) => Array.isArray(prop) || !inherited.has(prop));
}

/** @param {Array<string | [string, string]>} props */
function to_object(props) {
	return Object.fromEntries(props.map((prop) => (Array.isArray(prop) ? prop : [prop, null])));
}

/** @param {string} name */
function role_definition(name) {
	/** @type {Record<string, any>} */
	const definition = {
		...roles[name],
		props: to_object(own_props(name)),
		requiredProps: to_object(roles[name].requiredProps),
		superClass: superclass_chains(name),
		// Deprecated aliases, kept so existing consumers keep working
		requireContextRole: roles[name].requiredContextRole,
		baseConcepts: []
	};

	return Object.fromEntries(
		Object.keys(definition)
			.sort()
			.map((key) => [key, definition[key]])
	);
}

/**
 * Prints a value as a JavaScript literal, two spaces per level with trailing
 * commas. Duplicate and null array items are left out.
 * @param {unknown} value
 * @param {number} depth
 * @returns {string}
 */
function serialize(value, depth) {
	const indent = '  '.repeat(depth + 1);
	const close = '  '.repeat(depth);

	if (Array.isArray(value)) {
		const items = [...new Set(value)].filter((item) => item != null);
		if (items.length === 0) return '[]';
		return `[\n${items.map((item) => `${indent}${serialize(item, depth + 1)},`).join('\n')}\n${close}]`;
	}

	if (value !== null && typeof value === 'object') {
		const keys = Object.keys(value);
		if (keys.length === 0) return '{}';
		const lines = keys.map((key) => {
			const printed = /^[A-Za-z_$][\w$]*$/.test(key) ? key : quote(key);
			return `${indent}${printed}: ${serialize(/** @type {any} */ (value)[key], depth + 1)},`;
		});
		return `{\n${lines.join('\n')}\n${close}}`;
	}

	if (typeof value === 'string') return quote(value);
	if (typeof value === 'number' || typeof value === 'boolean') return String(value);
	return 'null';
}

/** @param {string} value */
function quote(value) {
	return `'${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
}
