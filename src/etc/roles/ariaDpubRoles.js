// Modified from https://github.com/A11yance/aria-query
import docAbstractRole from './dpub/docAbstractRole.js';
import docAcknowledgmentsRole from './dpub/docAcknowledgmentsRole.js';
import docAfterwordRole from './dpub/docAfterwordRole.js';
import docAppendixRole from './dpub/docAppendixRole.js';
import docBacklinkRole from './dpub/docBacklinkRole.js';
import docBiblioentryRole from './dpub/docBiblioentryRole.js';
import docBibliographyRole from './dpub/docBibliographyRole.js';
import docBibliorefRole from './dpub/docBibliorefRole.js';
import docChapterRole from './dpub/docChapterRole.js';
import docColophonRole from './dpub/docColophonRole.js';
import docConclusionRole from './dpub/docConclusionRole.js';
import docCoverRole from './dpub/docCoverRole.js';
import docCreditRole from './dpub/docCreditRole.js';
import docCreditsRole from './dpub/docCreditsRole.js';
import docDedicationRole from './dpub/docDedicationRole.js';
import docEndnoteRole from './dpub/docEndnoteRole.js';
import docEndnotesRole from './dpub/docEndnotesRole.js';
import docEpigraphRole from './dpub/docEpigraphRole.js';
import docEpilogueRole from './dpub/docEpilogueRole.js';
import docErrataRole from './dpub/docErrataRole.js';
import docExampleRole from './dpub/docExampleRole.js';
import docFootnoteRole from './dpub/docFootnoteRole.js';
import docForewordRole from './dpub/docForewordRole.js';
import docGlossaryRole from './dpub/docGlossaryRole.js';
import docGlossrefRole from './dpub/docGlossrefRole.js';
import docIndexRole from './dpub/docIndexRole.js';
import docIntroductionRole from './dpub/docIntroductionRole.js';
import docNoterefRole from './dpub/docNoterefRole.js';
import docNoticeRole from './dpub/docNoticeRole.js';
import docPagebreakRole from './dpub/docPagebreakRole.js';
import docPagefooterRole from './dpub/docPagefooterRole.js';
import docPageheaderRole from './dpub/docPageheaderRole.js';
import docPagelistRole from './dpub/docPagelistRole.js';
import docPartRole from './dpub/docPartRole.js';
import docPrefaceRole from './dpub/docPrefaceRole.js';
import docPrologueRole from './dpub/docPrologueRole.js';
import docPullquoteRole from './dpub/docPullquoteRole.js';
import docQnaRole from './dpub/docQnaRole.js';
import docSubtitleRole from './dpub/docSubtitleRole.js';
import docTipRole from './dpub/docTipRole.js';
import docTocRole from './dpub/docTocRole.js';

/** @type {import('../../types.js').RoleDefinitions} */
const ariaDpubRoles = [
  ['doc-abstract', docAbstractRole],
  ['doc-acknowledgments', docAcknowledgmentsRole],
  ['doc-afterword', docAfterwordRole],
  ['doc-appendix', docAppendixRole],
  ['doc-backlink', docBacklinkRole],
  ['doc-biblioentry', docBiblioentryRole],
  ['doc-bibliography', docBibliographyRole],
  ['doc-biblioref', docBibliorefRole],
  ['doc-chapter', docChapterRole],
  ['doc-colophon', docColophonRole],
  ['doc-conclusion', docConclusionRole],
  ['doc-cover', docCoverRole],
  ['doc-credit', docCreditRole],
  ['doc-credits', docCreditsRole],
  ['doc-dedication', docDedicationRole],
  ['doc-endnote', docEndnoteRole],
  ['doc-endnotes', docEndnotesRole],
  ['doc-epigraph', docEpigraphRole],
  ['doc-epilogue', docEpilogueRole],
  ['doc-errata', docErrataRole],
  ['doc-example', docExampleRole],
  ['doc-footnote', docFootnoteRole],
  ['doc-foreword', docForewordRole],
  ['doc-glossary', docGlossaryRole],
  ['doc-glossref', docGlossrefRole],
  ['doc-index', docIndexRole],
  ['doc-introduction', docIntroductionRole],
  ['doc-noteref', docNoterefRole],
  ['doc-notice', docNoticeRole],
  ['doc-pagebreak', docPagebreakRole],
  ['doc-pagefooter', docPagefooterRole],
  ['doc-pageheader', docPageheaderRole],
  ['doc-pagelist', docPagelistRole],
  ['doc-part', docPartRole],
  ['doc-preface', docPrefaceRole],
  ['doc-prologue', docPrologueRole],
  ['doc-pullquote', docPullquoteRole],
  ['doc-qna', docQnaRole],
  ['doc-subtitle', docSubtitleRole],
  ['doc-tip', docTipRole],
  ['doc-toc', docTocRole]
];

export default ariaDpubRoles;
