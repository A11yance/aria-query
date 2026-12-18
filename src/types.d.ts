// Modified from https://github.com/A11yance/aria-query
export type ARIAAbstractRole =
  'command'
  | 'composite'
  | 'input'
  | 'landmark'
  | 'range'
  | 'roletype'
  | 'section'
  | 'sectionhead'
  | 'select'
  | 'structure'
  | 'widget'
  | 'window';

export type ARIAWidgetRole =
  | 'button'
  | 'checkbox'
  | 'gridcell'
  | 'link'
  | 'menuitem'
  | 'menuitemcheckbox'
  | 'menuitemradio'
  | 'option'
  | 'progressbar'
  | 'radio'
  | 'scrollbar'
  | 'searchbox'
  | 'slider'
  | 'spinbutton'
  | 'switch'
  | 'tab'
  | 'tabpanel'
  | 'textbox'
  | 'treeitem';

export type ARIACompositeWidgetRole =
  'combobox'
  | 'grid'
  | 'listbox'
  | 'menu'
  | 'menubar'
  | 'radiogroup'
  | 'tablist'
  | 'tree'
  | 'treegrid';

export type ARIADocumentStructureRole =
  'application'
  | 'article'
  | 'blockquote'
  | 'caption'
  | 'cell'
  | 'columnheader'
  | 'definition'
  | 'deletion'
  | 'directory'
  | 'document'
  | 'emphasis'
  | 'feed'
  | 'figure'
  | 'generic'
  | 'group'
  | 'heading'
  | 'img'
  | 'insertion'
  | 'list'
  | 'listitem'
  | 'mark'
  | 'math'
  | 'meter'
  | 'none'
  | 'note'
  | 'paragraph'
  | 'presentation'
  | 'row'
  | 'rowgroup'
  | 'rowheader'
  | 'separator'
  | 'strong'
  | 'subscript'
  | 'superscript'
  | 'table'
  | 'term'
  | 'time'
  | 'toolbar'
  | 'tooltip';

export type ARIALandmarkRole =
  'banner'
  | 'complementary'
  | 'contentinfo'
  | 'form'
  | 'main'
  | 'navigation'
  | 'region'
  | 'search';

export type ARIALiveRegionRole =
  'alert'
  | 'log'
  | 'marquee'
  | 'status'
  | 'timer';

export type ARIAWindowRole =
  'alertdialog'
  | 'dialog';

export type ARIAUncategorizedRole =
  'code';

export type ARIADPubRole =
  | 'doc-abstract'
  | 'doc-acknowledgments'
  | 'doc-afterword'
  | 'doc-appendix'
  | 'doc-backlink'
  | 'doc-biblioentry'
  | 'doc-bibliography'
  | 'doc-biblioref'
  | 'doc-chapter'
  | 'doc-colophon'
  | 'doc-conclusion'
  | 'doc-cover'
  | 'doc-credit'
  | 'doc-credits'
  | 'doc-dedication'
  | 'doc-endnote'
  | 'doc-endnotes'
  | 'doc-epigraph'
  | 'doc-epilogue'
  | 'doc-errata'
  | 'doc-example'
  | 'doc-footnote'
  | 'doc-foreword'
  | 'doc-glossary'
  | 'doc-glossref'
  | 'doc-index'
  | 'doc-introduction'
  | 'doc-noteref'
  | 'doc-notice'
  | 'doc-pagebreak'
  | 'doc-pagefooter'
  | 'doc-pageheader'
  | 'doc-pagelist'
  | 'doc-part'
  | 'doc-preface'
  | 'doc-prologue'
  | 'doc-pullquote'
  | 'doc-qna'
  | 'doc-subtitle'
  | 'doc-tip'
  | 'doc-toc';

export type ARIAGraphicsRole =
  | 'graphics-document'
  | 'graphics-object'
  | 'graphics-symbol';

export type ARIARole =
  ARIAWidgetRole
  | ARIACompositeWidgetRole
  | ARIADocumentStructureRole
  | ARIALandmarkRole
  | ARIALiveRegionRole
  | ARIAWindowRole
  | ARIAUncategorizedRole
  | ARIADPubRole
  | ARIAGraphicsRole;

export type ARIARoleDefinitionKey =
  ARIAAbstractRole
  | ARIARole
  | ARIADPubRole
  | ARIAGraphicsRole;

export type ARIANameFromSources =
  'author'
  | 'contents'
  | 'prohibited';

