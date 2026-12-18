// Modified from https://github.com/A11yance/aria-query
/** @import { ARIARoleDefinitionKey, ARIARoleRelationConcept, ARIARoleRelationConceptAttribute } from './types.js' */
import { create_map } from './util/create_map.js';
import rolesMap from './rolesMap.js';

/**
 * Lists each HTML concept with the roles related to it
 */
function element_roles() {
  /** @type {Array<[ARIARoleRelationConcept, ARIARoleDefinitionKey[]]>} */
  const elementRoles = [];

  for (const [key, role] of rolesMap.entries()) {
    for (const relation of [...role.baseConcepts, ...role.relatedConcepts]) {
      const concept = relation.concept;
      if (relation.module !== 'HTML' || !concept) continue;

      const existing = elementRoles.find((entry) => concept_equals(entry[0], concept));
      const roles = existing ? existing[1] : [];

      if (!roles.includes(key)) {
        roles.push(key);
      }

      if (!existing) {
        elementRoles.push([concept, roles]);
      }
    }
  }

  return elementRoles;
}

/**
 * Whether two optional arrays are both absent, or have equal items in the same order
 * @template T
 * @param {T[] | undefined} a
 * @param {T[] | undefined} b
 * @param {(a: T, b: T) => boolean} [item_equals]
 */
function array_equals(a, b, item_equals = (a, b) => a === b) {
  if (a === undefined || b === undefined) return a === b;
  return a.length === b.length && a.every((item, i) => item_equals(item, b[i]));
}

/**
 * @param {ARIARoleRelationConceptAttribute[] | undefined} a
 * @param {ARIARoleRelationConceptAttribute[] | undefined} b
 */
function attributes_equal(a, b) {
  return array_equals(
    a,
    b,
    (a, b) =>
      a.name === b.name &&
      a.value === b.value &&
      array_equals(a.constraints, b.constraints),
  );
}

/**
 * @param {ARIARoleRelationConcept} a
 * @param {ARIARoleRelationConcept} b
 */
function concept_equals(a, b) {
  return (
    a.name === b.name &&
    array_equals(a.constraints, b.constraints) &&
    attributes_equal(a.attributes, b.attributes)
  );
}

// lookups ignore `constraints` on the concept itself, and only compare the name and attributes
export default /*#__PURE__*/ create_map(
  /*#__PURE__*/ element_roles(),
  (a, b) => a.name === b.name && attributes_equal(a.attributes, b.attributes),
);
