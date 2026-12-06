import { CodexBookData, TocChapterMeta } from '../types/codex';

export type BookSpreadDescriptor =
  | { type: 'cover'; spreadIndex: number; chapterId: 'COVER'; label: string }
  | { type: 'toc'; spreadIndex: number; chapterId: 'TOC'; label: string; leftPage: number; rightPage: number }
  | { type: 'preface'; spreadIndex: number; chapterId: 'I'; label: string; leftPage: number; rightPage: number }
  | { type: 'synopsis'; spreadIndex: number; chapterId: 'II'; label: string; leftPage: number; rightPage: number }
  | { type: 'intent'; spreadIndex: number; chapterId: 'III'; label: string; leftPage: number; rightPage: number }
  | {
      type: 'character';
      spreadIndex: number;
      chapterId: 'IV';
      label: string;
      characterIndex: number;
      leftPage: number;
      rightPage: number;
    }
  | {
      type: 'timeline';
      spreadIndex: number;
      chapterId: 'V';
      label: string;
      timelinePage: number;
      totalTimelinePages: number;
      leftPage: number;
      rightPage: number;
    }
  | {
      type: 'stillCuts';
      spreadIndex: number;
      chapterId: 'VI';
      label: string;
      stillPage: number;
      totalStillPages: number;
      leftPage: number;
      rightPage: number;
    }
  | { type: 'colophon'; spreadIndex: number; chapterId: 'VII'; label: string; leftPage: number; rightPage: number };

export function buildBookSpreads(data: CodexBookData): BookSpreadDescriptor[] {
  const spreads: BookSpreadDescriptor[] = [];
  let pageNum = 1;

  spreads.push({
    type: 'cover',
    spreadIndex: 0,
    chapterId: 'COVER',
    label: '겉표지',
  });

  const pushSpread = (
    item:
      | Omit<Extract<BookSpreadDescriptor, { type: 'toc' }>, 'spreadIndex' | 'leftPage' | 'rightPage'>
      | Omit<Extract<BookSpreadDescriptor, { type: 'preface' }>, 'spreadIndex' | 'leftPage' | 'rightPage'>
      | Omit<Extract<BookSpreadDescriptor, { type: 'synopsis' }>, 'spreadIndex' | 'leftPage' | 'rightPage'>
      | Omit<Extract<BookSpreadDescriptor, { type: 'intent' }>, 'spreadIndex' | 'leftPage' | 'rightPage'>
      | Omit<Extract<BookSpreadDescriptor, { type: 'character' }>, 'spreadIndex' | 'leftPage' | 'rightPage'>
      | Omit<Extract<BookSpreadDescriptor, { type: 'timeline' }>, 'spreadIndex' | 'leftPage' | 'rightPage'>
      | Omit<Extract<BookSpreadDescriptor, { type: 'stillCuts' }>, 'spreadIndex' | 'leftPage' | 'rightPage'>
      | Omit<Extract<BookSpreadDescriptor, { type: 'colophon' }>, 'spreadIndex' | 'leftPage' | 'rightPage'>
  ) => {
    const spreadIndex = spreads.length;
    const leftPage = pageNum;
    const rightPage = pageNum + 1;
    pageNum += 2;
    spreads.push({
      ...item,
      spreadIndex,
      leftPage,
      rightPage,
    } as BookSpreadDescriptor);
  };

  pushSpread({ type: 'toc', chapterId: 'TOC', label: '속표지 · 목차' });
  pushSpread({ type: 'preface', chapterId: 'I', label: `I. ${data.preface.title}` });
  pushSpread({ type: 'synopsis', chapterId: 'II', label: `II. ${data.synopsisSection.title}` });
  pushSpread({ type: 'intent', chapterId: 'III', label: `III. ${data.intentSection.title}` });

  const charCount = Math.max(1, data.charactersSection.items.length);
  for (let i = 0; i < charCount; i++) {
    const char = data.charactersSection.items[i];
    pushSpread({
      type: 'character',
      chapterId: 'IV',
      label: char ? `IV. ${char.name}` : `IV. ${data.charactersSection.title}`,
      characterIndex: i,
    });
  }

  // Timeline: Spread 0 has Chapter V intro on left + entries 0..1 on right.
  // Subsequent spreads hold 4 entries each (2 left + 2 right).
  const timelineCount = data.timelineSection.entries.length;
  const totalTimelinePages = timelineCount <= 2 ? 1 : 1 + Math.ceil((timelineCount - 2) / 4);
  for (let t = 0; t < totalTimelinePages; t++) {
    pushSpread({
      type: 'timeline',
      chapterId: 'V',
      label: `V. ${data.timelineSection.title}`,
      timelinePage: t,
      totalTimelinePages,
    });
  }

  // Still cuts: 2 items per spread, plus 1 final slot reserved for the closing line
  const stillSlotCount = data.stillCutsSection.items.length + 1;
  const totalStillPages = Math.max(1, Math.ceil(stillSlotCount / 2));
  for (let s = 0; s < totalStillPages; s++) {
    pushSpread({
      type: 'stillCuts',
      chapterId: 'VI',
      label: `VI. ${data.stillCutsSection.title}`,
      stillPage: s,
      totalStillPages,
    });
  }

  pushSpread({ type: 'colophon', chapterId: 'VII', label: `VII. ${data.colophonSection.title}` });

  return spreads;
}

export function getChapterStartSpread(
  spreads: BookSpreadDescriptor[],
  chapterId: TocChapterMeta['chapterId'] | 'COVER' | 'TOC'
): { spreadIndex: number; pageNumber: number } {
  const found = spreads.find((s) => s.chapterId === chapterId);
  if (!found) return { spreadIndex: 0, pageNumber: 1 };
  return {
    spreadIndex: found.spreadIndex,
    pageNumber: found.type === 'cover' ? 0 : found.leftPage,
  };
}
