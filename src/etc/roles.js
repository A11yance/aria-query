// Modified from https://github.com/A11yance/aria-query
/** @type {import('../types.js').RoleDefinitions} */
const roles = [
  ['command', {
    abstract: true,
    accessibleNameRequired: false,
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
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'widget',
      ],
    ],
  }],
  ['composite', {
    abstract: true,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {
      'aria-activedescendant': null,
      'aria-disabled': null,
    },
    relatedConcepts: [],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'widget',
      ],
    ],
  }],
  ['input', {
    abstract: true,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {
      'aria-disabled': null,
    },
    relatedConcepts: [
      {
        concept: {
          name: 'input',
        },
        module: 'XForms',
      },
    ],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'widget',
      ],
    ],
  }],
  ['landmark', {
    abstract: true,
    accessibleNameRequired: false,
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
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'structure',
        'section',
      ],
    ],
  }],
  ['range', {
    abstract: true,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {
      'aria-valuemax': null,
      'aria-valuemin': null,
      'aria-valuenow': null,
    },
    relatedConcepts: [],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'structure',
      ],
    ],
  }],
  ['roletype', {
    abstract: true,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [],
    prohibitedProps: [],
    props: {
      'aria-atomic': null,
      'aria-busy': null,
      'aria-controls': null,
      'aria-current': null,
      'aria-describedby': null,
      'aria-details': null,
      'aria-dropeffect': null,
      'aria-flowto': null,
      'aria-grabbed': null,
      'aria-hidden': null,
      'aria-keyshortcuts': null,
      'aria-label': null,
      'aria-labelledby': null,
      'aria-live': null,
      'aria-owns': null,
      'aria-relevant': null,
      'aria-roledescription': null,
    },
    relatedConcepts: [
      {
        concept: {
          name: 'role',
        },
        module: 'XHTML',
      },
      {
        concept: {
          name: 'type',
        },
        module: 'Dublin Core',
      },
    ],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [],
  }],
  ['section', {
    abstract: true,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [],
    prohibitedProps: [],
    props: {},
    relatedConcepts: [
      {
        concept: {
          name: 'frontmatter',
        },
        module: 'DTB',
      },
      {
        concept: {
          name: 'level',
        },
        module: 'DTB',
      },
      {
        concept: {
          name: 'level',
        },
        module: 'SMIL',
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
      ],
    ],
  }],
  ['sectionhead', {
    abstract: true,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
      'contents',
    ],
    prohibitedProps: [],
    props: {},
    relatedConcepts: [],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'structure',
      ],
    ],
  }],
  ['select', {
    abstract: true,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {
      'aria-orientation': null,
    },
    relatedConcepts: [],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'widget',
        'composite',
      ],
      [
        'roletype',
        'structure',
        'section',
        'group',
      ],
    ],
  }],
  ['structure', {
    abstract: true,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [],
    prohibitedProps: [],
    props: {},
    relatedConcepts: [],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
      ],
    ],
  }],
  ['widget', {
    abstract: true,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [],
    prohibitedProps: [],
    props: {},
    relatedConcepts: [],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
      ],
    ],
  }],
  ['window', {
    abstract: true,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {
      'aria-modal': null,
    },
    relatedConcepts: [],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
      ],
    ],
  }],
  ['alert', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {
      'aria-atomic': 'true',
      'aria-live': 'assertive',
    },
    relatedConcepts: [
      {
        concept: {
          name: 'alert',
        },
        module: 'XForms',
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
        'section',
      ],
    ],
  }],
  ['alertdialog', {
    abstract: false,
    accessibleNameRequired: true,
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
          name: 'alert',
        },
        module: 'XForms',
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
        'section',
        'alert',
      ],
      [
        'roletype',
        'window',
        'dialog',
      ],
    ],
  }],
  ['application', {
    abstract: false,
    accessibleNameRequired: true,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {
      'aria-activedescendant': null,
      'aria-disabled': null,
      'aria-errormessage': null,
      'aria-expanded': null,
      'aria-haspopup': null,
      'aria-invalid': null,
    },
    relatedConcepts: [
      {
        concept: {
          name: 'Device Independence Delivery Unit',
        },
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
      ],
    ],
  }],
  ['article', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {
      'aria-posinset': null,
      'aria-setsize': null,
    },
    relatedConcepts: [
      {
        concept: {
          name: 'article',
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
  }],
  ['banner', {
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
          constraints: [
            'scoped to the body element',
          ],
          name: 'header',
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
        'section',
        'landmark',
      ],
    ],
  }],
  ['blockquote', {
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
          name: 'blockquote',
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
        'section',
      ],
    ],
  }],
  ['button', {
    abstract: false,
    accessibleNameRequired: true,
    baseConcepts: [],
    childrenPresentational: true,
    nameFrom: [
      'author',
      'contents',
    ],
    prohibitedProps: [],
    props: {
      'aria-disabled': null,
      'aria-expanded': null,
      'aria-haspopup': null,
      'aria-pressed': null,
    },
    relatedConcepts: [
      {
        concept: {
          attributes: [
            {
              name: 'type',
              value: 'button',
            },
          ],
          name: 'input',
        },
        module: 'HTML',
      },
      {
        concept: {
          attributes: [
            {
              name: 'type',
              value: 'image',
            },
          ],
          name: 'input',
        },
        module: 'HTML',
      },
      {
        concept: {
          attributes: [
            {
              name: 'type',
              value: 'reset',
            },
          ],
          name: 'input',
        },
        module: 'HTML',
      },
      {
        concept: {
          attributes: [
            {
              name: 'type',
              value: 'submit',
            },
          ],
          name: 'input',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'button',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'trigger',
        },
        module: 'XForms',
      },
    ],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'widget',
        'command',
      ],
    ],
  }],
  ['caption', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'prohibited',
    ],
    prohibitedProps: [
      'aria-label',
      'aria-labelledby',
    ],
    props: {},
    relatedConcepts: [
      {
        concept: {
          name: 'caption',
        },
        module: 'HTML',
      },
    ],
    requireContextRole: [
      'figure',
      'grid',
      'table',
    ],
    requiredContextRole: [
      'figure',
      'grid',
      'table',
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
  }],
  ['cell', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
      'contents',
    ],
    prohibitedProps: [],
    props: {
      'aria-colindex': null,
      'aria-colspan': null,
      'aria-rowindex': null,
      'aria-rowspan': null,
    },
    relatedConcepts: [
      {
        concept: {
          constraints: [
            'ancestor table element has table role',
          ],
          name: 'td',
        },
        module: 'HTML',
      },
    ],
    requireContextRole: [
      'row',
    ],
    requiredContextRole: [
      'row',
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
  }],
  ['checkbox', {
    abstract: false,
    accessibleNameRequired: true,
    baseConcepts: [],
    childrenPresentational: true,
    nameFrom: [
      'author',
      'contents',
    ],
    prohibitedProps: [],
    props: {
      'aria-checked': null,
      'aria-errormessage': null,
      'aria-expanded': null,
      'aria-invalid': null,
      'aria-readonly': null,
      'aria-required': null,
    },
    relatedConcepts: [
      {
        concept: {
          attributes: [
            {
              name: 'type',
              value: 'checkbox',
            },
          ],
          name: 'input',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'option',
        },
        module: 'ARIA',
      },
    ],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {
      'aria-checked': null,
    },
    superClass: [
      [
        'roletype',
        'widget',
        'input',
      ],
    ],
  }],
  ['code', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'prohibited',
    ],
    prohibitedProps: [
      'aria-label',
      'aria-labelledby',
    ],
    props: {},
    relatedConcepts: [
      {
        concept: {
          name: 'code',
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
        'section',
      ],
    ],
  }],
  ['columnheader', {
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
      'aria-sort': null,
    },
    relatedConcepts: [
      {
        concept: {
          name: 'th',
        },
        module: 'HTML',
      },
      {
        concept: {
          attributes: [
            {
              name: 'scope',
              value: 'col',
            },
          ],
          name: 'th',
        },
        module: 'HTML',
      },
      {
        concept: {
          attributes: [
            {
              name: 'scope',
              value: 'colgroup',
            },
          ],
          name: 'th',
        },
        module: 'HTML',
      },
    ],
    requireContextRole: [
      'row',
    ],
    requiredContextRole: [
      'row',
    ],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'structure',
        'section',
        'cell',
      ],
      [
        'roletype',
        'structure',
        'section',
        'cell',
        'gridcell',
      ],
      [
        'roletype',
        'widget',
        'gridcell',
      ],
      [
        'roletype',
        'structure',
        'sectionhead',
      ],
    ],
  }],
  ['combobox', {
    abstract: false,
    accessibleNameRequired: true,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {
      'aria-activedescendant': null,
      'aria-autocomplete': null,
      'aria-errormessage': null,
      'aria-invalid': null,
      'aria-readonly': null,
      'aria-required': null,
      'aria-expanded': 'false',
      'aria-haspopup': 'listbox',
    },
    relatedConcepts: [
      {
        concept: {
          attributes: [
            {
              constraints: [
                'set',
              ],
              name: 'list',
            },
            {
              name: 'type',
              value: 'email',
            },
          ],
          name: 'input',
        },
        module: 'HTML',
      },
      {
        concept: {
          attributes: [
            {
              constraints: [
                'set',
              ],
              name: 'list',
            },
            {
              name: 'type',
              value: 'search',
            },
          ],
          name: 'input',
        },
        module: 'HTML',
      },
      {
        concept: {
          attributes: [
            {
              constraints: [
                'set',
              ],
              name: 'list',
            },
            {
              name: 'type',
              value: 'tel',
            },
          ],
          name: 'input',
        },
        module: 'HTML',
      },
      {
        concept: {
          attributes: [
            {
              constraints: [
                'set',
              ],
              name: 'list',
            },
            {
              name: 'type',
              value: 'text',
            },
          ],
          name: 'input',
        },
        module: 'HTML',
      },
      {
        concept: {
          attributes: [
            {
              constraints: [
                'set',
              ],
              name: 'list',
            },
            {
              name: 'type',
              value: 'url',
            },
          ],
          name: 'input',
        },
        module: 'HTML',
      },
      {
        concept: {
          attributes: [
            {
              constraints: [
                'set',
              ],
              name: 'list',
            },
            {
              name: 'type',
              value: 'url',
            },
          ],
          name: 'input',
        },
        module: 'HTML',
      },
      {
        concept: {
          attributes: [
            {
              constraints: [
                'undefined',
              ],
              name: 'multiple',
            },
            {
              constraints: [
                'undefined',
              ],
              name: 'size',
            },
          ],
          constraints: [
            'the multiple attribute is not set and the size attribute does not have a value greater than 1',
          ],
          name: 'select',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'select',
        },
        module: 'XForms',
      },
    ],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {
      'aria-controls': null,
      'aria-expanded': 'false',
    },
    superClass: [
      [
        'roletype',
        'widget',
        'input',
      ],
    ],
  }],
  ['complementary', {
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
          constraints: [
            'scoped to the body element',
            'scoped to the main element',
          ],
          name: 'aside',
        },
        module: 'HTML',
      },
      {
        concept: {
          attributes: [
            {
              constraints: [
                'set',
              ],
              name: 'aria-label',
            },
          ],
          constraints: [
            'scoped to a sectioning content element',
            'scoped to a sectioning root element other than body',
          ],
          name: 'aside',
        },
        module: 'HTML',
      },
      {
        concept: {
          attributes: [
            {
              constraints: [
                'set',
              ],
              name: 'aria-labelledby',
            },
          ],
          constraints: [
            'scoped to a sectioning content element',
            'scoped to a sectioning root element other than body',
          ],
          name: 'aside',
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
        'section',
        'landmark',
      ],
    ],
  }],
  ['contentinfo', {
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
          constraints: [
            'scoped to the body element',
          ],
          name: 'footer',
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
        'section',
        'landmark',
      ],
    ],
  }],
  ['definition', {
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
          name: 'dd',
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
        'section',
      ],
    ],
  }],
  ['deletion', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'prohibited',
    ],
    prohibitedProps: [
      'aria-label',
      'aria-labelledby',
    ],
    props: {},
    relatedConcepts: [
      {
        concept: {
          name: 'del',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 's',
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
        'section',
      ],
    ],
  }],
  ['dialog', {
    abstract: false,
    accessibleNameRequired: true,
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
          name: 'dialog',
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
        'window',
      ],
    ],
  }],
  ['directory', {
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
        module: 'DAISY Guide',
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
        'section',
        'list',
      ],
    ],
  }],
  ['document', {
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
          name: 'Device Independence Delivery Unit',
        },
      },
      {
        concept: {
          name: 'html',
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
      ],
    ],
  }],
  ['emphasis', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'prohibited',
    ],
    prohibitedProps: [
      'aria-label',
      'aria-labelledby',
    ],
    props: {},
    relatedConcepts: [
      {
        concept: {
          name: 'em',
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
        'section',
      ],
    ],
  }],
  ['feed', {
    abstract: false,
    accessibleNameRequired: false,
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
        'article',
      ],
    ],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'structure',
        'section',
        'list',
      ],
    ],
  }],
  ['figure', {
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
          name: 'figure',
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
        'section',
      ],
    ],
  }],
  ['form', {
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
          attributes: [
            {
              constraints: [
                'set',
              ],
              name: 'aria-label',
            },
          ],
          name: 'form',
        },
        module: 'HTML',
      },
      {
        concept: {
          attributes: [
            {
              constraints: [
                'set',
              ],
              name: 'aria-labelledby',
            },
          ],
          name: 'form',
        },
        module: 'HTML',
      },
      {
        concept: {
          attributes: [
            {
              constraints: [
                'set',
              ],
              name: 'name',
            },
          ],
          name: 'form',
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
        'section',
        'landmark',
      ],
    ],
  }],
  ['generic', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'prohibited',
    ],
    prohibitedProps: [
      'aria-label',
      'aria-labelledby',
    ],
    props: {},
    relatedConcepts: [
      {
        concept: {
          name: 'a',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'area',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'aside',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'b',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'bdo',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'body',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'data',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'div',
        },
        module: 'HTML',
      },
      {
        concept: {
          constraints: [
            'scoped to the main element',
            'scoped to a sectioning content element',
            'scoped to a sectioning root element other than body',
          ],
          name: 'footer',
        },
        module: 'HTML',
      },
      {
        concept: {
          constraints: [
            'scoped to the main element',
            'scoped to a sectioning content element',
            'scoped to a sectioning root element other than body',
          ],
          name: 'header',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'i',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'pre',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'q',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'samp',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'section',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'small',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'span',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'u',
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
      ],
    ],
  }],
  ['grid', {
    abstract: false,
    accessibleNameRequired: true,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {
      'aria-multiselectable': null,
      'aria-readonly': null,
    },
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
      ],
      [
        'roletype',
        'structure',
        'section',
        'table',
      ],
    ],
  }],
  ['gridcell', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
      'contents',
    ],
    prohibitedProps: [],
    props: {
      'aria-disabled': null,
      'aria-errormessage': null,
      'aria-expanded': null,
      'aria-haspopup': null,
      'aria-invalid': null,
      'aria-readonly': null,
      'aria-required': null,
      'aria-selected': null,
    },
    relatedConcepts: [
      {
        concept: {
          constraints: [
            'ancestor table element has grid role',
            'ancestor table element has treegrid role',
          ],
          name: 'td',
        },
        module: 'HTML',
      },
    ],
    requireContextRole: [
      'row',
    ],
    requiredContextRole: [
      'row',
    ],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'structure',
        'section',
        'cell',
      ],
      [
        'roletype',
        'widget',
      ],
    ],
  }],
  ['group', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {
      'aria-activedescendant': null,
      'aria-disabled': null,
    },
    relatedConcepts: [
      {
        concept: {
          name: 'address',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'details',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'fieldset',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'hgroup',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'optgroup',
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
        'section',
      ],
    ],
  }],
  ['heading', {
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
      'aria-level': '2',
    },
    relatedConcepts: [
      {
        concept: {
          name: 'h1',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'h2',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'h3',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'h4',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'h5',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'h6',
        },
        module: 'HTML',
      },
    ],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {
      'aria-level': '2',
    },
    superClass: [
      [
        'roletype',
        'structure',
        'sectionhead',
      ],
    ],
  }],
  ['img', {
    abstract: false,
    accessibleNameRequired: true,
    baseConcepts: [],
    childrenPresentational: true,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {},
    relatedConcepts: [
      {
        concept: {
          attributes: [
            {
              constraints: [
                'set',
              ],
              name: 'alt',
            },
          ],
          name: 'img',
        },
        module: 'HTML',
      },
      {
        concept: {
          attributes: [
            {
              constraints: [
                'undefined',
              ],
              name: 'alt',
            },
          ],
          name: 'img',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'imggroup',
        },
        module: 'DTB',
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
        'section',
      ],
    ],
  }],
  ['insertion', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'prohibited',
    ],
    prohibitedProps: [
      'aria-label',
      'aria-labelledby',
    ],
    props: {},
    relatedConcepts: [
      {
        concept: {
          name: 'ins',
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
        'section',
      ],
    ],
  }],
  ['link', {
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
      'aria-disabled': null,
      'aria-expanded': null,
      'aria-haspopup': null,
    },
    relatedConcepts: [
      {
        concept: {
          attributes: [
            {
              constraints: [
                'set',
              ],
              name: 'href',
            },
          ],
          name: 'a',
        },
        module: 'HTML',
      },
      {
        concept: {
          attributes: [
            {
              constraints: [
                'set',
              ],
              name: 'href',
            },
          ],
          name: 'area',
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
        'widget',
        'command',
      ],
    ],
  }],
  ['list', {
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
  }],
  ['listbox', {
    abstract: false,
    accessibleNameRequired: true,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {
      'aria-errormessage': null,
      'aria-expanded': null,
      'aria-invalid': null,
      'aria-multiselectable': null,
      'aria-readonly': null,
      'aria-required': null,
      'aria-orientation': 'vertical',
    },
    relatedConcepts: [
      {
        concept: {
          attributes: [
            {
              constraints: [
                '>1',
              ],
              name: 'size',
            },
          ],
          constraints: [
            'the size attribute value is greater than 1',
          ],
          name: 'select',
        },
        module: 'HTML',
      },
      {
        concept: {
          attributes: [
            {
              name: 'multiple',
            },
          ],
          name: 'select',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'datalist',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'list',
        },
        module: 'ARIA',
      },
      {
        concept: {
          name: 'select',
        },
        module: 'XForms',
      },
    ],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [
      [
        'option',
        'group',
      ],
      [
        'option',
      ],
    ],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'widget',
        'composite',
        'select',
      ],
      [
        'roletype',
        'structure',
        'section',
        'group',
        'select',
      ],
    ],
  }],
  ['listitem', {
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
  }],
  ['log', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {
      'aria-live': 'polite',
    },
    relatedConcepts: [],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'structure',
        'section',
      ],
    ],
  }],
  ['main', {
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
          name: 'main',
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
        'section',
        'landmark',
      ],
    ],
  }],
  ['mark', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'prohibited',
    ],
    prohibitedProps: [],
    props: {
      'aria-braillelabel': null,
      'aria-brailleroledescription': null,
      'aria-description': null,
    },
    relatedConcepts: [
      {
        concept: {
          name: 'mark',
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
        'section',
      ],
    ],
  }],
  ['marquee', {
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
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'structure',
        'section',
      ],
    ],
  }],
  ['math', {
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
          name: 'math',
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
        'section',
      ],
    ],
  }],
  ['menu', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {
      'aria-orientation': 'vertical',
    },
    relatedConcepts: [
      {
        concept: {
          name: 'MENU',
        },
        module: 'JAPI',
      },
      {
        concept: {
          name: 'list',
        },
        module: 'ARIA',
      },
      {
        concept: {
          name: 'select',
        },
        module: 'XForms',
      },
      {
        concept: {
          name: 'sidebar',
        },
        module: 'DTB',
      },
    ],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [
      [
        'menuitem',
        'group',
      ],
      [
        'menuitemradio',
        'group',
      ],
      [
        'menuitemcheckbox',
        'group',
      ],
      [
        'menuitem',
      ],
      [
        'menuitemcheckbox',
      ],
      [
        'menuitemradio',
      ],
    ],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'widget',
        'composite',
        'select',
      ],
      [
        'roletype',
        'structure',
        'section',
        'group',
        'select',
      ],
    ],
  }],
  ['menubar', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {
      'aria-orientation': 'horizontal',
    },
    relatedConcepts: [
      {
        concept: {
          name: 'toolbar',
        },
        module: 'ARIA',
      },
    ],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [
      [
        'menuitem',
        'group',
      ],
      [
        'menuitemradio',
        'group',
      ],
      [
        'menuitemcheckbox',
        'group',
      ],
      [
        'menuitem',
      ],
      [
        'menuitemcheckbox',
      ],
      [
        'menuitemradio',
      ],
    ],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'widget',
        'composite',
        'select',
        'menu',
      ],
      [
        'roletype',
        'structure',
        'section',
        'group',
        'select',
        'menu',
      ],
    ],
  }],
  ['menuitem', {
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
      'aria-disabled': null,
      'aria-expanded': null,
      'aria-haspopup': null,
      'aria-posinset': null,
      'aria-setsize': null,
    },
    relatedConcepts: [
      {
        concept: {
          name: 'MENU_ITEM',
        },
        module: 'JAPI',
      },
      {
        concept: {
          name: 'listitem',
        },
        module: 'ARIA',
      },
      {
        concept: {
          name: 'option',
        },
        module: 'ARIA',
      },
    ],
    requireContextRole: [
      'group',
      'menu',
      'menubar',
    ],
    requiredContextRole: [
      'group',
      'menu',
      'menubar',
    ],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'widget',
        'command',
      ],
    ],
  }],
  ['menuitemcheckbox', {
    abstract: false,
    accessibleNameRequired: true,
    baseConcepts: [],
    childrenPresentational: true,
    nameFrom: [
      'author',
      'contents',
    ],
    prohibitedProps: [],
    props: {},
    relatedConcepts: [
      {
        concept: {
          name: 'menuitem',
        },
        module: 'ARIA',
      },
    ],
    requireContextRole: [
      'group',
      'menu',
      'menubar',
    ],
    requiredContextRole: [
      'group',
      'menu',
      'menubar',
    ],
    requiredOwnedElements: [],
    requiredProps: {
      'aria-checked': null,
    },
    superClass: [
      [
        'roletype',
        'widget',
        'input',
        'checkbox',
      ],
      [
        'roletype',
        'widget',
        'command',
        'menuitem',
      ],
    ],
  }],
  ['menuitemradio', {
    abstract: false,
    accessibleNameRequired: true,
    baseConcepts: [],
    childrenPresentational: true,
    nameFrom: [
      'author',
      'contents',
    ],
    prohibitedProps: [],
    props: {},
    relatedConcepts: [
      {
        concept: {
          name: 'menuitem',
        },
        module: 'ARIA',
      },
    ],
    requireContextRole: [
      'group',
      'menu',
      'menubar',
    ],
    requiredContextRole: [
      'group',
      'menu',
      'menubar',
    ],
    requiredOwnedElements: [],
    requiredProps: {
      'aria-checked': null,
    },
    superClass: [
      [
        'roletype',
        'widget',
        'input',
        'checkbox',
        'menuitemcheckbox',
      ],
      [
        'roletype',
        'widget',
        'command',
        'menuitem',
        'menuitemcheckbox',
      ],
      [
        'roletype',
        'widget',
        'input',
        'radio',
      ],
    ],
  }],
  ['meter', {
    abstract: false,
    accessibleNameRequired: true,
    baseConcepts: [],
    childrenPresentational: true,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {
      'aria-valuetext': null,
      'aria-valuemax': '100',
      'aria-valuemin': '0',
    },
    relatedConcepts: [
      {
        concept: {
          name: 'meter',
        },
        module: 'HTML',
      },
    ],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {
      'aria-valuenow': null,
    },
    superClass: [
      [
        'roletype',
        'structure',
        'range',
      ],
    ],
  }],
  ['navigation', {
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
          name: 'nav',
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
        'section',
        'landmark',
      ],
    ],
  }],
  ['none', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [],
    prohibitedProps: [],
    props: {},
    relatedConcepts: [],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [],
  }],
  ['note', {
    abstract: false,
    accessibleNameRequired: false,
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
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'structure',
        'section',
      ],
    ],
  }],
  ['option', {
    abstract: false,
    accessibleNameRequired: true,
    baseConcepts: [],
    childrenPresentational: true,
    nameFrom: [
      'author',
      'contents',
    ],
    prohibitedProps: [],
    props: {
      'aria-checked': null,
      'aria-posinset': null,
      'aria-setsize': null,
      'aria-selected': 'false',
    },
    relatedConcepts: [
      {
        concept: {
          name: 'item',
        },
        module: 'XForms',
      },
      {
        concept: {
          name: 'listitem',
        },
        module: 'ARIA',
      },
      {
        concept: {
          name: 'option',
        },
        module: 'HTML',
      },
    ],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {
      'aria-selected': 'false',
    },
    superClass: [
      [
        'roletype',
        'widget',
        'input',
      ],
    ],
  }],
  ['paragraph', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'prohibited',
    ],
    prohibitedProps: [
      'aria-label',
      'aria-labelledby',
    ],
    props: {},
    relatedConcepts: [
      {
        concept: {
          name: 'p',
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
        'section',
      ],
    ],
  }],
  ['presentation', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'prohibited',
    ],
    prohibitedProps: [
      'aria-label',
      'aria-labelledby',
    ],
    props: {},
    relatedConcepts: [
      {
        concept: {
          attributes: [
            {
              name: 'alt',
              value: '',
            },
          ],
          name: 'img',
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
      ],
    ],
  }],
  ['progressbar', {
    abstract: false,
    accessibleNameRequired: true,
    baseConcepts: [],
    childrenPresentational: true,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {
      'aria-valuetext': null,
    },
    relatedConcepts: [
      {
        concept: {
          name: 'progress',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'status',
        },
        module: 'ARIA',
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
        'range',
      ],
      [
        'roletype',
        'widget',
      ],
    ],
  }],
  ['radio', {
    abstract: false,
    accessibleNameRequired: true,
    baseConcepts: [],
    childrenPresentational: true,
    nameFrom: [
      'author',
      'contents',
    ],
    prohibitedProps: [],
    props: {
      'aria-checked': null,
      'aria-posinset': null,
      'aria-setsize': null,
    },
    relatedConcepts: [
      {
        concept: {
          attributes: [
            {
              name: 'type',
              value: 'radio',
            },
          ],
          name: 'input',
        },
        module: 'HTML',
      },
    ],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {
      'aria-checked': null,
    },
    superClass: [
      [
        'roletype',
        'widget',
        'input',
      ],
    ],
  }],
  ['radiogroup', {
    abstract: false,
    accessibleNameRequired: true,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {
      'aria-errormessage': null,
      'aria-invalid': null,
      'aria-readonly': null,
      'aria-required': null,
    },
    relatedConcepts: [
      {
        concept: {
          name: 'list',
        },
        module: 'ARIA',
      },
    ],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [
      [
        'radio',
      ],
    ],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'widget',
        'composite',
        'select',
      ],
      [
        'roletype',
        'structure',
        'section',
        'group',
        'select',
      ],
    ],
  }],
  ['region', {
    abstract: false,
    accessibleNameRequired: true,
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
          attributes: [
            {
              constraints: [
                'set',
              ],
              name: 'aria-label',
            },
          ],
          name: 'section',
        },
        module: 'HTML',
      },
      {
        concept: {
          attributes: [
            {
              constraints: [
                'set',
              ],
              name: 'aria-labelledby',
            },
          ],
          name: 'section',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'Device Independence Glossart perceivable unit',
        },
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
        'section',
        'landmark',
      ],
    ],
  }],
  ['row', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
      'contents',
    ],
    prohibitedProps: [],
    props: {
      'aria-colindex': null,
      'aria-expanded': null,
      'aria-level': null,
      'aria-posinset': null,
      'aria-rowindex': null,
      'aria-selected': null,
      'aria-setsize': null,
    },
    relatedConcepts: [
      {
        concept: {
          name: 'tr',
        },
        module: 'HTML',
      },
    ],
    requireContextRole: [
      'grid',
      'rowgroup',
      'table',
      'treegrid',
    ],
    requiredContextRole: [
      'grid',
      'rowgroup',
      'table',
      'treegrid',
    ],
    requiredOwnedElements: [
      [
        'cell',
      ],
      [
        'columnheader',
      ],
      [
        'gridcell',
      ],
      [
        'rowheader',
      ],
    ],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'structure',
        'section',
        'group',
      ],
      [
        'roletype',
        'widget',
      ],
    ],
  }],
  ['rowgroup', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
      'contents',
    ],
    prohibitedProps: [],
    props: {},
    relatedConcepts: [
      {
        concept: {
          name: 'tbody',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'tfoot',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'thead',
        },
        module: 'HTML',
      },
    ],
    requireContextRole: [
      'grid',
      'table',
      'treegrid',
    ],
    requiredContextRole: [
      'grid',
      'table',
      'treegrid',
    ],
    requiredOwnedElements: [
      [
        'row',
      ],
    ],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'structure',
      ],
    ],
  }],
  ['rowheader', {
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
      'aria-sort': null,
    },
    relatedConcepts: [
      {
        concept: {
          attributes: [
            {
              name: 'scope',
              value: 'row',
            },
          ],
          name: 'th',
        },
        module: 'HTML',
      },
      {
        concept: {
          attributes: [
            {
              name: 'scope',
              value: 'rowgroup',
            },
          ],
          name: 'th',
        },
        module: 'HTML',
      },
    ],
    requireContextRole: [
      'row',
      'rowgroup',
    ],
    requiredContextRole: [
      'row',
      'rowgroup',
    ],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'structure',
        'section',
        'cell',
      ],
      [
        'roletype',
        'structure',
        'section',
        'cell',
        'gridcell',
      ],
      [
        'roletype',
        'widget',
        'gridcell',
      ],
      [
        'roletype',
        'structure',
        'sectionhead',
      ],
    ],
  }],
  ['scrollbar', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: true,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {
      'aria-disabled': null,
      'aria-valuetext': null,
      'aria-orientation': 'vertical',
      'aria-valuemax': '100',
      'aria-valuemin': '0',
    },
    relatedConcepts: [],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {
      'aria-controls': null,
      'aria-valuenow': null,
    },
    superClass: [
      [
        'roletype',
        'structure',
        'range',
      ],
      [
        'roletype',
        'widget',
      ],
    ],
  }],
  ['search', {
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
          name: 'search',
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
        'section',
        'landmark',
      ],
    ],
  }],
  ['searchbox', {
    abstract: false,
    accessibleNameRequired: true,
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
          attributes: [
            {
              constraints: [
                'undefined',
              ],
              name: 'list',
            },
            {
              name: 'type',
              value: 'search',
            },
          ],
          constraints: [
            'the list attribute is not set',
          ],
          name: 'input',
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
        'widget',
        'input',
        'textbox',
      ],
    ],
  }],
  ['separator', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: true,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {
      'aria-disabled': null,
      'aria-orientation': 'horizontal',
      'aria-valuemax': '100',
      'aria-valuemin': '0',
      'aria-valuenow': null,
      'aria-valuetext': null,
    },
    relatedConcepts: [
      {
        concept: {
          name: 'hr',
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
      ],
    ],
  }],
  ['slider', {
    abstract: false,
    accessibleNameRequired: true,
    baseConcepts: [],
    childrenPresentational: true,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {
      'aria-errormessage': null,
      'aria-haspopup': null,
      'aria-invalid': null,
      'aria-readonly': null,
      'aria-valuetext': null,
      'aria-orientation': 'horizontal',
      'aria-valuemax': '100',
      'aria-valuemin': '0',
    },
    relatedConcepts: [
      {
        concept: {
          attributes: [
            {
              name: 'type',
              value: 'range',
            },
          ],
          name: 'input',
        },
        module: 'HTML',
      },
    ],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {
      'aria-valuenow': null,
    },
    superClass: [
      [
        'roletype',
        'widget',
        'input',
      ],
      [
        'roletype',
        'structure',
        'range',
      ],
    ],
  }],
  ['spinbutton', {
    abstract: false,
    accessibleNameRequired: true,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {
      'aria-errormessage': null,
      'aria-invalid': null,
      'aria-readonly': null,
      'aria-required': null,
      'aria-valuetext': null,
      'aria-valuenow': '0',
    },
    relatedConcepts: [
      {
        concept: {
          attributes: [
            {
              name: 'type',
              value: 'number',
            },
          ],
          name: 'input',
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
        'widget',
        'composite',
      ],
      [
        'roletype',
        'widget',
        'input',
      ],
      [
        'roletype',
        'structure',
        'range',
      ],
    ],
  }],
  ['status', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {
      'aria-atomic': 'true',
      'aria-live': 'polite',
    },
    relatedConcepts: [
      {
        concept: {
          name: 'output',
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
        'section',
      ],
    ],
  }],
  ['strong', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'prohibited',
    ],
    prohibitedProps: [
      'aria-label',
      'aria-labelledby',
    ],
    props: {},
    relatedConcepts: [
      {
        concept: {
          name: 'strong',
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
        'section',
      ],
    ],
  }],
  ['subscript', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'prohibited',
    ],
    prohibitedProps: [
      'aria-label',
      'aria-labelledby',
    ],
    props: {},
    relatedConcepts: [
      {
        concept: {
          name: 'sub',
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
        'section',
      ],
    ],
  }],
  ['superscript', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'prohibited',
    ],
    prohibitedProps: [
      'aria-label',
      'aria-labelledby',
    ],
    props: {},
    relatedConcepts: [
      {
        concept: {
          name: 'sup',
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
        'section',
      ],
    ],
  }],
  ['switch', {
    abstract: false,
    accessibleNameRequired: true,
    baseConcepts: [],
    childrenPresentational: true,
    nameFrom: [
      'author',
      'contents',
    ],
    prohibitedProps: [],
    props: {},
    relatedConcepts: [
      {
        concept: {
          name: 'button',
        },
        module: 'ARIA',
      },
    ],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {
      'aria-checked': null,
    },
    superClass: [
      [
        'roletype',
        'widget',
        'input',
        'checkbox',
      ],
    ],
  }],
  ['tab', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: true,
    nameFrom: [
      'author',
      'contents',
    ],
    prohibitedProps: [],
    props: {
      'aria-disabled': null,
      'aria-expanded': null,
      'aria-haspopup': null,
      'aria-posinset': null,
      'aria-setsize': null,
      'aria-selected': 'false',
    },
    relatedConcepts: [],
    requireContextRole: [
      'tablist',
    ],
    requiredContextRole: [
      'tablist',
    ],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'structure',
        'sectionhead',
      ],
      [
        'roletype',
        'widget',
      ],
    ],
  }],
  ['table', {
    abstract: false,
    accessibleNameRequired: true,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {
      'aria-colcount': null,
      'aria-rowcount': null,
    },
    relatedConcepts: [
      {
        concept: {
          name: 'table',
        },
        module: 'HTML',
      },
    ],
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
        'structure',
        'section',
      ],
    ],
  }],
  ['tablist', {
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
      'aria-multiselectable': null,
      'aria-orientation': 'horizontal',
    },
    relatedConcepts: [
      {
        module: 'DAISY',
        concept: {
          name: 'guide',
        },
      },
    ],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [
      [
        'tab',
      ],
    ],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'widget',
        'composite',
      ],
    ],
  }],
  ['tabpanel', {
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
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'structure',
        'section',
      ],
    ],
  }],
  ['term', {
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
          name: 'dfn',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'dt',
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
        'section',
      ],
    ],
  }],
  ['textbox', {
    abstract: false,
    accessibleNameRequired: true,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {
      'aria-activedescendant': null,
      'aria-autocomplete': null,
      'aria-errormessage': null,
      'aria-haspopup': null,
      'aria-invalid': null,
      'aria-multiline': null,
      'aria-placeholder': null,
      'aria-readonly': null,
      'aria-required': null,
    },
    relatedConcepts: [
      {
        concept: {
          attributes: [
            {
              constraints: [
                'undefined',
              ],
              name: 'type',
            },
            {
              constraints: [
                'undefined',
              ],
              name: 'list',
            },
          ],
          constraints: [
            'the list attribute is not set',
          ],
          name: 'input',
        },
        module: 'HTML',
      },
      {
        concept: {
          attributes: [
            {
              constraints: [
                'undefined',
              ],
              name: 'list',
            },
            {
              name: 'type',
              value: 'email',
            },
          ],
          constraints: [
            'the list attribute is not set',
          ],
          name: 'input',
        },
        module: 'HTML',
      },
      {
        concept: {
          attributes: [
            {
              constraints: [
                'undefined',
              ],
              name: 'list',
            },
            {
              name: 'type',
              value: 'tel',
            },
          ],
          constraints: [
            'the list attribute is not set',
          ],
          name: 'input',
        },
        module: 'HTML',
      },
      {
        concept: {
          attributes: [
            {
              constraints: [
                'undefined',
              ],
              name: 'list',
            },
            {
              name: 'type',
              value: 'text',
            },
          ],
          constraints: [
            'the list attribute is not set',
          ],
          name: 'input',
        },
        module: 'HTML',
      },
      {
        concept: {
          attributes: [
            {
              constraints: [
                'undefined',
              ],
              name: 'list',
            },
            {
              name: 'type',
              value: 'url',
            },
          ],
          constraints: [
            'the list attribute is not set',
          ],
          name: 'input',
        },
        module: 'HTML',
      },
      {
        concept: {
          name: 'input',
        },
        module: 'XForms',
      },
      {
        concept: {
          name: 'textarea',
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
        'widget',
        'input',
      ],
    ],
  }],
  ['time', {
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
          name: 'time',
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
        'section',
      ],
    ],
  }],
  ['timer', {
    abstract: false,
    accessibleNameRequired: false,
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
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'structure',
        'section',
        'status',
      ],
    ],
  }],
  ['toolbar', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {
      'aria-orientation': 'horizontal',
    },
    relatedConcepts: [
      {
        concept: {
          name: 'menubar',
        },
        module: 'ARIA',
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
        'section',
        'group',
      ],
    ],
  }],
  ['tooltip', {
    abstract: false,
    accessibleNameRequired: true,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
      'contents',
    ],
    prohibitedProps: [],
    props: {},
    relatedConcepts: [],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'structure',
        'section',
      ],
    ],
  }],
  ['tree', {
    abstract: false,
    accessibleNameRequired: true,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {
      'aria-errormessage': null,
      'aria-invalid': null,
      'aria-multiselectable': null,
      'aria-required': null,
      'aria-orientation': 'vertical',
    },
    relatedConcepts: [],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [
      [
        'treeitem',
        'group',
      ],
      [
        'treeitem',
      ],
    ],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'widget',
        'composite',
        'select',
      ],
      [
        'roletype',
        'structure',
        'section',
        'group',
        'select',
      ],
    ],
  }],
  ['treegrid', {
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
  }],
  ['treeitem', {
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
  }],
  ['doc-abstract', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'abstract [EPUB-SSV]',
        },
        module: 'EPUB',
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
        'section',
      ],
    ],
  }],
  ['doc-acknowledgments', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'acknowledgments [EPUB-SSV]',
        },
        module: 'EPUB',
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
        'section',
        'landmark',
      ],
    ],
  }],
  ['doc-afterword', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'afterword [EPUB-SSV]',
        },
        module: 'EPUB',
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
        'section',
        'landmark',
      ],
    ],
  }],
  ['doc-appendix', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'appendix [EPUB-SSV]',
        },
        module: 'EPUB',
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
        'section',
        'landmark',
      ],
    ],
  }],
  ['doc-backlink', {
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
      'aria-errormessage': null,
      'aria-invalid': null,
    },
    relatedConcepts: [
      {
        concept: {
          name: 'referrer [EPUB-SSV]',
        },
        module: 'EPUB',
      },
    ],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'widget',
        'command',
        'link',
      ],
    ],
  }],
  ['doc-biblioentry', {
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
        concept: {
          name: 'EPUB biblioentry [EPUB-SSV]',
        },
        module: 'EPUB',
      },
    ],
    requireContextRole: [
      'doc-bibliography',
    ],
    requiredContextRole: [
      'doc-bibliography',
    ],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'structure',
        'section',
        'listitem',
      ],
    ],
  }],
  ['doc-bibliography', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'bibliography [EPUB-SSV]',
        },
        module: 'EPUB',
      },
    ],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [
      [
        'doc-biblioentry',
      ],
    ],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'structure',
        'section',
        'landmark',
      ],
    ],
  }],
  ['doc-biblioref', {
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
      'aria-errormessage': null,
      'aria-invalid': null,
    },
    relatedConcepts: [
      {
        concept: {
          name: 'biblioref [EPUB-SSV]',
        },
        module: 'EPUB',
      },
    ],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'widget',
        'command',
        'link',
      ],
    ],
  }],
  ['doc-chapter', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'chapter [EPUB-SSV]',
        },
        module: 'EPUB',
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
        'section',
        'landmark',
      ],
    ],
  }],
  ['doc-colophon', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'colophon [EPUB-SSV]',
        },
        module: 'EPUB',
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
        'section',
      ],
    ],
  }],
  ['doc-conclusion', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'conclusion [EPUB-SSV]',
        },
        module: 'EPUB',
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
        'section',
        'landmark',
      ],
    ],
  }],
  ['doc-cover', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'cover [EPUB-SSV]',
        },
        module: 'EPUB',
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
        'section',
        'img',
      ],
    ],
  }],
  ['doc-credit', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'credit [EPUB-SSV]',
        },
        module: 'EPUB',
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
        'section',
      ],
    ],
  }],
  ['doc-credits', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'credits [EPUB-SSV]',
        },
        module: 'EPUB',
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
        'section',
        'landmark',
      ],
    ],
  }],
  ['doc-dedication', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'dedication [EPUB-SSV]',
        },
        module: 'EPUB',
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
        'section',
      ],
    ],
  }],
  ['doc-endnote', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'rearnote [EPUB-SSV]',
        },
        module: 'EPUB',
      },
    ],
    requireContextRole: [
      'doc-endnotes',
    ],
    requiredContextRole: [
      'doc-endnotes',
    ],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'structure',
        'section',
        'listitem',
      ],
    ],
  }],
  ['doc-endnotes', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'rearnotes [EPUB-SSV]',
        },
        module: 'EPUB',
      },
    ],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [
      [
        'doc-endnote',
      ],
    ],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'structure',
        'section',
        'landmark',
      ],
    ],
  }],
  ['doc-epigraph', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'epigraph [EPUB-SSV]',
        },
        module: 'EPUB',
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
        'section',
      ],
    ],
  }],
  ['doc-epilogue', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'epilogue [EPUB-SSV]',
        },
        module: 'EPUB',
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
        'section',
        'landmark',
      ],
    ],
  }],
  ['doc-errata', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'errata [EPUB-SSV]',
        },
        module: 'EPUB',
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
        'section',
        'landmark',
      ],
    ],
  }],
  ['doc-example', {
    abstract: false,
    accessibleNameRequired: false,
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
    relatedConcepts: [],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'structure',
        'section',
      ],
    ],
  }],
  ['doc-footnote', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'footnote [EPUB-SSV]',
        },
        module: 'EPUB',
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
        'section',
      ],
    ],
  }],
  ['doc-foreword', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'foreword [EPUB-SSV]',
        },
        module: 'EPUB',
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
        'section',
        'landmark',
      ],
    ],
  }],
  ['doc-glossary', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'glossary [EPUB-SSV]',
        },
        module: 'EPUB',
      },
    ],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [
      [
        'definition',
      ],
      [
        'term',
      ],
    ],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'structure',
        'section',
        'landmark',
      ],
    ],
  }],
  ['doc-glossref', {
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
      'aria-errormessage': null,
      'aria-invalid': null,
    },
    relatedConcepts: [
      {
        concept: {
          name: 'glossref [EPUB-SSV]',
        },
        module: 'EPUB',
      },
    ],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'widget',
        'command',
        'link',
      ],
    ],
  }],
  ['doc-index', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'index [EPUB-SSV]',
        },
        module: 'EPUB',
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
        'section',
        'landmark',
        'navigation',
      ],
    ],
  }],
  ['doc-introduction', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'introduction [EPUB-SSV]',
        },
        module: 'EPUB',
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
        'section',
        'landmark',
      ],
    ],
  }],
  ['doc-noteref', {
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
      'aria-errormessage': null,
      'aria-invalid': null,
    },
    relatedConcepts: [
      {
        concept: {
          name: 'noteref [EPUB-SSV]',
        },
        module: 'EPUB',
      },
    ],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'widget',
        'command',
        'link',
      ],
    ],
  }],
  ['doc-notice', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'notice [EPUB-SSV]',
        },
        module: 'EPUB',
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
        'section',
        'note',
      ],
    ],
  }],
  ['doc-pagebreak', {
    abstract: false,
    accessibleNameRequired: true,
    baseConcepts: [],
    childrenPresentational: true,
    nameFrom: [
      'author',
    ],
    prohibitedProps: [],
    props: {
      'aria-errormessage': null,
      'aria-expanded': null,
      'aria-haspopup': null,
      'aria-invalid': null,
    },
    relatedConcepts: [
      {
        concept: {
          name: 'pagebreak [EPUB-SSV]',
        },
        module: 'EPUB',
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
        'separator',
      ],
    ],
  }],
  ['doc-pagefooter', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'prohibited',
    ],
    prohibitedProps: [],
    props: {
      'aria-braillelabel': null,
      'aria-brailleroledescription': null,
      'aria-description': null,
      'aria-disabled': null,
      'aria-errormessage': null,
      'aria-haspopup': null,
      'aria-invalid': null,
    },
    relatedConcepts: [],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'structure',
        'section',
      ],
    ],
  }],
  ['doc-pageheader', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'prohibited',
    ],
    prohibitedProps: [],
    props: {
      'aria-braillelabel': null,
      'aria-brailleroledescription': null,
      'aria-description': null,
      'aria-disabled': null,
      'aria-errormessage': null,
      'aria-haspopup': null,
      'aria-invalid': null,
    },
    relatedConcepts: [],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'structure',
        'section',
      ],
    ],
  }],
  ['doc-pagelist', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'page-list [EPUB-SSV]',
        },
        module: 'EPUB',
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
        'section',
        'landmark',
        'navigation',
      ],
    ],
  }],
  ['doc-part', {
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
        concept: {
          name: 'part [EPUB-SSV]',
        },
        module: 'EPUB',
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
        'section',
        'landmark',
      ],
    ],
  }],
  ['doc-preface', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'preface [EPUB-SSV]',
        },
        module: 'EPUB',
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
        'section',
        'landmark',
      ],
    ],
  }],
  ['doc-prologue', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'prologue [EPUB-SSV]',
        },
        module: 'EPUB',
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
        'section',
        'landmark',
      ],
    ],
  }],
  ['doc-pullquote', {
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
          name: 'pullquote [EPUB-SSV]',
        },
        module: 'EPUB',
      },
    ],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'none',
      ],
    ],
  }],
  ['doc-qna', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'qna [EPUB-SSV]',
        },
        module: 'EPUB',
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
        'section',
      ],
    ],
  }],
  ['doc-subtitle', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'subtitle [EPUB-SSV]',
        },
        module: 'EPUB',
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
        'sectionhead',
      ],
    ],
  }],
  ['doc-tip', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'help [EPUB-SSV]',
        },
        module: 'EPUB',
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
        'section',
        'note',
      ],
    ],
  }],
  ['doc-toc', {
    abstract: false,
    accessibleNameRequired: false,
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
        concept: {
          name: 'toc [EPUB-SSV]',
        },
        module: 'EPUB',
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
        'section',
        'landmark',
        'navigation',
      ],
    ],
  }],
  ['graphics-document', {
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
  }],
  ['graphics-object', {
    abstract: false,
    accessibleNameRequired: false,
    baseConcepts: [],
    childrenPresentational: false,
    nameFrom: [
      'author',
      'contents',
    ],
    prohibitedProps: [],
    props: {
      'aria-errormessage': null,
      'aria-expanded': null,
      'aria-haspopup': null,
      'aria-invalid': null,
    },
    relatedConcepts: [
      {
        module: 'GRAPHICS',
        concept: {
          name: 'graphics-document',
        },
      },
      {
        module: 'ARIA',
        concept: {
          name: 'group',
        },
      },
      {
        module: 'ARIA',
        concept: {
          name: 'img',
        },
      },
      {
        module: 'GRAPHICS',
        concept: {
          name: 'graphics-symbol',
        },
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
        'section',
        'group',
      ],
    ],
  }],
  ['graphics-symbol', {
    abstract: false,
    accessibleNameRequired: true,
    baseConcepts: [],
    childrenPresentational: true,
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
    relatedConcepts: [],
    requireContextRole: [],
    requiredContextRole: [],
    requiredOwnedElements: [],
    requiredProps: {},
    superClass: [
      [
        'roletype',
        'structure',
        'section',
        'img',
      ],
    ],
  }],
];

export default roles;
