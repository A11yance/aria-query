import { execFileSync } from 'node:child_process';
import { globSync, readFileSync, writeFileSync } from 'node:fs';

const repo = 'https://github.com/sveltejs/aria-query';

// pnpm copies each summary into the changelog as is, so the pr link goes in first
for (const file of globSync('.changeset/*.md')) {
	// the newest first parent commit that added the file is the merged pr
	const [sha, subject] = execFileSync(
		'git',
		['log', '-1', '--first-parent', '-m', '--diff-filter=A', '--format=%H%n%s', '--', file],
		{ encoding: 'utf8' }
	).split('\n');
	if (!sha) continue;

	const pr = /\(#(\d+)\)$|^Merge pull request #(\d+) /.exec(subject);
	const link = pr
		? `[#${pr[1] ?? pr[2]}](${repo}/pull/${pr[1] ?? pr[2]})`
		: `[\`${sha.slice(0, 7)}\`](${repo}/commit/${sha})`;

	const changeset = readFileSync(file, 'utf8');
	writeFileSync(file, changeset.replace(/^(---\n[^]*?\n---\n\s*.+)/, `$1 (${link})`));
}
