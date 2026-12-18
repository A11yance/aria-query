// Modified from https://github.com/A11yance/aria-query
/** @type {import('../../../types.js').ARIARoleDefinition} */
const listitemRole = {
  abstract: false,
  accessibleNameRequired: false,
  baseConcepts: [],
  childrenPresentational: false,
  nameFrom: [
    'author',
  ],
  prohibitedProps: [],
  props: {
    'aria-level': null,
    'aria-posinset': null,
    'aria-setsize': null,
  },
  relatedConcepts: [
    {
      concept: {
        constraints: [
          'direct descendant of ol',
          'direct descendant of ul',
          'direct descendant of menu',
        ],
        name: 'li',
      },
      module: 'HTML',
    },
    {
      concept: {
        name: 'item',
      },
      module: 'XForms',
    },
  ],
  requireContextRole: [
    'directory',
    'list',
  ],
  requiredContextRole: [
    'directory',
    'list',
  ],
  requiredOwnedElements: [],
  requiredProps: {},
  superClass: [
    [
      'roletype',
      'structure',
      'section',
    ],
  ],
};

export default listitemRole;
