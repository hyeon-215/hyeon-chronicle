export type CoverBindingTone = 'forest-green' | 'aged-leather' | 'slate-green';
export type FoilTone = 'antique-gold' | 'muted-brass' | 'warm-ochre';

export interface CharacterItem {
  id: string;
  orderLabel: string;
  name: string;
  englishSubtitle: string;
  role: string;
  paragraphs: string[];
  portraitImage: string;
}

export interface TimelineEntry {
  id: string;
  recordLabel: string;
  subtitle: string;
  description: string;
  thumbnailImage?: string;
}

export interface StillCutItem {
  id: string;
  sceneNumber: string;
  title: string;
  description: string;
  image: string;
}

export interface CreditEntry {
  id: string;
  role: string;
  name: string;
}

export interface TocChapterMeta {
  chapterId: 'I' | 'II' | 'III' | 'IV' | 'V' | 'VI' | 'VII';
  romanNumeral: string;
  title: string;
  shortDesc: string;
}

export interface CodexBookData {
  version: number;
  updatedAt: string;
  meta: {
    headerBrand: string;
    title: string;
    coverSubtitle: string;
    year: string;
    studioImprint: string;
    externalVideoUrl: string;
    externalVideoButtonLabel: string;
    externalVideoNote: string;
    coverTone: CoverBindingTone;
    foilTone: FoilTone;
  };
  cover: {
    thumbnailImage: string;
    topInscription: string;
    bottomMark: string;
  };
  innerTitle: {
    halfTitleNote: string;
    editionLine: string;
    tocTitle: string;
    tocSubtitle: string;
    chapters: TocChapterMeta[];
  };
  preface: {
    romanNumeral: string;
    title: string;
    subtitle: string;
    paragraphs: string[];
  };
  synopsisSection: {
    romanNumeral: string;
    title: string;
    subtitle: string;
    paragraphs: string[];
  };
  intentSection: {
    romanNumeral: string;
    title: string;
    subtitle: string;
    paragraphs: string[];
    closingQuestion: string;
  };
  charactersSection: {
    romanNumeral: string;
    title: string;
    subtitle: string;
    items: CharacterItem[];
  };
  timelineSection: {
    romanNumeral: string;
    title: string;
    subtitle: string;
    entries: TimelineEntry[];
  };
  stillCutsSection: {
    romanNumeral: string;
    title: string;
    subtitle: string;
    items: StillCutItem[];
    closingLine: string;
  };
  colophonSection: {
    romanNumeral: string;
    title: string;
    subtitle: string;
    voiceCastHeading: string;
    voiceCast: CreditEntry[];
    productionHeading: string;
    productionCrew: CreditEntry[];
    closingLine: string;
  };
}

export type EditorSectionKey =
  | 'cover'
  | 'toc'
  | 'preface'
  | 'synopsis'
  | 'intent'
  | 'characters'
  | 'timeline'
  | 'stillCuts'
  | 'colophon';
