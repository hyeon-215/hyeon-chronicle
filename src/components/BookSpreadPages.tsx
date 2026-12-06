import React from 'react';
import { Expand, RotateCcw } from 'lucide-react';
import { CodexBookData, TimelineIllustrationKey } from '../types/codex';
import { BookSpreadDescriptor, getChapterStartSpread } from '../utils/bookPagination';
import {
  ArchivalPlateImage,
  BookFleuron,
  CharacterWoodcutPortrait,
  CrossroadsFluteVignette,
  FluteEngravingVignette,
  FootprintsVignette,
  ForestForkPlateSvg,
  HamelinGatePlateSvg,
  TimelineWoodcutIllustration,
  VineCornerOrnament,
  WaxSealEmblem,
  WoodcutRule,
  WorkshopAtelierPlateSvg,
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

function getPaperClass(spreadIndex: number, side: 'left' | 'right'): string {
  const idx = (spreadIndex * 2 + (side === 'right' ? 1 : 0)) % PAPER_CLASSES.length;
  return PAPER_CLASSES[idx];
}

function PageChrome({
  side,
  spreadIndex,
  runningHeader,
  pageNumber,
  children,
}: {
  side: 'left' | 'right';
  spreadIndex: number;
  runningHeader: string;
  pageNumber: number;
  children: React.ReactNode;
}) {
  const isLeft = side === 'left';
  const paperClass = getPaperClass(spreadIndex, side);

  return (
    <div
      className={`relative flex flex-col justify-between h-full px-6 sm:px-9 py-5 sm:py-7 ${paperClass} ${
        isLeft ? 'page-verso-shadow' : 'page-recto-shadow'
      } text-[#241d16] overflow-hidden`}
    >
      {/* Organic aged paper fiber grain & faint foxing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 paper-grain-overlay opacity-85"
      />

      {/* Running Header */}
      <div
        className={`relative z-10 flex items-center ${
          isLeft ? 'justify-between' : 'justify-between'
        } pb-2 mb-1.5 text-[11px] tracking-[0.1em] text-[#665643]`}
      >
        {isLeft ? (
          <>
            <span className="truncate" style={{ fontFamily: 'var(--font-body)' }}>
              {runningHeader}
            </span>
            <span
              className="tabular-nums shrink-0 ml-3 opacity-80"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {pageNumber}
            </span>
          </>
        ) : (
          <>
            <span
              className="tabular-nums shrink-0 mr-3 opacity-80"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {pageNumber}
            </span>
            <span className="truncate text-right" style={{ fontFamily: 'var(--font-body)' }}>
              {runningHeader}
            </span>
          </>
        )}
      </div>

      {/* Main Content Area — Strictly Zero Internal Scroll */}
      <div className="relative z-10 flex-1 min-h-0 overflow-hidden">
        {children}
      </div>

      {/* Quiet Folio Footer */}
      <div className="relative z-10 pt-1.5 flex items-center justify-center text-[10px] tracking-[0.2em] text-[#715f4a]/75">
        <span className="tabular-nums" style={{ fontFamily: 'var(--font-display)' }}>
          — {pageNumber} —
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
  if (spread.type === 'cover') return null;

  const renderLeftAndRight = (): {
    leftHeader: string;
    rightHeader: string;
    left: React.ReactNode;
    right: React.ReactNode;
  } => {
    switch (spread.type) {
      // 속표지 & 목차
      case 'toc': {
        return {
          leftHeader: data.meta.title,
          rightHeader: data.innerTitle.tocTitle,
          left: (
            <div className="flex flex-col items-center justify-between h-full text-center py-5 px-2">
              <VineCornerOrnament className="w-16 h-6 opacity-75" />

              <div className="my-auto space-y-4 max-w-[340px]">
                <h2 className="text-xl sm:text-[26px] font-semibold text-[#1e1711] leading-snug tracking-wide whitespace-nowrap">
                  《{data.meta.title}》
                </h2>

                <FluteEngravingVignette className="w-40 h-8 mx-auto opacity-80" />

                {data.innerTitle.epigraphQuote && (
                  <p className="text-[13px] sm:text-[13.5px] italic leading-relaxed text-[#4f4132] pt-1">
                    “{data.innerTitle.epigraphQuote}”
                  </p>
                )}

                <p className="text-[12.5px] sm:text-[13px] leading-relaxed text-[#5c4d3c]">
                  {data.innerTitle.editionLine}
                </p>
              </div>

              <div className="text-[11px] tracking-[0.12em] text-[#665643]">
                <span>{data.meta.studioImprint}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span className="tabular-nums">{data.meta.year}</span>
              </div>
            </div>
          ),
          right: (
            <div className="flex flex-col h-full justify-between py-2 sm:py-3">
              <div>
                <div className="mb-5">
                  <p className="text-[11px] tracking-[0.12em] text-[#6a5946] mb-1">
                    {data.innerTitle.tocSubtitle}
                  </p>
                  <h2 className="text-xl sm:text-2xl font-semibold text-[#1e1711]">
                    {data.innerTitle.tocTitle}
                  </h2>
                </div>

                <ol className="divide-y divide-[#4b3e30]/14 border-y border-[#4b3e30]/22">
                  {data.innerTitle.chapters.map((chapter) => {
                    const target = getChapterStartSpread(allSpreads, chapter.chapterId);
                    return (
                      <li key={chapter.chapterId}>
                        <button
                          type="button"
                          onClick={() => onGoToSpread(target.spreadIndex, 'left')}
                          className="group w-full text-left py-2.5 px-1.5 -mx-1.5 transition-colors hover:bg-[#3f3326]/6 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#4b3e30]"
                        >
                          <div className="flex items-baseline gap-2.5">
                            <span
                              className="text-sm font-medium text-[#6e3026] w-7 shrink-0 tabular-nums"
                              style={{ fontFamily: 'var(--font-display)' }}
                            >
                              {chapter.romanNumeral}.
                            </span>
                            <span className="text-[15px] font-medium text-[#1e1711] group-hover:text-[#334129] transition-colors">
                              {chapter.title}
                            </span>
                            <span
                              aria-hidden="true"
                              className="flex-1 border-b border-dotted border-[#5b4b39]/35 mx-1.5"
                            />
                            <span className="text-xs text-[#5d4e3e] tabular-nums shrink-0">
                              {target.pageNumber}쪽
                            </span>
                          </div>
                          <p className="text-xs text-[#685745] pl-9 mt-0.5">
                            {chapter.shortDesc}
                          </p>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className="flex items-center justify-between pt-3 text-xs text-[#685745]">
                <FootprintsVignette className="w-24 h-5 opacity-60" />
                <span className="italic">장 제목을 누르면 바로 펼쳐집니다</span>
              </div>
            </div>
          ),
        };
      }

      // I. 책머리에 (비대칭: 좌측 성문 동판화 + 장 제목 / 우측 장식 첫 글자 산문)
      case 'preface': {
        return {
          leftHeader: data.meta.title,
          rightHeader: `${data.preface.romanNumeral}. ${data.preface.title}`,
          left: (
            <div className="flex flex-col items-center justify-between h-full text-center px-3 py-3">
              <div className="w-full max-w-[270px] mt-1">
                <HamelinGatePlateSvg className="w-full h-auto opacity-90" />
              </div>

              <div className="my-auto py-3">
                <span
                  className="block text-2xl text-[#6e3026] mb-1"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {data.preface.romanNumeral}
                </span>
                <h2 className="text-xl sm:text-2xl font-semibold text-[#1e1711] mb-1">
                  {data.preface.title}
                </h2>
                <p className="text-xs tracking-[0.12em] text-[#665643]">
                  {data.preface.subtitle}
                </p>
              </div>

              <FluteEngravingVignette className="w-36 h-7 opacity-75 mb-1" />
            </div>
          ),
          right: (
            <div className="flex flex-col justify-center h-full py-2 sm:py-4 px-1 sm:px-2">
              <div className="space-y-4 text-[14px] sm:text-[14.5px] leading-[1.84] text-[#241d16] max-w-[54ch]">
                {data.preface.paragraphs.map((para, idx) => (
                  <p key={idx} className={idx === 0 ? 'book-drop-cap' : ''}>
                    {para}
                  </p>
                ))}
              </div>
              <div className="mt-7">
                <BookFleuron className="w-8 h-5 mx-auto opacity-70" />
              </div>
            </div>
          ),
        };
      }

      // II. 하멜른 이후의 이야기 (좌측 제목+앞3문단+발자국 / 우측 뒤3문단+갈림길 동판화)
      case 'synopsis': {
        const paras = data.synopsisSection.paragraphs;
        const splitIdx = Math.ceil(paras.length / 2);
        const leftParas = paras.slice(0, splitIdx);
        const rightParas = paras.slice(splitIdx);

        return {
          leftHeader: `${data.synopsisSection.romanNumeral}. ${data.synopsisSection.title}`,
          rightHeader: data.meta.title,
          left: (
            <div className="flex flex-col justify-between h-full py-1 sm:py-2 px-1">
              <div>
                <div className="mb-4">
                  <p className="text-xs tracking-[0.1em] text-[#6a5946] mb-0.5">
                    {data.synopsisSection.romanNumeral}. {data.synopsisSection.subtitle}
                  </p>
                  <h2 className="text-xl sm:text-[22px] font-semibold text-[#1e1711]">
                    {data.synopsisSection.title}
                  </h2>
                </div>

                <div className="space-y-3.5 text-[13.5px] sm:text-[14px] leading-[1.78] text-[#241d16]">
                  {leftParas.map((para, idx) => (
                    <p key={idx} className={idx === 0 ? 'book-drop-cap' : ''}>
                      {para}
                    </p>
                  ))}
                </div>
              </div>

              <div className="pt-3 flex justify-end">
                <FootprintsVignette className="w-28 h-5 opacity-70" />
              </div>
            </div>
          ),
          right: (
            <div className="flex flex-col justify-between h-full py-1 sm:py-2 px-1">
              <div className="space-y-3.5 text-[13.5px] sm:text-[14px] leading-[1.78] text-[#241d16]">
                {rightParas.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="pt-4 space-y-2.5">
                <ForestForkPlateSvg className="w-full h-auto opacity-88" />
                <WoodcutRule />
              </div>
            </div>
          ),
        };
      }

      // III. 이 이야기를 만든 뜻 (연출 의도)
      case 'intent': {
        const paras = data.intentSection.paragraphs;
        const splitIdx = Math.min(3, Math.ceil(paras.length / 2));
        const leftParas = paras.slice(0, splitIdx);
        const rightParas = paras.slice(splitIdx);

        return {
          leftHeader: `${data.intentSection.romanNumeral}. ${data.intentSection.title}`,
          rightHeader: data.meta.title,
          left: (
            <div className="flex flex-col justify-between h-full py-1 sm:py-2 px-1">
              <div>
                <div className="mb-5">
                  <p className="text-xs tracking-[0.1em] text-[#6a5946] mb-0.5">
                    {data.intentSection.romanNumeral}. {data.intentSection.subtitle}
                  </p>
                  <h2 className="text-xl sm:text-[22px] font-semibold text-[#1e1711]">
                    {data.intentSection.title}
                  </h2>
                </div>

                <div className="space-y-4 text-[14px] sm:text-[14.5px] leading-[1.82] text-[#241d16]">
                  {leftParas.map((para, idx) => (
                    <p key={idx} className={idx === 0 ? 'book-drop-cap' : ''}>
                      {para}
                    </p>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <VineCornerOrnament className="w-16 h-6 opacity-60" />
              </div>
            </div>
          ),
          right: (
            <div className="flex flex-col justify-between h-full py-1 sm:py-2 px-1 sm:px-2">
              <div className="space-y-4 text-[14px] sm:text-[14.5px] leading-[1.82] text-[#241d16] pt-1">
                {rightParas.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="my-auto py-4 text-center space-y-4">
                <CrossroadsFluteVignette className="w-40 h-12 mx-auto opacity-80" />
                <p className="text-[15px] sm:text-[17px] font-medium text-[#1e1711] leading-relaxed">
                  {data.intentSection.closingQuestion}
                </p>
                <BookFleuron className="w-8 h-5 mx-auto opacity-65" />
              </div>
            </div>
          ),
        };
      }

      // IV. 이야기 속 인물들 (1인 1펼침면 + 커스텀 목판화 초상 기본값)
      case 'character': {
        const chars = data.charactersSection.items;
        const char = chars[spread.characterIndex];
        const firstCharSpread = getChapterStartSpread(allSpreads, 'IV').spreadIndex;

        if (!char) {
          return {
            leftHeader: `${data.charactersSection.romanNumeral}. ${data.charactersSection.title}`,
            rightHeader: data.meta.title,
            left: (
              <div className="flex items-center justify-center h-full text-xs text-[#6a5946]">
                등록된 인물 정보가 없습니다.
              </div>
            ),
            right: <div className="h-full" />,
          };
        }

        const charKey =
          char.defaultIllustrationKey ??
          (['piper', 'johannes', 'finn', 'theo'][spread.characterIndex] as
            | 'piper'
            | 'johannes'
            | 'finn'
            | 'theo'
            | undefined) ??
          'piper';

        return {
          leftHeader: `${data.charactersSection.romanNumeral}. ${data.charactersSection.title}`,
          rightHeader: `${char.orderLabel}. ${char.name}`,
          left: (
            <div className="flex flex-col items-center justify-center h-full py-2 px-3">
              <div className="w-full max-w-[235px] sm:max-w-[255px] p-2 border border-[#4b3e30]/35 bg-[#e5d8bc]/65">
                <ArchivalPlateImage
                  src={char.portraitImage}
                  alt={char.name}
                  variant="portrait"
                  className="w-full aspect-[3/4]"
                  fallbackNode={
                    <CharacterWoodcutPortrait
                      characterKey={charKey}
                      className="w-full h-full"
                    />
                  }
                />
              </div>
              <p className="mt-3 text-xs tracking-[0.06em] text-[#5d4e3e] text-center">
                {char.role}
              </p>
            </div>
          ),
          right: (
            <div className="flex flex-col justify-between h-full py-1 sm:py-2 px-1">
              <div>
                <p className="text-xs tracking-[0.1em] text-[#6a5946] mb-1.5">
                  {data.charactersSection.romanNumeral}. {data.charactersSection.subtitle}
                </p>

                <div className="mb-4 pb-3 border-b border-[#4b3e30]/20">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span
                      className="text-lg font-medium text-[#6e3026] tabular-nums"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {char.orderLabel}.
                    </span>
                    <h2 className="text-xl sm:text-2xl font-semibold text-[#1e1711]">
                      {char.name}
                    </h2>
                    {char.roleLabel && (
                      <span className="text-xs text-[#6a5946]">· {char.roleLabel}</span>
                    )}
                  </div>
                  <p className="text-xs text-[#4a3e32] mt-1">{char.role}</p>
                </div>

                <div className="space-y-3.5 text-[14px] sm:text-[14.5px] leading-[1.82] text-[#241d16]">
                  {char.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </div>

              {/* Character Direct Page Index */}
              <div className="pt-3 mt-2 border-t border-[#4b3e30]/15 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-1.5">
                  {chars.map((item, idx) => {
                    const isCurrent = idx === spread.characterIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onGoToSpread(firstCharSpread + idx, 'left')}
                        className={`px-2 py-1 transition-colors border whitespace-nowrap ${
                          isCurrent
                            ? 'bg-[#2b291d] text-[#ede4cf] border-[#2b291d]'
                            : 'text-[#4a3e32] border-[#4b3e30]/25 hover:bg-[#4b3e30]/10'
                        }`}
                      >
                        {item.orderLabel}. {item.name}
                      </button>
                    );
                  })}
                </div>
                <span
                  className="tabular-nums text-[#6a5946]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {spread.characterIndex + 1} / {chars.length}
                </span>
              </div>
            </div>
          ),
        };
      }

      // V. 제작의 연보 (첫 펼침면: 좌측 연보 소개 + 작업실 판화 / 우측 1·2번 기록, 둘째 펼침면: 3·4 / 5·6 기록)
      case 'timeline': {
        const entries = data.timelineSection.entries;

        const renderTimelineCard = (
          entry: CodexBookData['timelineSection']['entries'][number],
          absoluteIdx: number
        ) => {
          const fallbackKey =
            entry.defaultIllustrationKey ??
            TIMELINE_KEYS[absoluteIdx % TIMELINE_KEYS.length];

          return (
            <article
              key={entry.id}
              className="flex flex-col sm:flex-row gap-3 pb-3.5 border-b border-[#4b3e30]/16 last:border-b-0 last:pb-0"
            >
              {/* Individual Editable Image Slot + Bespoke Etching Fallback */}
              <div className="w-28 sm:w-[116px] shrink-0 p-1 border border-[#4b3e30]/32 bg-[#e5d8bc]/65 self-start">
                <ArchivalPlateImage
                  src={entry.image}
                  alt={entry.recordLabel}
                  variant="timeline"
                  className="w-full aspect-[120/84]"
                  fallbackNode={
                    <TimelineWoodcutIllustration
                      kind={fallbackKey}
                      className="w-full h-full"
                    />
                  }
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-[13.5px] sm:text-[14.5px] font-semibold text-[#1e1711]">
                  {entry.recordLabel}
                </h3>
                <p className="text-[11.5px] font-medium text-[#6e3026] mt-0.5 mb-1">
                  {entry.subtitle}
                </p>
                <p className="text-[12.5px] sm:text-[13px] leading-[1.68] text-[#2c241c]">
                  {entry.description}
                </p>
              </div>
            </article>
          );
        };

        if (spread.timelinePage === 0) {
          const rightEntries = entries.slice(0, 2);
          return {
            leftHeader: `${data.timelineSection.romanNumeral}. ${data.timelineSection.title}`,
            rightHeader: data.meta.title,
            left: (
              <div className="flex flex-col justify-between h-full py-2 px-1">
                <div>
                  <p className="text-xs tracking-[0.1em] text-[#6a5946] mb-1">
                    {data.timelineSection.romanNumeral}. {data.timelineSection.subtitle}
                  </p>
                  <h2 className="text-xl sm:text-2xl font-semibold text-[#1e1711] mb-3">
                    {data.timelineSection.title}
                  </h2>
                  <p className="text-[13.5px] sm:text-[14px] leading-[1.8] text-[#3a3025]">
                    {data.timelineSection.introNote}
                  </p>
                </div>

                <div className="my-auto py-3">
                  <WorkshopAtelierPlateSvg className="w-full max-w-[275px] mx-auto h-auto opacity-90" />
                </div>

                <div className="flex items-center justify-between text-xs text-[#6a5946]">
                  <span>여섯 걸음의 기록</span>
                  <span className="tabular-nums">1 / {spread.totalTimelinePages}</span>
                </div>
              </div>
            ),
            right: (
              <div className="flex flex-col justify-between h-full py-1 px-1">
                <div className="space-y-4">
                  {rightEntries.map((entry, idx) => renderTimelineCard(entry, idx))}
                </div>
                <div className="pt-2">
                  <WoodcutRule />
                </div>
              </div>
            ),
          };
        }

        const startIdx = spread.startEntryIndex;
        const leftEntries = entries.slice(startIdx, startIdx + spread.leftEntriesCount);
        const rightEntries = entries.slice(
          startIdx + spread.leftEntriesCount,
          startIdx + spread.leftEntriesCount + spread.rightEntriesCount
        );

        return {
          leftHeader: `${data.timelineSection.romanNumeral}. ${data.timelineSection.title}`,
          rightHeader: data.meta.title,
          left: (
            <div className="flex flex-col justify-between h-full py-1 px-1">
              <div className="space-y-4">
                {leftEntries.map((entry, idx) =>
                  renderTimelineCard(entry, startIdx + idx)
                )}
              </div>
              <div className="pt-2 text-xs text-[#6a5946] tabular-nums">
                연보 이어짐 · {spread.timelinePage + 1} / {spread.totalTimelinePages}
              </div>
            </div>
          ),
          right: (
            <div className="flex flex-col justify-between h-full py-1 px-1">
              <div className="space-y-4">
                {rightEntries.map((entry, idx) =>
                  renderTimelineCard(entry, startIdx + spread.leftEntriesCount + idx)
                )}
              </div>
              <div className="pt-2">
                <BookFleuron className="w-7 h-4 mx-auto opacity-60" />
              </div>
            </div>
          ),
        };
      }

      // VI. 이야기의 장면들 (스틸컷 도판 + 맨 마지막 장 본편 애니메이션 바로가기 봉인 링크)
      case 'stillCuts':
      default: {
        const items = data.stillCutsSection.items;
        const leftSlotIdx = spread.stillPage * 2;
        const rightSlotIdx = spread.stillPage * 2 + 1;
        const leftItem = items[leftSlotIdx];
        const rightItem = items[rightSlotIdx];

        const renderStillPage = (
          item: CodexBookData['stillCutsSection']['items'][number] | undefined,
          absoluteIdx: number,
          isClosingSlot: boolean,
          showChapterHeader: boolean,
          flipPlateOrder: boolean
        ) => {
          if (isClosingSlot) {
            return (
              <div className="flex flex-col items-center justify-between h-full text-center px-4 py-4">
                <VineCornerOrnament className="w-16 h-6 opacity-70" />

                <div className="my-auto space-y-5 max-w-[300px]">
                  <FluteEngravingVignette className="w-36 h-7 mx-auto opacity-70" />

                  <p className="text-[15px] sm:text-[17px] italic text-[#261e17] leading-relaxed">
                    {data.stillCutsSection.closingLine}
                  </p>

                  <BookFleuron className="w-8 h-5 mx-auto opacity-60" />

                  {/* Wax-Seal & Bookmark Style Main Animation Link on the Final Page */}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={onOpenVideo}
                      className="group inline-flex items-center gap-3 px-4 py-2.5 border border-[#6e2920]/45 bg-[#dfd1b5]/75 hover:bg-[#d6c4a0] text-[#241b13] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6e2920]"
                    >
                      <WaxSealEmblem className="w-8 h-8 shrink-0 transition-transform duration-200 group-hover:scale-105" />
                      <div className="text-left">
                        <span className="block text-[13px] font-semibold text-[#1e1711]">
                          {data.meta.externalVideoButtonLabel}
                        </span>
                        <span className="block text-[11px] text-[#5e4d3b]">
                          {data.meta.externalVideoUrl
                            ? '영상 상영관으로 이어집니다'
                            : '영상 주소를 연결하여 바로 감상하세요'}
                        </span>
                      </div>
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onGoToSpread(0, 'left')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs text-[#4a3e32] border border-[#4b3e30]/35 hover:bg-[#4b3e30]/10 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  겉표지로 책 덮기
                </button>
              </div>
            );
          }

          if (!item) {
            return <div className="h-full" />;
          }

          const hasImage = Boolean(item.image);

          const captionBlock = (
            <div className="space-y-1">
              <div className="flex items-baseline gap-2">
                <span
                  className="text-sm font-medium text-[#6e3026] tabular-nums"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {item.sceneNumber}.
                </span>
                <h3 className="text-[15px] sm:text-[17px] font-semibold text-[#1e1711]">
                  {item.title}
                </h3>
              </div>
              <p className="text-[13px] sm:text-[13.5px] leading-[1.74] text-[#2c241c]">
                {item.description}
              </p>
            </div>
          );

          const plateBlock = hasImage ? (
            <button
              type="button"
              onClick={() => onOpenLightbox(absoluteIdx)}
              aria-label={`${item.sceneNumber}. ${item.title} 크게 보기`}
              className="group relative w-full text-left p-1.5 border border-[#4b3e30]/35 bg-[#e5d8bc]/65 transition-colors hover:border-[#2b291d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2b291d]"
            >
              <ArchivalPlateImage
                src={item.image}
                alt={item.title}
                className="w-full aspect-[16/10]"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 text-[11px] bg-[#1a1612]/84 text-[#ede4cf] opacity-90 group-hover:opacity-100 transition-opacity">
                <Expand className="w-3 h-3" />
                크게 보기
              </span>
            </button>
          ) : (
            <div className="w-full p-1.5 border border-[#4b3e30]/30 bg-[#e5d8bc]/45">
              <ArchivalPlateImage
                src=""
                alt={item.title}
                variant="still"
                className="w-full aspect-[16/10]"
                emptyCaption={`장면 ${item.sceneNumber} · 스틸컷 도판 자리`}
              />
            </div>
          );

          return (
            <div className="flex flex-col justify-between h-full py-1 px-1">
              {showChapterHeader && (
                <div className="mb-2">
                  <p className="text-xs tracking-[0.1em] text-[#6a5946]">
                    {data.stillCutsSection.romanNumeral}. {data.stillCutsSection.subtitle}
                  </p>
                  <h2 className="text-lg sm:text-xl font-semibold text-[#1e1711]">
                    {data.stillCutsSection.title}
                  </h2>
                </div>
              )}

              <div className="my-auto space-y-3.5">
                {flipPlateOrder ? (
                  <>
                    {captionBlock}
                    {plateBlock}
                  </>
                ) : (
                  <>
                    {plateBlock}
                    {captionBlock}
                  </>
                )}
              </div>

              <div className="pt-1 text-right text-[11px] text-[#6a5946] tabular-nums">
                장면 {item.sceneNumber} / {String(items.length).padStart(2, '0')}
              </div>
            </div>
          );
        };

        const isLeftClosing = leftSlotIdx === items.length;
        const isRightClosing = rightSlotIdx === items.length;

        return {
          leftHeader: `${data.stillCutsSection.romanNumeral}. ${data.stillCutsSection.title}`,
          rightHeader: data.meta.title,
          left: renderStillPage(
            leftItem,
            leftSlotIdx,
            isLeftClosing,
            spread.stillPage === 0,
            false
          ),
          right: renderStillPage(
            rightItem,
            rightSlotIdx,
            isRightClosing,
            false,
            true
          ),
        };
      }
    }
  };

  const content = renderLeftAndRight();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 w-full h-full">
      <div
        className={`h-full min-h-0 ${
          mobileLeaf === 'left' ? 'block' : 'hidden lg:block'
        } border-b lg:border-b-0 lg:border-r border-[#4b3e30]/22`}
      >
        <PageChrome
          side="left"
          spreadIndex={spread.spreadIndex}
          runningHeader={content.leftHeader}
          pageNumber={spread.leftPage}
        >
          {content.left}
        </PageChrome>
      </div>

      <div
        className={`h-full min-h-0 ${
          mobileLeaf === 'right' ? 'block' : 'hidden lg:block'
        }`}
      >
        <PageChrome
          side="right"
          spreadIndex={spread.spreadIndex}
          runningHeader={content.rightHeader}
          pageNumber={spread.rightPage}
        >
          {content.right}
        </PageChrome>
      </div>
    </div>
  );
}
