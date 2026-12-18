// Modified from https://github.com/A11yance/aria-query
import { expect, test } from 'vitest';
import roleElements from '../../src/roleElementMap.js';

const entriesList = [
	['article', [{ name: 'article' }]],
	['banner', [{ constraints: ['scoped to the body element'], name: 'header' }]],
	['blockquote', [{ name: 'blockquote' }]],
	[
		'button',
		[
			{ attributes: [{ name: 'type', value: 'button' }], name: 'input' },
			{ attributes: [{ name: 'type', value: 'image' }], name: 'input' },
			{ attributes: [{ name: 'type', value: 'reset' }], name: 'input' },
			{ attributes: [{ name: 'type', value: 'submit' }], name: 'input' },
			{ name: 'button' }
		]
	],
	['caption', [{ name: 'caption' }]],
	['cell', [{ constraints: ['ancestor table element has table role'], name: 'td' }]],
	['checkbox', [{ attributes: [{ name: 'type', value: 'checkbox' }], name: 'input' }]],
	['code', [{ name: 'code' }]],
	[
		'columnheader',
		[
			{ name: 'th' },
			{ attributes: [{ name: 'scope', value: 'col' }], name: 'th' },
			{ attributes: [{ name: 'scope', value: 'colgroup' }], name: 'th' }
		]
	],
	[
		'combobox',
		[
			{
				attributes: [
					{ constraints: ['set'], name: 'list' },
					{ name: 'type', value: 'email' }
				],
				name: 'input'
			},
			{
				attributes: [
					{ constraints: ['set'], name: 'list' },
					{ name: 'type', value: 'search' }
				],
				name: 'input'
			},
			{
				attributes: [
					{ constraints: ['set'], name: 'list' },
					{ name: 'type', value: 'tel' }
				],
				name: 'input'
			},
			{
				attributes: [
					{ constraints: ['set'], name: 'list' },
					{ name: 'type', value: 'text' }
				],
				name: 'input'
			},
			{
				attributes: [
					{ constraints: ['set'], name: 'list' },
					{ name: 'type', value: 'url' }
				],
				name: 'input'
			},
			{
				attributes: [
					{ constraints: ['set'], name: 'list' },
					{ name: 'type', value: 'url' }
				],
				name: 'input'
			},
			{
				attributes: [
					{ constraints: ['undefined'], name: 'multiple' },
					{ constraints: ['undefined'], name: 'size' }
				],
				constraints: [
					'the multiple attribute is not set and the size attribute does not have a value greater than 1'
				],
				name: 'select'
			}
		]
	],
	[
		'complementary',
		[
			{ constraints: ['scoped to the body element', 'scoped to the main element'], name: 'aside' },
			{
				attributes: [{ constraints: ['set'], name: 'aria-label' }],
				constraints: [
					'scoped to a sectioning content element',
					'scoped to a sectioning root element other than body'
				],
				name: 'aside'
			},
			{
				attributes: [{ constraints: ['set'], name: 'aria-labelledby' }],
				constraints: [
					'scoped to a sectioning content element',
					'scoped to a sectioning root element other than body'
				],
				name: 'aside'
			}
		]
	],
	['contentinfo', [{ constraints: ['scoped to the body element'], name: 'footer' }]],
	['definition', [{ name: 'dd' }]],
	['deletion', [{ name: 'del' }, { name: 's' }]],
	['dialog', [{ name: 'dialog' }]],
	['document', [{ name: 'html' }]],
	['emphasis', [{ name: 'em' }]],
	['figure', [{ name: 'figure' }]],
	[
		'form',
		[
			{ attributes: [{ constraints: ['set'], name: 'aria-label' }], name: 'form' },
			{ attributes: [{ constraints: ['set'], name: 'aria-labelledby' }], name: 'form' },
			{ attributes: [{ constraints: ['set'], name: 'name' }], name: 'form' }
		]
	],
	[
		'generic',
		[
			{ name: 'a' },
			{ name: 'area' },
			{ name: 'aside' },
			{ name: 'b' },
			{ name: 'bdo' },
			{ name: 'body' },
			{ name: 'data' },
			{ name: 'div' },
			{
				constraints: [
					'scoped to the main element',
					'scoped to a sectioning content element',
					'scoped to a sectioning root element other than body'
				],
				name: 'footer'
			},
			{
				constraints: [
					'scoped to the main element',
					'scoped to a sectioning content element',
					'scoped to a sectioning root element other than body'
				],
				name: 'header'
			},
			{ name: 'i' },
			{ name: 'pre' },
			{ name: 'q' },
			{ name: 'samp' },
			{ name: 'section' },
			{ name: 'small' },
			{ name: 'span' },
			{ name: 'u' }
		]
	],
	[
		'gridcell',
		[
			{
				constraints: [
					'ancestor table element has grid role',
					'ancestor table element has treegrid role'
				],
				name: 'td'
			}
		]
	],
	[
		'group',
		[
			{ name: 'address' },
			{ name: 'details' },
			{ name: 'fieldset' },
			{ name: 'hgroup' },
			{ name: 'optgroup' }
		]
	],
	[
		'heading',
		[{ name: 'h1' }, { name: 'h2' }, { name: 'h3' }, { name: 'h4' }, { name: 'h5' }, { name: 'h6' }]
	],
	[
		'img',
		[
			{ attributes: [{ constraints: ['set'], name: 'alt' }], name: 'img' },
			{ attributes: [{ constraints: ['undefined'], name: 'alt' }], name: 'img' }
		]
	],
	['insertion', [{ name: 'ins' }]],
	[
		'link',
		[
			{ attributes: [{ constraints: ['set'], name: 'href' }], name: 'a' },
			{ attributes: [{ constraints: ['set'], name: 'href' }], name: 'area' }
		]
	],
	['list', [{ name: 'menu' }, { name: 'ol' }, { name: 'ul' }]],
	[
		'listbox',
		[
			{
				attributes: [{ constraints: ['>1'], name: 'size' }],
				constraints: ['the size attribute value is greater than 1'],
				name: 'select'
			},
			{ attributes: [{ name: 'multiple' }], name: 'select' },
			{ name: 'datalist' }
		]
	],
	[
		'listitem',
		[
			{
				constraints: [
					'direct descendant of ol',
					'direct descendant of ul',
					'direct descendant of menu'
				],
				name: 'li'
			}
		]
	],
	['main', [{ name: 'main' }]],
	['mark', [{ name: 'mark' }]],
	['math', [{ name: 'math' }]],
	['meter', [{ name: 'meter' }]],
	['navigation', [{ name: 'nav' }]],
	['option', [{ name: 'option' }]],
	['paragraph', [{ name: 'p' }]],
	['presentation', [{ attributes: [{ name: 'alt', value: '' }], name: 'img' }]],
	['progressbar', [{ name: 'progress' }]],
	['radio', [{ attributes: [{ name: 'type', value: 'radio' }], name: 'input' }]],
	[
		'region',
		[
			{ attributes: [{ constraints: ['set'], name: 'aria-label' }], name: 'section' },
			{ attributes: [{ constraints: ['set'], name: 'aria-labelledby' }], name: 'section' }
		]
	],
	['row', [{ name: 'tr' }]],
	['rowgroup', [{ name: 'tbody' }, { name: 'tfoot' }, { name: 'thead' }]],
	[
		'rowheader',
		[
			{ attributes: [{ name: 'scope', value: 'row' }], name: 'th' },
			{ attributes: [{ name: 'scope', value: 'rowgroup' }], name: 'th' }
		]
	],
	['search', [{ name: 'search' }]],
	[
		'searchbox',
		[
			{
				attributes: [
					{ constraints: ['undefined'], name: 'list' },
					{ name: 'type', value: 'search' }
				],
				constraints: ['the list attribute is not set'],
				name: 'input'
			}
		]
	],
	['separator', [{ name: 'hr' }]],
	['slider', [{ attributes: [{ name: 'type', value: 'range' }], name: 'input' }]],
	['spinbutton', [{ attributes: [{ name: 'type', value: 'number' }], name: 'input' }]],
	['status', [{ name: 'output' }]],
	['strong', [{ name: 'strong' }]],
	['subscript', [{ name: 'sub' }]],
	['superscript', [{ name: 'sup' }]],
	['graphics-document', [{ name: 'svg' }]],
	['table', [{ name: 'table' }]],
	['term', [{ name: 'dfn' }, { name: 'dt' }]],
	[
		'textbox',
		[
			{
				attributes: [
					{ constraints: ['undefined'], name: 'type' },
					{ constraints: ['undefined'], name: 'list' }
				],
				constraints: ['the list attribute is not set'],
				name: 'input'
			},
			{
				attributes: [
					{ constraints: ['undefined'], name: 'list' },
					{ name: 'type', value: 'email' }
				],
				constraints: ['the list attribute is not set'],
				name: 'input'
			},
			{
				attributes: [
					{ constraints: ['undefined'], name: 'list' },
					{ name: 'type', value: 'tel' }
				],
				constraints: ['the list attribute is not set'],
				name: 'input'
			},
			{
				attributes: [
					{ constraints: ['undefined'], name: 'list' },
					{ name: 'type', value: 'text' }
				],
				constraints: ['the list attribute is not set'],
				name: 'input'
			},
			{
				attributes: [
					{ constraints: ['undefined'], name: 'list' },
					{ name: 'type', value: 'url' }
				],
				constraints: ['the list attribute is not set'],
				name: 'input'
			},
			{ name: 'textarea' }
		]
	],
	['time', [{ name: 'time' }]]
];

test('entries, in any order', () => {
	expect(roleElements.entries()).toHaveLength(entriesList.length);
	expect(roleElements.entries()).toEqual(expect.arrayContaining(entriesList));
});

test('unknown roles', () => {
	// @ts-expect-error not an ARIA role
	expect(roleElements.get('fake role')).toBeUndefined();
	// @ts-expect-error not an ARIA role
	expect(roleElements.has('fake role')).toBe(false);
});
