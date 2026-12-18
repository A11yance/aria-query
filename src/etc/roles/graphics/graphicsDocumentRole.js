// Modified from https://github.com/A11yance/aria-query
/** @type {import('../../../types.js').ARIARoleDefinition} */
const graphicsDocumentRole = {
  abstract: false,
  accessibleNameRequired: true,
  baseConcepts: [],
  childrenPresentational: false,
  nameFrom: [
    'author',
  ],
  prohibitedProps: [],
  props: {
    'aria-disabled': null,
    'aria-errormessage': null,
    'aria-expanded': null,
    'aria-haspopup': null,
    'aria-invalid': null,
  },
  relatedConcepts: [
    {
      module: 'GRAPHICS',
      concept: {
        name: 'graphics-object',
      },
    },
    {
      module: 'ARIA',
      concept: {
        name: 'img',
      },
    },
    {
      module: 'ARIA',
      concept: {
        name: 'article',
      },
    },
    {
      concept: {
        name: 'svg',
      },
      module: 'HTML',
    },
  ],
  requireContextRole: [],
  requiredContextRole: [],
  requiredOwnedElements: [],
  requiredProps: {},
  superClass: [
    [
      'roletype',
      'structure',
      'document',
    ],
  ],
};

export default graphicsDocumentRole;
