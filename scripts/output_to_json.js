#!/usr/bin/env node

// Modified from https://github.com/A11yance/aria-query

import process from 'node:process';
import { program } from 'commander';

program
	.version('0.7.0')
	.option('--ariaprops', 'output ARIA property definitions')
	.option('--dom', 'output DOM')
	.option('--elementrole', 'output element to role relationships')
	.option('--roleelement', 'output role to element relationships')
	.option('--roles', 'output roles')
	.parse(process.argv);

const options = program.opts();

const output = Object.create(null);

if (options.ariaprops) {
	output['ariaprops'] = [...(await import('../src/ariaPropsMap.js')).default];
}
if (options.dom) {
	output['dom'] = [...(await import('../src/domMap.js')).default];
}
if (options.elementrole) {
	const elementRole = [...(await import('../src/elementRoleMap.js')).default];
	const elementRoleConverted = [];
	for (const [key, value] of elementRole) {
		elementRoleConverted.push([key, [...value]]);
	}
	output['elementrole'] = elementRoleConverted;
}
if (options.roleelement) {
	const roleElement = [...(await import('../src/roleElementMap.js')).default];
	const roleElementConverted = Object.create(null);
	for (const [key, value] of roleElement) {
		roleElementConverted[key] = [...value];
	}
	output['roleelement'] = roleElementConverted;
}
if (options.roles) {
	output['roles'] = [...(await import('../src/rolesMap.js')).default];
}

if (Object.keys(output).length) {
	process.stdout.write(JSON.stringify(output, null, ' '));
}
