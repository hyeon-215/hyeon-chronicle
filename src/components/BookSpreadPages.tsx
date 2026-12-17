import React from 'react';
import { Expand, RotateCcw } from 'lucide-react';
import { CodexBookData, TimelineIllustrationKey } from '../types/codex';
import {
  BookPageDescriptor,
  BookSpreadDescriptor,
  getChapterStartSpread,
  getPageTargetSpread,
} from '../utils/bookPagination';
import {
  ArchivalPlateImage,
  BookFleuron,
  CharacterWoodcutPortrait,
  FluteEngravingVignette,
  GoldBotanicalHeadpiece,
  GoldTailpieceBand,
  IlluminatedDropCap,
  StillCutWoodcutPlaceholder,
  TimelineWoodcutIllustration,
  TocVineHeadpiece,
  WaxSealEmblem,
} from './OrnamentalSvg';

interface BookSpreadPagesProps {
  spread: BookSpreadDescriptor;
  allSpreads: BookSpreadDescriptor[];
  data: CodexBookData;
  mobileLeaf: 'left' | 'right';
  onGoToSpread: (index: number, leaf?: 'left' | 'right') => void;
  onOpenLightbox: (stillIndex: number) => void;
  onOpenVideo: () => void;
}

const PAPER_CLASSES = [
  'aged-paper-1',
  'aged-paper-2',
  'aged-paper-3',
  'aged-paper-4',
  'aged-paper-5',
  'aged-paper-6',
] as const;

const TIMELINE_KEYS: TimelineIllustrationKey[] = [
  'seed',
  'script',
  'visual',
  'storyboard',
  'animation',
  'post',
];

const CHAR_KEYS = ['piper', 'johannes', 'finn', 'theo'] as const;
const CHAR_ORDINALS = ['첫째 인물', '둘째 인물', '셋째 인물', '넷째 인물'] as const;

function getPaperClass(spreadIndex: number, side: 'left' | 'right'): string {
  const idx = (spreadIndex * 2 + (side === 'right' ? 1 : 0)) % PAPER_CLASSES.length;
  return PAPER_CLASSES[idx];
}

function splitFirstChar(text: string): { first: string; rest: string } {
  const trimmed = text.trimStart();
  if (!trimmed) return { first: '', rest: '' };
  const chars = Array.from(trimmed);
  return {
    first: chars[0] ?? '',
    rest: chars.slice(1).join(''),
  };
}

function PageChrome({
  side,
  spreadIndex,
  pageNumber,
  children,
}: {
  side: 'left' | 'right';
  spreadIndex: number;
  pageNumber: number;
  children: React.ReactNode;
}) {
  const isLeft = side === 'left';
  const paperClass = getPaperClass(spreadIndex, side);

  return (
    <div
      className={`relative flex flex-col justify-between h-full px-6 sm:px-8 py-5 sm:py-6 ${paperClass} ${
        isLeft ? 'page-verso-shadow' : 'page-recto-shadow'
      } text-[#241d16] lg:overflow-hidden`}
    >
      {/* Subtle organic paper fiber grain & faint foxing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 paper-grain-overlay opacity-80"
      />

      {/* Main Content Area — Grow on Mobile, Clean Fixed Spread Height on Desktop */}
      <div className="relative z-10 flex-1 min-h-0 flex flex-col lg:overflow-hidden">
        {children}
      </div>

      {/* Centered Classical Folio Number (Reference 3 style) */}
      <div className="relative z-10 pt-2 flex items-center justify-center text-[11px] tracking-[0.18em] text-[#5c4d3c]">
        <span className="tabular-nums" style={{ fontFamily: 'var(--font-display)' }}>
          {pageNumber}
        </span>
      </div>
    </div>
  );
}

