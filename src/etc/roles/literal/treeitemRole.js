// Modified from https://github.com/A11yance/aria-query
/** @type {import('../../../types.js').ARIARoleDefinition} */
const treeitemRole = {
  abstract: false,
  accessibleNameRequired: true,
  baseConcepts: [],
  childrenPresentational: false,
  nameFrom: [
    'author',
    'contents',
  ],
  prohibitedProps: [],
  props: {
    'aria-expanded': null,
    'aria-haspopup': null,
  },
  relatedConcepts: [],
  requireContextRole: [
    'group',
    'tree',
  ],
  requiredContextRole: [
    'group',
    'tree',
  ],
  requiredOwnedElements: [],
  requiredProps: {
    'aria-selected': null,
  },
  superClass: [
    [
      'roletype',
      'structure',
      'section',
      'listitem',
    ],
    [
      'roletype',
      'widget',
      'input',
      'option',
    ],
  ],
};

export default treeitemRole;
