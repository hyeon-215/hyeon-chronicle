import { CodexBookData, TocChapterMeta } from '../types/codex';

export type BookSpreadDescriptor =
  | { type: 'cover'; spreadIndex: number; chapterId: 'COVER'; label: string }
  | {
      type: 'toc';
      spreadIndex: number;
      chapterId: 'TOC';
      label: string;
      leftPage: number;
      rightPage: number;
    }
  | {
      type: 'preface';
      spreadIndex: number;
      chapterId: 'I';
      label: string;
      leftPage: number;
      rightPage: number;
    }
  | {
      type: 'synopsis';
      spreadIndex: number;
      chapterId: 'II';
      label: string;
      leftPage: number;
      rightPage: number;
    }
  | {
      type: 'intent';
      spreadIndex: number;
      chapterId: 'III';
      label: string;
      leftPage: number;
      rightPage: number;
    }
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
      startEntryIndex: number;
      leftEntriesCount: number;
      rightEntriesCount: number;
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
    };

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

  pushSpread({ type: 'toc', chapterId: 'TOC', label: '차례' });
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

  // Timeline: Spread 0 = Intro + etching plate on left, first 2 entries on right.
  // Subsequent spreads = 2 entries on left, 2 entries on right (zero-scroll guaranteed).
  const timelineCount = data.timelineSection.entries.length;
  const extraTimelineSpreads = timelineCount > 2 ? Math.ceil((timelineCount - 2) / 4) : 0;
  const totalTimelinePages = 1 + extraTimelineSpreads;

  for (let t = 0; t < totalTimelinePages; t++) {
    if (t === 0) {
      pushSpread({
        type: 'timeline',
        chapterId: 'V',
        label: `V. ${data.timelineSection.title}`,
        timelinePage: t,
        totalTimelinePages,
        startEntryIndex: 0,
        leftEntriesCount: 0,
        rightEntriesCount: Math.min(2, timelineCount),
      });
    } else {
      const startEntryIndex = 2 + (t - 1) * 4;
      pushSpread({
        type: 'timeline',
        chapterId: 'V',
        label: `V. ${data.timelineSection.title}`,
        timelinePage: t,
        totalTimelinePages,
        startEntryIndex,
        leftEntriesCount: 2,
        rightEntriesCount: 2,
      });
    }
  }

  // Still cuts: 2 items per spread, plus 1 final closing page (with main animation link)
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