export type ARIARoleDefinition = {
  /* Abstract roles may not be used in HTML. */
  abstract: boolean,
  accessibleNameRequired: boolean,
  /* The concepts in related domains that inform behavior mappings. */
  baseConcepts: Array<ARIARoleRelation>,
  /* Child presentational roles strip child nodes of roles and flatten the
  * content to text. */
  childrenPresentational: boolean,
  nameFrom?: Array<ARIANameFromSources>,
  /* aria-* properties and states disallowed on this role. */
  prohibitedProps: Array<keyof ARIAPropertyMap>,
  /* aria-* properties and states allowed on this role. */
  props: ARIAPropertyMap,
  /* The concepts in related domains that inform behavior mappings. */
  relatedConcepts: Array<ARIARoleRelation>,
  requireContextRole?: Array<ARIARole>,
  requiredContextRole?: Array<ARIARole>,
  requiredOwnedElements?: Array<Array<string>>,
  /* aria-* properties and states required on this role. */
  requiredProps: ARIAPropertyMap,
  /* An array or super class "stacks." Each stack contains a LIFO list of
  * strings correspond to a super class in the inheritance chain of this
  * role. Roles may have more than one inheritance chain, which is why
  * this property is an array of arrays and not a single array. */
  superClass: Array<Array<ARIAAbstractRole | ARIARole | ARIADPubRole>>,
};

export type RoleDefinitionTuple = [ARIARoleDefinitionKey, ARIARoleDefinition];
export type RoleDefinitions = Array<RoleDefinitionTuple>;

export type ARIAState =
  'aria-busy'
  | 'aria-checked'
  | 'aria-disabled'
  | 'aria-expanded'
  | 'aria-grabbed'
  | 'aria-hidden'
  | 'aria-invalid'
  | 'aria-pressed'
  | 'aria-selected';

export type ARIAProperty =
  'aria-activedescendant'
  | 'aria-atomic'
  | 'aria-autocomplete'
  | 'aria-braillelabel'
  | 'aria-brailleroledescription'
  | 'aria-colcount'
  | 'aria-colindex'
  | 'aria-colspan'
  | 'aria-controls'
  | 'aria-current'
  | 'aria-describedby'
  | 'aria-description'
  | 'aria-details'
  | 'aria-dropeffect'
  | 'aria-errormessage'
  | 'aria-flowto'
  | 'aria-haspopup'
  | 'aria-keyshortcuts'
  | 'aria-label'
  | 'aria-labelledby'
  | 'aria-level'
  | 'aria-live'
  | 'aria-modal'
  | 'aria-multiline'
  | 'aria-multiselectable'
  | 'aria-orientation'
  | 'aria-owns'
  | 'aria-placeholder'
  | 'aria-posinset'
  | 'aria-readonly'
  | 'aria-relevant'
  | 'aria-required'
  | 'aria-roledescription'
  | 'aria-rowcount'
  | 'aria-rowindex'
  | 'aria-rowspan'
  | 'aria-setsize'
  | 'aria-sort'
  | 'aria-valuemax'
  | 'aria-valuemin'
  | 'aria-valuenow'
  | 'aria-valuetext'
  | ARIAState;

// { [AriaProperty]?: unknown }
export type ARIAPropertyMap = {
  'aria-activedescendant'?: unknown,
  'aria-atomic'?: unknown,
  'aria-autocomplete'?: unknown,
  'aria-braillelabel'?: unknown,
  'aria-brailleroledescription'?: unknown,
  'aria-busy'?: unknown,
  'aria-checked'?: unknown,
  'aria-colcount'?: unknown,
  'aria-colindex'?: unknown,
  'aria-colspan'?: unknown,
  'aria-controls'?: unknown,
  'aria-current'?: ARIAPropertyCurrent | null | undefined,
  'aria-describedby'?: unknown,
  'aria-description'?: unknown,
  'aria-details'?: unknown,
  'aria-disabled'?: unknown,
  'aria-dropeffect'?: unknown,
  'aria-errormessage'?: unknown,
  'aria-expanded'?: unknown,
  'aria-flowto'?: unknown,
  'aria-grabbed'?: unknown,
  'aria-haspopup'?: unknown,
  'aria-hidden'?: unknown,
  'aria-invalid'?: unknown,
  'aria-keyshortcuts'?: unknown,
  'aria-label'?: unknown,
  'aria-labelledby'?: unknown,
  'aria-level'?: unknown,
  'aria-live'?: unknown,
  'aria-modal'?: unknown,
  'aria-multiline'?: unknown,
  'aria-multiselectable'?: unknown,
  'aria-orientation'?: unknown,
  'aria-owns'?: unknown,
  'aria-placeholder'?: unknown,
  'aria-posinset'?: unknown,
  'aria-pressed'?: unknown,
  'aria-readonly'?: unknown,
  'aria-relevant'?: unknown,
  'aria-required'?: unknown,
  'aria-roledescription'?: unknown,
  'aria-rowcount'?: unknown,
  'aria-rowindex'?: unknown,
  'aria-rowspan'?: unknown,
  'aria-selected'?: unknown,
  'aria-setsize'?: unknown,
  'aria-sort'?: unknown,
  'aria-valuemax'?: unknown,
  'aria-valuemin'?: unknown,
  'aria-valuenow'?: unknown,
  'aria-valuetext'?: unknown,
};

export type ARIAPropertyDefinition = {
  type: 'string'
  | 'id'
  | 'idlist'
  | 'integer'
  | 'number'
  | 'boolean'
  | 'token'
  | 'tokenlist'
  | 'tristate',
  values?: Array<string | boolean>,
  allowundefined?: boolean,
};

