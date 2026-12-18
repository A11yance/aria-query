// Modified from https://github.com/A11yance/aria-query
import commandRole from './abstract/commandRole.js';
import compositeRole from './abstract/compositeRole.js';
import inputRole from './abstract/inputRole.js';
import landmarkRole from './abstract/landmarkRole.js';
import rangeRole from './abstract/rangeRole.js';
import roletypeRole from './abstract/roletypeRole.js';
import sectionRole from './abstract/sectionRole.js';
import sectionheadRole from './abstract/sectionheadRole.js';
import selectRole from './abstract/selectRole.js';
import structureRole from './abstract/structureRole.js';
import widgetRole from './abstract/widgetRole.js';
import windowRole from './abstract/windowRole.js';

/** @type {import('../../types.js').RoleDefinitions} */
const ariaAbstractRoles = [
  ['command', commandRole],
  ['composite', compositeRole],
  ['input', inputRole],
  ['landmark', landmarkRole],
  ['range', rangeRole],
  ['roletype', roletypeRole],
  ['section', sectionRole],
  ['sectionhead', sectionheadRole],
  ['select', selectRole],
  ['structure', structureRole],
  ['widget', widgetRole],
  ['window', windowRole]
];

export default ariaAbstractRoles;
