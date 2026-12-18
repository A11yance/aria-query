# @sveltejs/aria-query

Programmatic access to the [WAI-ARIA 1.2 Roles Model](https://www.w3.org/TR/wai-aria-1.2/#roles).
This package tracks the W3C Recommendation (last update: 6 June 2023).

## Installation

```bash
npm install @sveltejs/aria-query
```

It needs Node 18 or later.

## Usage

The package exports five maps:

```js
import { aria, dom, roles, elementRoles, roleElements } from '@sveltejs/aria-query';
```

Each map has the same read-only interface, typed in `src/types.d.ts`:

```ts
interface QueryMap<K, V> {
  entries(): Array<[K, V]>;
  forEach(fn: (value: V, key: K, entries: Array<[K, V]>) => void, thisArg?: any): void;
  get(key: K): V | undefined;
  has(key: K): boolean;
  keys(): K[];
  values(): V[];
  [Symbol.iterator](): Iterator<[K, V]>;
}
```

### `roles`

Role names mapped to their definitions. Props inherited from superclasses are included.

```js
roles.get('alert');
// {
//   abstract: false,
//   accessibleNameRequired: false,
//   childrenPresentational: false,
//   nameFrom: ['author'],
//   prohibitedProps: [],
//   props: { 'aria-atomic': 'true', 'aria-live': 'assertive', 'aria-busy': null, ... },
//   relatedConcepts: [{ concept: { name: 'alert' }, module: 'XForms' }],
//   requiredContextRole: [],
//   requiredOwnedElements: [],
//   requiredProps: {},
//   superClass: [['roletype', 'structure', 'section']],
//   ...
// }
```

### `elementRoles`

HTML concepts mapped to the roles they have. A concept is an object with the element's `name` and, where the role depends on them, its `attributes` and `constraints`. `get` compares concepts by value, so you can pass a new object:

```js
elementRoles.get({ name: 'td' }); // ['cell']
elementRoles.get({ name: 'input', attributes: [{ name: 'type', value: 'checkbox' }] }); // ['checkbox']
```

### `roleElements`

Roles mapped to the HTML concepts that have them:

```js
roleElements.get('button');
// [
//   { name: 'input', attributes: [{ name: 'type', value: 'button' }] },
//   { name: 'input', attributes: [{ name: 'type', value: 'image' }] },
//   { name: 'input', attributes: [{ name: 'type', value: 'reset' }] },
//   { name: 'input', attributes: [{ name: 'type', value: 'submit' }] },
//   { name: 'button' }
// ]
```

### `aria`

ARIA states and properties mapped to their value types:

```js
aria.get('aria-label'); // { type: 'string' }
aria.get('aria-live'); // { type: 'token', values: ['assertive', 'off', 'polite'] }
```

### `dom`

HTML element names mapped to whether they are reserved, meaning ARIA roles and attributes on them have no effect:

```js
dom.get('a'); // { reserved: false }
dom.get('meta'); // { reserved: true }
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Acknowledgments

We want to thank [J. Renée Beach](https://github.com/jessebeach) and the other [contributors](https://github.com/A11yance/aria-query/graphs/contributors) for their original work on [`aria-query`](https://github.com/A11yance/aria-query), which this package is forked from.

This fork modifies the original: the source is plain JavaScript with JSDoc types instead of Flow, and the package ships as ESM only, with no build step. Files changed from the original say so in their first comment.

## License

Copyright (c) 2021 A11yance

Copyright (c) 2026 The Svelte Team
