import { readFileSync } from 'node:fs';
import process from 'node:process';

const [, newest, previous] = readFileSync('CHANGELOG.md', 'utf8').split(/^## /m);
const version = newest.slice(0, newest.indexOf('\n'));

// pnpm reuses a version that never reached the registry, which repeats its changelog section
if (previous?.startsWith(`${version}\n`)) {
	console.error(`CHANGELOG.md: ${version} was versioned but never published.`);
	console.error('Rerun the Release run that should have published it before versioning again.');
	process.exitCode = 1;
}
