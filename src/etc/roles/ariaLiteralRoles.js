// Modified from https://github.com/A11yance/aria-query
import alertRole from './literal/alertRole.js';
import alertdialogRole from './literal/alertdialogRole.js';
import applicationRole from './literal/applicationRole.js';
import articleRole from './literal/articleRole.js';
import bannerRole from './literal/bannerRole.js';
import blockquoteRole from './literal/blockquoteRole.js';
import buttonRole from './literal/buttonRole.js';
import captionRole from './literal/captionRole.js';
import cellRole from './literal/cellRole.js';
import checkboxRole from './literal/checkboxRole.js';
import codeRole from './literal/codeRole.js';
import columnheaderRole from './literal/columnheaderRole.js';
import comboboxRole from './literal/comboboxRole.js';
import complementaryRole from './literal/complementaryRole.js';
import contentinfoRole from './literal/contentinfoRole.js';
import definitionRole from './literal/definitionRole.js';
import deletionRole from './literal/deletionRole.js';
import dialogRole from './literal/dialogRole.js';
import directoryRole from './literal/directoryRole.js';
import documentRole from './literal/documentRole.js';
import emphasisRole from './literal/emphasisRole.js';
import feedRole from './literal/feedRole.js';
import figureRole from './literal/figureRole.js';
import formRole from './literal/formRole.js';
import genericRole from './literal/genericRole.js';
import gridRole from './literal/gridRole.js';
import gridcellRole from './literal/gridcellRole.js';
import groupRole from './literal/groupRole.js';
import headingRole from './literal/headingRole.js';
import imgRole from './literal/imgRole.js';
import insertionRole from './literal/insertionRole.js';
import linkRole from './literal/linkRole.js';
import listRole from './literal/listRole.js';
import listboxRole from './literal/listboxRole.js';
import listitemRole from './literal/listitemRole.js';
import logRole from './literal/logRole.js';
import mainRole from './literal/mainRole.js';
import markRole from './literal/markRole.js';
import marqueeRole from './literal/marqueeRole.js';
import mathRole from './literal/mathRole.js';
import menuRole from './literal/menuRole.js';
import menubarRole from './literal/menubarRole.js';
import menuitemRole from './literal/menuitemRole.js';
import menuitemcheckboxRole from './literal/menuitemcheckboxRole.js';
import menuitemradioRole from './literal/menuitemradioRole.js';
import meterRole from './literal/meterRole.js';
import navigationRole from './literal/navigationRole.js';
import noneRole from './literal/noneRole.js';
import noteRole from './literal/noteRole.js';
import optionRole from './literal/optionRole.js';
import paragraphRole from './literal/paragraphRole.js';
import presentationRole from './literal/presentationRole.js';
import progressbarRole from './literal/progressbarRole.js';
import radioRole from './literal/radioRole.js';
import radiogroupRole from './literal/radiogroupRole.js';
import regionRole from './literal/regionRole.js';
import rowRole from './literal/rowRole.js';
import rowgroupRole from './literal/rowgroupRole.js';
import rowheaderRole from './literal/rowheaderRole.js';
import scrollbarRole from './literal/scrollbarRole.js';
import searchRole from './literal/searchRole.js';
import searchboxRole from './literal/searchboxRole.js';
import separatorRole from './literal/separatorRole.js';
import sliderRole from './literal/sliderRole.js';
import spinbuttonRole from './literal/spinbuttonRole.js';
import statusRole from './literal/statusRole.js';
import strongRole from './literal/strongRole.js';
import subscriptRole from './literal/subscriptRole.js';
import superscriptRole from './literal/superscriptRole.js';
import switchRole from './literal/switchRole.js';
import tabRole from './literal/tabRole.js';
import tableRole from './literal/tableRole.js';
import tablistRole from './literal/tablistRole.js';
import tabpanelRole from './literal/tabpanelRole.js';
import termRole from './literal/termRole.js';
import textboxRole from './literal/textboxRole.js';
import timeRole from './literal/timeRole.js';
import timerRole from './literal/timerRole.js';
import toolbarRole from './literal/toolbarRole.js';
import tooltipRole from './literal/tooltipRole.js';
import treeRole from './literal/treeRole.js';
import treegridRole from './literal/treegridRole.js';
import treeitemRole from './literal/treeitemRole.js';

/** @type {import('../../types.js').RoleDefinitions} */
const ariaLiteralRoles = [
  ['alert', alertRole],
  ['alertdialog', alertdialogRole],
  ['application', applicationRole],
  ['article', articleRole],
  ['banner', bannerRole],
  ['blockquote', blockquoteRole],
  ['button', buttonRole],
  ['caption', captionRole],
  ['cell', cellRole],
  ['checkbox', checkboxRole],
  ['code', codeRole],
  ['columnheader', columnheaderRole],
  ['combobox', comboboxRole],
  ['complementary', complementaryRole],
  ['contentinfo', contentinfoRole],
  ['definition', definitionRole],
  ['deletion', deletionRole],
  ['dialog', dialogRole],
  ['directory', directoryRole],
  ['document', documentRole],
  ['emphasis', emphasisRole],
  ['feed', feedRole],
  ['figure', figureRole],
  ['form', formRole],
  ['generic', genericRole],
  ['grid', gridRole],
  ['gridcell', gridcellRole],
  ['group', groupRole],
  ['heading', headingRole],
  ['img', imgRole],
  ['insertion', insertionRole],
  ['link', linkRole],
  ['list', listRole],
  ['listbox', listboxRole],
  ['listitem', listitemRole],
  ['log', logRole],
  ['main', mainRole],
  ['mark', markRole],
  ['marquee', marqueeRole],
  ['math', mathRole],
  ['menu', menuRole],
  ['menubar', menubarRole],
  ['menuitem', menuitemRole],
  ['menuitemcheckbox', menuitemcheckboxRole],
  ['menuitemradio', menuitemradioRole],
  ['meter', meterRole],
  ['navigation', navigationRole],
  ['none', noneRole],
  ['note', noteRole],
  ['option', optionRole],
  ['paragraph', paragraphRole],
  ['presentation', presentationRole],
  ['progressbar', progressbarRole],
  ['radio', radioRole],
  ['radiogroup', radiogroupRole],
  ['region', regionRole],
  ['row', rowRole],
  ['rowgroup', rowgroupRole],
  ['rowheader', rowheaderRole],
  ['scrollbar', scrollbarRole],
  ['search', searchRole],
  ['searchbox', searchboxRole],
  ['separator', separatorRole],
  ['slider', sliderRole],
  ['spinbutton', spinbuttonRole],
  ['status', statusRole],
  ['strong', strongRole],
  ['subscript', subscriptRole],
  ['superscript', superscriptRole],
  ['switch', switchRole],
  ['tab', tabRole],
  ['table', tableRole],
  ['tablist', tablistRole],
  ['tabpanel', tabpanelRole],
  ['term', termRole],
  ['textbox', textboxRole],
  ['time', timeRole],
  ['timer', timerRole],
  ['toolbar', toolbarRole],
  ['tooltip', tooltipRole],
  ['tree', treeRole],
  ['treegrid', treegridRole],
  ['treeitem', treeitemRole]
];

export default ariaLiteralRoles;