export function BookSpreadPages({
  spread,
  allSpreads,
  data,
  mobileLeaf,
  onGoToSpread,
  onOpenLightbox,
  onOpenVideo,
}: BookSpreadPagesProps) {
  if (!spread.leftPage || !spread.rightPage) return null;

  const renderPageContent = (page: BookPageDescriptor): React.ReactNode => {
    switch (page.kind) {
      // 1면 — 차례 (Reference 2 layout + Reference 3 gold/ink vine ornament)
      case 'toc': {
        const finaleTarget = getChapterStartSpread(allSpreads, 'FINALE');
        const characterEntries = data.charactersSection.items.map((ch, idx) => ({
          id: ch.id,
          name: ch.name,
          roleLabel: ch.roleLabel,
          target: getPageTargetSpread(
            allSpreads,
            (pg) => pg.kind === 'character' && pg.characterIndex === idx
          ),
        }));
        const tocRows = [
          ...data.innerTitle.chapters.map((ch) => {
            const target = getChapterStartSpread(allSpreads, ch.chapterId);
            return {
              id: ch.chapterId,
              numeral: `${ch.romanNumeral}.`,
              title: ch.title,
              desc: ch.shortDesc,
              target,
            };
          }),
          {
            id: 'FINALE',
            numeral: '',
            title: '본편 애니메이션 감상',
            desc: '마지막 장 상영관 바로가기',
            target: finaleTarget,
          },
        ];

        return (
          <div className="flex flex-col h-full px-2 sm:px-4 py-1">
            {/* Fixed Top Headpiece & Title */}
            <div className="shrink-0">
              <TocVineHeadpiece className="w-[215px] sm:w-[245px] h-auto mx-auto mb-2" />

              <h2 className="text-center text-lg sm:text-[20px] font-semibold tracking-[0.22em] text-[#241c14]">
                {data.innerTitle.tocTitle}
              </h2>
            </div>

            {/* Lower Balanced Body Slot */}
            <div className="codex-lower-body-slot">
              <div className="flex justify-end pr-1 pb-1 text-[11px] tracking-[0.16em] text-[#6d5940]">
                <span>쪽</span>
              </div>

              <ol className="space-y-0.5">
                {tocRows.map((row) => (
                  <li key={row.id}>
                    <button
                      type="button"
                      onClick={() => onGoToSpread(row.target.spreadIndex, row.target.leaf)}
                      className="group w-full flex items-baseline gap-2 py-1 px-1.5 -mx-1.5 text-left transition-colors hover:bg-[#3f3326]/6 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#b99036]"
                    >
                      <span
                        className="w-7 text-right text-[13px] font-medium text-[#8b2b27] shrink-0 tabular-nums"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {row.numeral}
                      </span>
                      <span className="text-[13.5px] sm:text-[14.5px] font-medium text-[#241c14] group-hover:text-[#8b2b27] transition-colors shrink-0">
                        {row.title}
                      </span>
                      <span className="hidden sm:inline text-[11px] text-[#75624c] truncate">
                        · {row.desc}
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex-1 border-b border-dotted border-[#7a6448]/35 mx-1"
                      />
                      <span
                        className="text-[13px] text-[#3a2e22] tabular-nums shrink-0"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {row.target.pageNumber}
                      </span>
                    </button>

                    {row.id === 'IV' && characterEntries.length > 0 && (
                      <ol className="pl-8 pr-0.5 py-0.5 space-y-0.5">
                        {characterEntries.map((charEntry) => (
                          <li key={charEntry.id}>
                            <button
                              type="button"
                              onClick={() =>
                                onGoToSpread(
                                  charEntry.target.spreadIndex,
                                  charEntry.target.leaf
                                )
                              }
                              className="group w-full flex items-baseline gap-1.5 py-0.5 px-1 -mx-1 text-left transition-colors hover:bg-[#3f3326]/6 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#b99036]"
                            >
                              <span className="text-[11.5px] sm:text-[12px] text-[#3a2e22] group-hover:text-[#8b2b27] transition-colors shrink-0">
                                {charEntry.name}
                              </span>
                              {charEntry.roleLabel && (
                                <span className="text-[10.5px] text-[#7a6448] shrink-0">
                                  ({charEntry.roleLabel})
                                </span>
                              )}
                              <span
                                aria-hidden="true"
                                className="flex-1 border-b border-dotted border-[#7a6448]/28 mx-1"
                              />
                              <span
                                className="text-[11.5px] text-[#5c4d3c] tabular-nums shrink-0"
                                style={{ fontFamily: 'var(--font-display)' }}
                              >
                                {charEntry.target.pageNumber}
                              </span>
                            </button>
                          </li>
                        ))}
                      </ol>
                    )}
                  </li>
                ))}
              </ol>
            </div>

            <div className="shrink-0 pt-2 space-y-1.5">
              <GoldTailpieceBand className="w-[220px] sm:w-[250px] h-3.5 mx-auto opacity-85" />
            </div>
          </div>
        );
      }

      // 2면 — 책머리 (Reference 3 style: symmetrical gold/ink headpiece + illuminated drop cap + tailpiece)
      case 'preface': {
        const firstPara = data.preface.paragraphs[0] ?? '';
        const { first, rest } = splitFirstChar(firstPara);
        const otherParas = data.preface.paragraphs.slice(1);

        return (
          <div className="flex flex-col h-full px-1 sm:px-3 py-1">
            {/* Fixed Top Headpiece, Title & Subheading */}
            <div className="shrink-0">
              <GoldBotanicalHeadpiece className="w-[235px] sm:w-[265px] h-auto mx-auto mb-2.5" />

              <div className="text-center">
                <h2 className="text-lg sm:text-[21px] font-semibold tracking-[0.14em] text-[#241c14]">
                  {data.preface.title}
                </h2>
                <p className="text-[11px] tracking-[0.2em] text-[#6d5940] mt-1">
                  {data.preface.romanNumeral}. {data.preface.subtitle}
                </p>
              </div>
            </div>

            {/* Lower Balanced Body Slot */}
            <div className="codex-lower-body-slot">
              <div className="space-y-3 text-[13.5px] sm:text-[14px] leading-[1.78] text-[#241d16]">
                {firstPara && (
                  <p className="clearfix">
                    <IlluminatedDropCap letter={first} />
                    {rest}
                  </p>
                )}
                {otherParas.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            <div className="shrink-0 pt-2">
              <GoldTailpieceBand className="w-full max-w-[260px] h-3.5 mx-auto opacity-85" />
            </div>
          </div>
        );
      }

      // 3면 — 시놉시스 (Reference 3 style: condensed 1-page zero-scroll prose)
      case 'synopsis': {
        const firstPara = data.synopsisSection.paragraphs[0] ?? '';
        const { first, rest } = splitFirstChar(firstPara);
        const otherParas = data.synopsisSection.paragraphs.slice(1);

        return (
          <div className="flex flex-col h-full px-1 sm:px-3 py-1">
            {/* Fixed Top Headpiece, Title & Subheading */}
            <div className="shrink-0">
              <GoldBotanicalHeadpiece className="w-[230px] sm:w-[258px] h-auto mx-auto mb-2.5" />

              <div className="text-center">
                <h2 className="text-lg sm:text-[20px] font-semibold tracking-[0.1em] text-[#241c14]">
                  {data.synopsisSection.title}
                </h2>
                <p className="text-[11px] tracking-[0.2em] text-[#6d5940] mt-1">
                  {data.synopsisSection.romanNumeral}. {data.synopsisSection.subtitle}
                </p>
              </div>
            </div>

            {/* Lower Balanced Body Slot (Aligned to Page 4's Starting Height) */}
            <div className="codex-lower-body-slot codex-lower-body-slot--align-intent">
              <div className="space-y-2.5 text-[12.5px] sm:text-[13px] leading-[1.72] text-[#241d16]">
                {firstPara && (
                  <p className="clearfix">
                    <IlluminatedDropCap letter={first} />
                    {rest}
                  </p>
                )}
                {otherParas.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            <div className="shrink-0 pt-2">
              <GoldTailpieceBand className="w-full max-w-[260px] h-3.5 mx-auto opacity-85" />
            </div>
          </div>
        );
      }

      // 4면 — 연출의도 (Reference 3 style + closing question)
      case 'intent': {
        const firstPara = data.intentSection.paragraphs[0] ?? '';
        const { first, rest } = splitFirstChar(firstPara);
        const otherParas = data.intentSection.paragraphs.slice(1);

        return (
          <div className="flex flex-col h-full px-1 sm:px-3 py-1">
            {/* Fixed Top Headpiece, Title & Subheading */}
            <div className="shrink-0">
              <GoldBotanicalHeadpiece className="w-[230px] sm:w-[258px] h-auto mx-auto mb-2.5" />

              <div className="text-center">
                <h2 className="text-lg sm:text-[20px] font-semibold tracking-[0.1em] text-[#241c14]">
                  {data.intentSection.title}
                </h2>
                <p className="text-[11px] tracking-[0.2em] text-[#6d5940] mt-1">
                  {data.intentSection.romanNumeral}. {data.intentSection.subtitle}
                </p>
              </div>
            </div>

            {/* Lower Balanced Body Slot (Aligned to Page 3's Exact Starting Height) */}
            <div className="codex-lower-body-slot codex-lower-body-slot--align-intent">
              <div className="space-y-2.5 text-[12.5px] sm:text-[13px] leading-[1.72] text-[#241d16]">
                {firstPara && (
                  <p className="clearfix">
                    <IlluminatedDropCap letter={first} />
                    {rest}
                  </p>
                )}
                {otherParas.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {data.intentSection.closingQuestion && (
                <div className="mt-4 pt-3 border-t border-[#c69e42]/45 text-center">
                  <p className="text-[13.5px] sm:text-[14.5px] font-semibold text-[#8b2b27]">
                    {data.intentSection.closingQuestion}
                  </p>
                </div>
              )}
            </div>

            <div className="shrink-0 pt-2">
              <GoldTailpieceBand className="w-full max-w-[260px] h-3.5 mx-auto opacity-85" />
            </div>
          </div>
        );
      }

      // 5~8면 — 인물 소개 (상단 제목·부제 고정 → 중간 실루엣 + 하단 소개글 균등 여유 배치)
      case 'character': {
        const char = data.charactersSection.items[page.characterIndex];
        if (!char) {
          return (
            <div className="flex items-center justify-center h-full text-xs text-[#6a5946]">
              등록된 인물 정보가 없습니다.
            </div>
          );
        }

        const charKey =
          char.defaultIllustrationKey ?? CHAR_KEYS[page.characterIndex % CHAR_KEYS.length];
        const ordinal = CHAR_ORDINALS[page.characterIndex] ?? `${char.orderLabel}번 인물`;

        return (
          <div className="flex flex-col h-full px-1 sm:px-3 py-1">
            {/* Fixed Top: Delicate Ref 3 gold rule + Ref 4 crimson rubricated title */}
            <div className="shrink-0 text-center">
              <p className="text-[10.5px] tracking-[0.18em] text-[#7a6448] mb-0.5">
                IV. 이야기 속 인물 · {ordinal}
              </p>
              <h2 className="text-[17px] sm:text-[19px] font-semibold tracking-[0.06em] text-[#9e2a2b]">
                {char.name}
                {char.roleLabel && (
                  <span className="text-[13px] font-medium text-[#6e5a44] ml-1.5">
                    · {char.roleLabel}
                  </span>
                )}
              </h2>
              <p className="text-[11px] text-[#5e4d3a] mt-0.5">{char.role}</p>
            </div>

            {/* Evenly Spaced Silhouette Image & Character Prose (Page 7 Locked to Page 8 Coordinates) */}
            <div
              className={`codex-character-stage ${
                page.characterIndex === 2 ? 'codex-character-stage--match-right' : ''
              }`}
            >
              <div className="w-full max-w-[275px] sm:max-w-[295px] mx-auto">
                <ArchivalPlateImage
                  src={char.portraitImage}
                  alt={char.name}
                  variant="portrait"
                  frameless
                  className="w-full h-[178px] sm:h-[192px]"
                  imgClassName="w-full h-full object-contain"
                  fallbackNode={
                    <CharacterWoodcutPortrait
                      characterKey={charKey}
                      frameless
                      className="w-full h-full"
                    />
                  }
                />
              </div>

              <div className="space-y-2.5 text-[12.5px] sm:text-[13px] leading-[1.7] text-[#241d16]">
                {char.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            <div className="shrink-0 pt-2">
              <GoldTailpieceBand className="w-full max-w-[220px] h-3 mx-auto opacity-80" />
            </div>
          </div>
        );
      }

      // 9~11면 — 제작연보 (한 면당 2개 기록: 수직 중앙 정렬 + 상하 50:50 균등 분할)
      case 'timeline': {
        const entries = data.timelineSection.entries.slice(
          page.startIndex,
          page.startIndex + page.count
        );
        const gridClass =
          entries.length === 2
            ? 'book-two-slot-grid gap-3 sm:gap-4'
            : 'book-single-slot-grid';
        const imgHeightClass = 'h-[104px] sm:h-[118px] lg:h-[128px]';

        return (
          <div className="flex flex-col h-full px-1 sm:px-2.5 py-1">
            {page.showHeading ? (
              <div className="shrink-0 text-center h-[60px] sm:h-[64px] flex flex-col justify-end mb-2">
                <TocVineHeadpiece className="w-[152px] h-auto mx-auto mb-1" />
                <h2 className="text-[16px] sm:text-[18px] font-semibold tracking-[0.16em] text-[#9e2a2b]">
                  {data.timelineSection.title}
                </h2>
              </div>
            ) : (
              <div className="shrink-0 text-center h-[60px] sm:h-[64px] flex flex-col justify-end mb-2">
                <div className="pb-1 border-b border-[#c69e42]/35">
                  <span className="text-[11px] tracking-[0.16em] text-[#9e2a2b]">
                    V. {data.timelineSection.title}
                  </span>
                </div>
              </div>
            )}

            <div className={`flex-1 min-h-0 ${gridClass}`}>
              {entries.map((entry, idx) => {
                const absIdx = page.startIndex + idx;
                const fallbackKey =
                  entry.defaultIllustrationKey ??
                  TIMELINE_KEYS[absIdx % TIMELINE_KEYS.length];

                return (
                  <div
                    key={entry.id}
                    className="h-full min-h-0 flex flex-col justify-start pt-4 sm:pt-5 lg:pt-6"
                  >
                    <article className="space-y-1.5">
                      {/* Top: Woodcut / Uploaded Image */}
                      <ArchivalPlateImage
                        src={entry.image}
                        alt={entry.recordLabel}
                        variant="timeline"
                        className={`w-full ${imgHeightClass}`}
                        fallbackNode={
                          <TimelineWoodcutIllustration
                            kind={fallbackKey}
                            className="w-full h-full"
                          />
                        }
                      />

                      {/* Bottom: Record Title + Description */}
                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="text-[13px] sm:text-[13.5px] font-semibold text-[#9e2a2b]">
                            {entry.recordLabel}
                          </h3>
                          <span className="text-[11px] text-[#6d5940] shrink-0">
                            {entry.subtitle}
                          </span>
                        </div>
                        <p className="text-[11.5px] sm:text-[12px] leading-[1.58] text-[#241d16] mt-0.5">
                          {entry.description}
                        </p>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>

            <div className="shrink-0 pt-2">
              <GoldTailpieceBand className="w-full max-w-[210px] h-3 mx-auto opacity-75" />
            </div>
          </div>
        );
      }

      // 12~14면 — 아카이브 스틸컷 (12·13면: 상하 50:50 균등 2분할 / 14면: 단일 장면 중앙 배치)
      case 'stillCuts': {
        const items = data.stillCutsSection.items.slice(
          page.startIndex,
          page.startIndex + page.count
        );
        const isSingleStill = items.length === 1 && !page.showHeading;

        return (
          <div className="flex flex-col h-full px-1 sm:px-2.5 py-1">
            {page.showHeading ? (
              <div className="shrink-0 text-center mb-2">
                <h2 className="text-[16px] sm:text-[18px] font-semibold tracking-[0.14em] text-[#9e2a2b]">
                  {data.stillCutsSection.title}
                </h2>
                <p className="text-[10.5px] tracking-[0.18em] text-[#6d5940]">
                  VI. {data.stillCutsSection.subtitle}
                </p>
              </div>
            ) : (
              <div className="shrink-0 text-center mb-2 pb-1 border-b border-[#c69e42]/35">
                <span className="text-[11px] tracking-[0.16em] text-[#9e2a2b]">
                  VI. {data.stillCutsSection.title}
                </span>
              </div>
            )}

            {isSingleStill ? (
              <div className="flex-1 min-h-0 flex flex-col justify-center">
                {items.map((item, idx) => {
                  const absIdx = page.startIndex + idx;
                  const hasImage = Boolean(item.image);

                  return (
                    <article key={item.id} className="space-y-2.5">
                      {hasImage ? (
                        <button
                          type="button"
                          onClick={() => onOpenLightbox(absIdx)}
                          aria-label={`${item.sceneNumber}. ${item.title} 크게 보기`}
                          className="group relative w-full text-left block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9e2a2b]"
                        >
                          <ArchivalPlateImage
                            src={item.image}
                            alt={item.title}
                            className="w-full h-[210px] sm:h-[235px]"
                          />
                          <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 text-[10.5px] bg-[#2b0a0e]/88 text-[#f0e8d4] border border-[#d4af37]/40 opacity-90 group-hover:opacity-100 transition-opacity">
                            <Expand className="w-3 h-3" />
                            확대
                          </span>
                        </button>
                      ) : (
                        <div className="w-full h-[210px] sm:h-[235px]">
                          <StillCutWoodcutPlaceholder
                            sceneNumber={item.sceneNumber}
                            className="w-full h-full"
                          />
                        </div>
                      )}

                      <div>
                        <h3 className="text-[13.5px] sm:text-[14.5px] font-semibold text-[#9e2a2b]">
                          {item.sceneNumber}. {item.title}
                        </h3>
                        <p className="text-[12.5px] leading-[1.64] text-[#241d16] mt-0.5">
                          {item.description}
                        </p>
                      </div>
                    </article>
                  );
                })}

                <div className="mt-6 text-center space-y-2">
                  <FluteEngravingVignette className="w-36 h-7 mx-auto opacity-80" />
                  <p className="text-[12.5px] italic text-[#5c4d3c]">
                    {data.stillCutsSection.closingLine}
                  </p>
                </div>
              </div>
            ) : (
              <div
                className={`flex-1 min-h-0 ${
                  items.length === 2
                    ? 'book-two-slot-grid gap-3 sm:gap-4'
                    : 'book-single-slot-grid'
                }`}
              >
                {items.map((item, idx) => {
                  const absIdx = page.startIndex + idx;
                  const hasImage = Boolean(item.image);
                  const imgHeightClass = page.showHeading
                    ? 'h-[126px] sm:h-[144px] lg:h-[156px]'
                    : 'h-[134px] sm:h-[152px] lg:h-[164px]';

                  return (
                    <div
                      key={item.id}
                      className="h-full min-h-0 flex flex-col justify-center"
                    >
                      <article className="space-y-1.5">
                        {hasImage ? (
                          <button
                            type="button"
                            onClick={() => onOpenLightbox(absIdx)}
                            aria-label={`${item.sceneNumber}. ${item.title} 크게 보기`}
                            className="group relative w-full text-left block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9e2a2b]"
                          >
                            <ArchivalPlateImage
                              src={item.image}
                              alt={item.title}
                              className={`w-full ${imgHeightClass}`}
                            />
                            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 text-[10.5px] bg-[#2b0a0e]/88 text-[#f0e8d4] border border-[#d4af37]/40 opacity-90 group-hover:opacity-100 transition-opacity">
                              <Expand className="w-3 h-3" />
                              확대
                            </span>
                          </button>
                        ) : (
                          <div className={`w-full ${imgHeightClass}`}>
                            <StillCutWoodcutPlaceholder
                              sceneNumber={item.sceneNumber}
                              className="w-full h-full"
                            />
                          </div>
                        )}

                        <div>
                          <h3 className="text-[13px] sm:text-[14px] font-semibold text-[#9e2a2b]">
                            {item.sceneNumber}. {item.title}
                          </h3>
                          <p className="text-[12px] sm:text-[12.5px] leading-[1.6] text-[#241d16] mt-0.5">
                            {item.description}
                          </p>
                        </div>
                      </article>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="shrink-0 pt-2">
              <GoldTailpieceBand className="w-full max-w-[210px] h-3 mx-auto opacity-75" />
            </div>
          </div>
        );
      }

      // 15면 — 본편 애니메이션 링크 (맨 마지막 장: Reference 3 고전 프레임 + 인장형 링크 버튼)
      case 'videoFinale': {
        return (
          <div className="flex flex-col justify-between h-full px-2 sm:px-4 py-1">
            <div className="flex-1 flex flex-col items-center justify-between border border-[#c69e42]/55 px-4 sm:px-6 py-4 bg-[#f5eedc]/45">
              <GoldBotanicalHeadpiece className="w-[220px] sm:w-[245px] h-auto mx-auto" />

              <div className="my-auto text-center space-y-4 max-w-[290px]">
                <h2 className="text-lg sm:text-[21px] font-semibold tracking-[0.08em] text-[#241c14] whitespace-nowrap">
                  《{data.meta.title}》
                </h2>

                <FluteEngravingVignette className="w-36 h-7 mx-auto opacity-80" />

                <p className="text-[13.5px] sm:text-[14.5px] italic text-[#4c3e30] leading-relaxed">
                  {data.stillCutsSection.closingLine}
                </p>

                <BookFleuron className="w-8 h-5 mx-auto opacity-75" />

                {/* Wax-Seal Ceremonial Animation Link Button */}
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={onOpenVideo}
                    className="group inline-flex items-center gap-3 px-4 py-2.5 border border-[#8d2424]/55 bg-[#efe4ca] hover:bg-[#e5d5b1] text-[#241c14] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8d2424]"
                  >
                    <WaxSealEmblem className="w-9 h-9 shrink-0 transition-transform duration-200 group-hover:scale-105" />
                    <div className="text-left">
                      <span className="block text-[13px] font-semibold text-[#8d2424]">
                        {data.meta.externalVideoButtonLabel}
                      </span>
                      <span className="block text-[11px] text-[#5e4d3a]">
                        {data.meta.externalVideoUrl
                          ? '영상 상영관으로 바로 이동합니다'
                          : '영상 주소를 연결해 감상하세요'}
                      </span>
                    </div>
                  </button>
                </div>
              </div>

              <GoldTailpieceBand className="w-full max-w-[220px] h-3.5 mx-auto opacity-85" />
            </div>
          </div>
        );
      }

      case 'backCoverEndpaper':
        return null;
    }
  };

  const renderBackCoverEndpaper = () => (
    <div
      className="relative flex flex-col items-center justify-between h-full px-8 py-8 text-center text-[#d4af37] worn-cloth-binding-texture overflow-hidden"
      style={{
        background: 'linear-gradient(155deg, #4a151b 0%, #380f14 55%, #2b0a0e 100%)',
        boxShadow: 'inset 24px 0 36px -14px rgba(16, 4, 6, 0.52)',
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-5 border border-[#d4af37]/25 pointer-events-none"
      />
      <span className="relative z-10 text-[11px] tracking-[0.2em] opacity-60">
        {data.meta.studioImprint}
      </span>

      <div className="relative z-10 my-auto space-y-4">
        <BookFleuron className="w-8 h-5 mx-auto opacity-65" />
        <p className="text-xs tracking-[0.14em] text-[#d7c9a6]/80">
          이야기의 마지막 장입니다
        </p>
        <button
          type="button"
          onClick={() => onGoToSpread(0, 'left')}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs tracking-wider border border-[#d4af37]/40 text-[#d4af37] hover:bg-white/5 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          겉표지로 책 덮기
        </button>
      </div>

      <span className="relative z-10 text-[11px] tracking-[0.2em] opacity-60 tabular-nums">
        {data.meta.year}
      </span>
    </div>
  );

  const renderSlot = (page: BookPageDescriptor, side: 'left' | 'right') => {
    if (page.kind === 'backCoverEndpaper') {
      return renderBackCoverEndpaper();
    }
    return (
      <PageChrome
        side={side}
        spreadIndex={spread.spreadIndex}
        pageNumber={page.pageNumber}
      >
        {renderPageContent(page)}
      </PageChrome>
    );
  };

  const hasInteractiveRightPage = spread.rightPage.kind !== 'backCoverEndpaper';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 w-full h-full">
      <div
        className={`h-full min-h-0 ${
          mobileLeaf === 'left' || !hasInteractiveRightPage ? 'block' : 'hidden lg:block'
        } border-b lg:border-b-0 lg:border-r border-[#4b3e30]/24`}
      >
        {renderSlot(spread.leftPage, 'left')}
      </div>

      <div
        className={`h-full min-h-0 ${
          mobileLeaf === 'right' && hasInteractiveRightPage ? 'block' : 'hidden lg:block'
        }`}
      >
        {renderSlot(spread.rightPage, 'right')}
      </div>
    </div>
  );
}
