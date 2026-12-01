import type {
  ARIAProperty,
  ARIAPropertyDefinition,
  ARIARoleDefinition,
  ARIARoleDefinitionKey,
  ARIARoleRelationConcept,
  DOMDefinition,
  QueryMap,
  TAriaQueryHTMLElement,
} from './types.js';

export type * from './types.js';

export const aria: QueryMap<ARIAProperty, ARIAPropertyDefinition>;
export const dom: QueryMap<TAriaQueryHTMLElement, DOMDefinition>;
export const roles: QueryMap<ARIARoleDefinitionKey, ARIARoleDefinition>;
export const elementRoles: QueryMap<ARIARoleRelationConcept, Array<ARIARoleDefinitionKey>>;
export const roleElements: QueryMap<ARIARoleDefinitionKey, Array<ARIARoleRelationConcept>>;