export type ARIAPropertyCurrent =
  'page'
  | 'step'
  | 'location'
  | 'date'
  | 'time'
  | 'true'
  | 'false'
  | true
  | false;

export type ARIARoleRelation = {
  module?: string,
  concept?: ARIARoleRelationConcept,
};

/* The concept in a related domain that informs behavior mappings.
 * Related domains include: HTML, "Device Independence Delivery Unit", XForms,
 * and ARIA to name a few. */
export type ARIARoleRelationConcept = {
  name: string,
  attributes?: Array<ARIARoleRelationConceptAttribute>,
  // These constraints are drawn from the mapping between ARIA and HTML:
  // https://www.w3.org/TR/html-aria
  constraints?: Array<
    | 'scoped to the body element'
    | 'scoped to the main element'
    | 'scoped to a sectioning root element other than body'
    | 'scoped to a sectioning content element'
    | 'direct descendant of document'
    | 'direct descendant of ol'
    | 'direct descendant of ul'
    | 'direct descendant of menu'
    | 'direct descendant of details element with the open attribute defined'
    | 'ancestor table element has table role'
    | 'ancestor table element has grid role'
    | 'ancestor table element has treegrid role'
    | 'the size attribute value is greater than 1'
    | 'the multiple attribute is not set and the size attribute does not have a value greater than 1'
    | 'the list attribute is not set'>,
};

export type ARIARoleRelationConceptAttribute = {
  name: string,
  value?: string | number,
  // These constraints are drawn from the mapping between ARIA and HTML:
  // https://www.w3.org/TR/html-aria
  constraints?: Array<'undefined' // The attribute does not exist on the node: <a>
    | 'set' // The attribute has a value: <a b="c">
    | '>1'>,
};


export type TAriaQueryHTMLElement = 
  'a'
  | 'abbr'
  | 'acronym'
  | 'address'
  | 'applet'
  | 'area'
  | 'article'
  | 'aside'
  | 'audio'
  | 'b'
  | 'base'
  | 'bdi'
  | 'bdo'
  | 'big'
  | 'blink'
  | 'blockquote'
  | 'body'
  | 'br'
  | 'button'
  | 'canvas'
  | 'caption'
  | 'center'
  | 'cite'
  | 'code'
  | 'col'
  | 'colgroup'
  | 'content'
  | 'data'
  | 'datalist'
  | 'dd'
  | 'del'
  | 'details'
  | 'dfn'
  | 'dialog'
  | 'dir'
  | 'div'
  | 'dl'
  | 'dt'
  | 'em'
  | 'embed'
  | 'fieldset'
  | 'figcaption'
  | 'figure'
  | 'font'
  | 'footer'
  | 'form'
  | 'frame'
  | 'frameset'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'head'
  | 'header'
  | 'hgroup'
  | 'hr'
  | 'html'
  | 'i'
  | 'iframe'
  | 'img'
  | 'input'
  | 'ins'
  | 'kbd'
  | 'keygen'
  | 'label'
  | 'legend'
  | 'li'
  | 'link'
  | 'main'
  | 'map'
  | 'mark'
  | 'marquee'
  | 'menu'
  | 'menuitem'
  | 'meta'
  | 'meter'
  | 'nav'
  | 'noembed'
  | 'noscript'
  | 'object'
  | 'ol'
  | 'optgroup'
  | 'option'
  | 'output'
  | 'p'
  | 'param'
  | 'picture'
  | 'pre'
  | 'progress'
  | 'q'
  | 'rp'
  | 'rt'
  | 'rtc'
  | 'ruby'
  | 's'
  | 'samp'
  | 'script'
  | 'section'
  | 'select'
  | 'small'
  | 'source'
  | 'spacer'
  | 'span'
  | 'strike'
  | 'strong'
  | 'style'
  | 'sub'
  | 'summary'
  | 'sup'
  | 'table'
  | 'tbody'
  | 'td'
  | 'textarea'
  | 'tfoot'
  | 'th'
  | 'thead'
  | 'time'
  | 'title'
  | 'tr'
  | 'track'
  | 'tt'
  | 'u'
  | 'ul'
  | 'var'
  | 'video'
  | 'wbr'
  | 'xmp';
export type ARIAPropertyDefinitionTuple = [ARIAProperty, ARIAPropertyDefinition];
export type ARIAPropertyDefinitions = Array<ARIAPropertyDefinitionTuple>;

export type DOMDefinition = {
  reserved: boolean,
};
export type DOMDefinitionTuple = [TAriaQueryHTMLElement, DOMDefinition];
export type DOMDefinitions = Array<DOMDefinitionTuple>;

/**
 * A `Map`-like collection. Unlike a `Map`, `entries`, `keys` and `values`
 * return arrays, and object keys are looked up by value.
 */
export interface QueryMap<K, V> {
  entries(): Array<[K, V]>;
  forEach(fn: (value: V, key: K, entries: Array<[K, V]>) => void, thisArg?: any): void;
  get(key: K): V | undefined;
  has(key: K): boolean;
  keys(): Array<K>;
  values(): Array<V>;
  [Symbol.iterator](): Iterator<[K, V]>;
}
