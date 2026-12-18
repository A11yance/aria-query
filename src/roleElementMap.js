// Modified from https://github.com/A11yance/aria-query
/** @import { ARIARoleDefinitionKey, ARIARoleRelationConcept } from './types.js' */
import { create_map } from './util/create_map.js';
import rolesMap from './rolesMap.js';

/**
 * Lists each role with the HTML concepts related to it
 */
function role_elements() {
  /** @type {Array<[ARIARoleDefinitionKey, ARIARoleRelationConcept[]]>} */
  const roleElement = [];

  for (const [key, role] of rolesMap.entries()) {
    /** @type {ARIARoleRelationConcept[]} */
    const concepts = [];

    for (const relation of [...role.baseConcepts, ...role.relatedConcepts]) {
      if (relation.module === 'HTML' && relation.concept != null) {
        concepts.push(relation.concept);
      }
    }

    if (concepts.length > 0) {
      roleElement.push([key, concepts]);
    }
  }

  return roleElement;
}

export default /*#__PURE__*/ create_map(/*#__PURE__*/ role_elements());
