/** @import { ARIARoleDefinitionKey, ARIARoleRelationConcept } from './types.js' */
import { create_map } from './util/create_map.js';
import rolesMap from './rolesMap.js';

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

export default create_map(roleElement);
