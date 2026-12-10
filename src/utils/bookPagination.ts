import { CodexBookData, TocChapterMeta } from '../types/codex';

export type BookPageDescriptor =
  | { kind: 'toc'; pageNumber: number }
  | { kind: 'preface'; pageNumber: number }
  | { kind: 'synopsis'; pageNumber: number }
  | { kind: 'intent'; pageNumber: number }
  | { kind: 'character'; pageNumber: number; characterIndex: number }
  | { kind: 'timeline'; pageNumber: number; startIndex: number; count: number; showHeading: boolean }
  | { kind: 'stillCuts'; pageNumber: number; startIndex: number; count: number; showHeading: boolean }
  | { kind: 'videoFinale'; pageNumber: number }
  | { kind: 'backCoverEndpaper'; pageNumber: 0 };

export interface BookSpreadDescriptor {
  spreadIndex: number;
  chapterId: 'COVER' | 'TOC' | 'I' | 'II' | 'III' | 'IV' | 'V' | 'VI' | 'FINALE';
  label: string;
  leftPage: BookPageDescriptor | null;
  rightPage: BookPageDescriptor | null;
}

/**
 * Exact 15-page layout matching the user's specification:
 * - Spread 0: Cover (겉표지)
 * - Spread 1: Page 1 (차례) | Page 2 (책머리)
 * - Spread 2: Page 3 (시놉시스) | Page 4 (연출의도)
 * - Spread 3: Page 5 (인물 1: 사나이) | Page 6 (인물 2: 요하네스)
 * - Spread 4: Page 7 (인물 3: 테오) | Page 8 (인물 4: 핀)
 * - Spread 5: Page 9 (제작연보 1·2) | Page 10 (제작연보 3·4)
 * - Spread 6: Page 11 (제작연보 5·6) | Page 12 (스틸컷 1·2)
 * - Spread 7: Page 13 (스틸컷 3·4) | Page 14 (스틸컷 5)
 * - Spread 8: Page 15 (본편 애니메이션 링크) | Back Cover Inner Board (no blank paper page)
 */
export function buildBookSpreads(data: CodexBookData): BookSpreadDescriptor[] {
  const pages: Exclude<BookPageDescriptor, { kind: 'backCoverEndpaper' }>[] = [];
  let p = 1;

  // 1면: 차례
  pages.push({ kind: 'toc', pageNumber: p++ });
  // 2면: 책머리
  pages.push({ kind: 'preface', pageNumber: p++ });
  // 3면: 시놉시스
  pages.push({ kind: 'synopsis', pageNumber: p++ });
  // 4면: 연출의도
  pages.push({ kind: 'intent', pageNumber: p++ });

  // 5~8면: 등장인물 (1인 1면)
  const charCount = Math.max(1, data.charactersSection.items.length);
  for (let i = 0; i < charCount; i++) {
    pages.push({ kind: 'character', pageNumber: p++, characterIndex: i });
  }

  // 9~11면: 제작연보 (한 면당 2개씩)
  const tlCount = data.timelineSection.entries.length;
  for (let i = 0; i < tlCount; i += 2) {
    pages.push({
      kind: 'timeline',
      pageNumber: p++,
      startIndex: i,
      count: Math.min(2, tlCount - i),
      showHeading: i === 0,
    });
  }

  // 12~14면: 아카이브 스틸컷 (한 면당 2개씩)
  const stillCount = data.stillCutsSection.items.length;
  for (let i = 0; i < stillCount; i += 2) {
    pages.push({
      kind: 'stillCuts',
      pageNumber: p++,
      startIndex: i,
      count: Math.min(2, stillCount - i),
      showHeading: i === 0,
    });
  }

  // 15면: 본편 애니메이션 링크 (맨 마지막 장)
  pages.push({ kind: 'videoFinale', pageNumber: p++ });

  const spreads: BookSpreadDescriptor[] = [
    {
      spreadIndex: 0,
      chapterId: 'COVER',
      label: '겉표지',
      leftPage: null,
      rightPage: null,
    },
  ];

  const getPageLabel = (pg: BookPageDescriptor): string => {
    switch (pg.kind) {
      case 'toc':
        return '차례';
      case 'preface':
        return `I. ${data.preface.title}`;
      case 'synopsis':
        return `II. ${data.synopsisSection.title}`;
      case 'intent':
        return `III. ${data.intentSection.title}`;
      case 'character': {
        const ch = data.charactersSection.items[pg.characterIndex];
        return ch ? `IV. ${ch.name}` : `IV. ${data.charactersSection.title}`;
      }
      case 'timeline':
        return `V. ${data.timelineSection.title}`;
      case 'stillCuts':
        return `VI. ${data.stillCutsSection.title}`;
      case 'videoFinale':
        return '본편 애니메이션';
      case 'backCoverEndpaper':
        return '뒷표지';
    }
  };

  const getPageChapterId = (
    pg: BookPageDescriptor
  ): BookSpreadDescriptor['chapterId'] => {
    switch (pg.kind) {
      case 'toc':
        return 'TOC';
      case 'preface':
        return 'I';
      case 'synopsis':
        return 'II';
      case 'intent':
        return 'III';
      case 'character':
        return 'IV';
      case 'timeline':
        return 'V';
      case 'stillCuts':
        return 'VI';
      case 'videoFinale':
      case 'backCoverEndpaper':
        return 'FINALE';
    }
  };

  for (let i = 0; i < pages.length; i += 2) {
    const left = pages[i];
    const hasRight = i + 1 < pages.length;
    const right: BookPageDescriptor = hasRight
      ? pages[i + 1]
      : { kind: 'backCoverEndpaper', pageNumber: 0 };
    const spreadIndex = spreads.length;

    const label = hasRight
      ? `${getPageLabel(left)} · ${getPageLabel(right)}`
      : getPageLabel(left);

    spreads.push({
      spreadIndex,
      chapterId: getPageChapterId(left),
      label,
      leftPage: left,
      rightPage: right,
    });
  }

  return spreads;
}

export function getPageTargetSpread(
  spreads: BookSpreadDescriptor[],
  matcher: (pg: BookPageDescriptor) => boolean
): { spreadIndex: number; leaf: 'left' | 'right'; pageNumber: number } {
  for (const sp of spreads) {
    if (sp.leftPage && matcher(sp.leftPage)) {
      return {
        spreadIndex: sp.spreadIndex,
        leaf: 'left',
        pageNumber: sp.leftPage.pageNumber,
      };
    }
    if (sp.rightPage && matcher(sp.rightPage)) {
      return {
        spreadIndex: sp.spreadIndex,
        leaf: 'right',
        pageNumber: sp.rightPage.pageNumber,
      };
    }
  }
  return { spreadIndex: 0, leaf: 'left', pageNumber: 1 };
}

export function getChapterStartSpread(
  spreads: BookSpreadDescriptor[],
  chapterId: TocChapterMeta['chapterId'] | 'COVER' | 'TOC' | 'FINALE'
): { spreadIndex: number; leaf: 'left' | 'right'; pageNumber: number } {
  if (chapterId === 'COVER') {
    return { spreadIndex: 0, leaf: 'left', pageNumber: 0 };
  }
  const kindMap: Record<string, BookPageDescriptor['kind']> = {
    TOC: 'toc',
    I: 'preface',
    II: 'synopsis',
    III: 'intent',
    IV: 'character',
    V: 'timeline',
    VI: 'stillCuts',
    FINALE: 'videoFinale',
  };
  const targetKind = kindMap[chapterId];
  return getPageTargetSpread(spreads, (pg) => pg.kind === targetKind);
}
