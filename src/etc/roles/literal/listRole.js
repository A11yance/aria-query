// Modified from https://github.com/A11yance/aria-query
/** @type {import('../../../types.js').ARIARoleDefinition} */
const listRole = {
  abstract: false,
  accessibleNameRequired: false,
  baseConcepts: [],
  childrenPresentational: false,
  nameFrom: [
    'author',
  ],
  prohibitedProps: [],
  props: {},
  relatedConcepts: [
    {
      concept: {
        name: 'menu',
      },
      module: 'HTML',
    },
    {
      concept: {
        name: 'ol',
      },
      module: 'HTML',
    },
    {
      concept: {
        name: 'ul',
      },
      module: 'HTML',
    },
  ],
  requireContextRole: [],
  requiredContextRole: [],
  requiredOwnedElements: [
    [
      'listitem',
    ],
  ],
  requiredProps: {},
  superClass: [
    [
      'roletype',
      'structure',
      'section',
    ],
  ],
};

export default listRole;
