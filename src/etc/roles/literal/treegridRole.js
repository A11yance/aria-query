// Modified from https://github.com/A11yance/aria-query
/** @type {import('../../../types.js').ARIARoleDefinition} */
const treegridRole = {
  abstract: false,
  accessibleNameRequired: true,
  baseConcepts: [],
  childrenPresentational: false,
  nameFrom: [
    'author',
  ],
  prohibitedProps: [],
  props: {},
  relatedConcepts: [],
  requireContextRole: [],
  requiredContextRole: [],
  requiredOwnedElements: [
    [
      'row',
    ],
    [
      'row',
      'rowgroup',
    ],
  ],
  requiredProps: {},
  superClass: [
    [
      'roletype',
      'widget',
      'composite',
      'grid',
    ],
    [
      'roletype',
      'structure',
      'section',
      'table',
      'grid',
    ],
    [
      'roletype',
      'widget',
      'composite',
      'select',
      'tree',
    ],
    [
      'roletype',
      'structure',
      'section',
      'group',
      'select',
      'tree',
    ],
  ],
};

export default treegridRole;
