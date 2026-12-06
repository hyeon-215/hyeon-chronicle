import React from 'react';
import { Expand, Film, RotateCcw } from 'lucide-react';
import { CodexBookData } from '../types/codex';
import { BookSpreadDescriptor, getChapterStartSpread } from '../utils/bookPagination';
import {
  ArchivalPlateImage,
  BookFleuron,
  FluteEngravingVignette,
  WoodcutRule,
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

const PAPER_CLASSES = ['aged-paper-a', 'aged-paper-b', 'aged-paper-c'] as const;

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
      className={`relative flex flex-col justify-between h-full px-6 sm:px-10 py-6 sm:py-8 ${paperClass} ${
        isLeft ? 'page-verso-shadow' : 'page-recto-shadow'
      } text-[#241e18]`}
    >
      {/* Subtle organic paper fiber grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 paper-grain-overlay opacity-75"
      />

      {/* Running Header — understated classical book typography */}
      <div
        className={`relative z-10 flex items-center ${
          isLeft ? 'justify-between' : 'justify-end'
        } pb-3 mb-2 text-[11px] tracking-[0.14em] text-[#6a5a48]`}
      >
        {isLeft ? (
          <>
            <span className="truncate" style={{ fontFamily: 'var(--font-body)' }}>
              {runningHeader}
            </span>
            <span className="tabular-nums shrink-0 ml-3 opacity-80" style={{ fontFamily: 'var(--font-display)' }}>
              {pageNumber}
            </span>
          </>
        ) : (
          <div className="w-full flex items-center justify-between">
            <span className="tabular-nums shrink-0 mr-3 opacity-80" style={{ fontFamily: 'var(--font-display)' }}>
              {pageNumber}
            </span>
            <span className="truncate text-right" style={{ fontFamily: 'var(--font-body)' }}>
              {runningHeader}
            </span>
          </div>
        )}
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 flex-1 min-h-0 overflow-y-auto codex-scroll pr-1">
        {children}
      </div>

      {/* Quiet Bottom Margin */}
      <div className="relative z-10 pt-2 flex items-center justify-center text-[10px] tracking-[0.2em] text-[#756450]/70">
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
          rightHeader: `${data.innerTitle.tocTitle} · ${data.innerTitle.tocSubtitle}`,
          left: (
            <div className="flex flex-col items-center justify-between h-full text-center py-6 px-3">
              <p
                className="text-[11px] tracking-[0.24em] uppercase text-[#6a5a48]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {data.innerTitle.halfTitleNote}
              </p>

              <div className="my-auto space-y-5 max-w-[330px]">
                <h2
                  className="text-2xl sm:text-3xl font-semibold text-[#1e1812] leading-snug tracking-wide"
                  style={{ textWrap: 'balance' }}
                >
                  《{data.meta.title}》
                </h2>

                <FluteEngravingVignette className="w-44 h-9 mx-auto opacity-80" />

                <p className="text-[13px] sm:text-sm leading-relaxed text-[#4f4235]">
                  {data.innerTitle.editionLine}
                </p>

                {data.meta.externalVideoUrl && (
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={onOpenVideo}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#2c231a] border border-[#5b4b39]/40 hover:bg-[#5b4b39]/10 transition-colors"
                    >
                      <Film className="w-3.5 h-3.5" />
                      {data.meta.externalVideoButtonLabel}
                    </button>
                  </div>
                )}
              </div>

              <div className="text-[11px] tracking-[0.16em] text-[#6a5a48]">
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
                  <p
                    className="text-[11px] tracking-[0.22em] uppercase text-[#6a5a48] mb-1"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {data.innerTitle.tocSubtitle}
                  </p>
                  <h2 className="text-xl sm:text-2xl font-semibold text-[#1e1812]">
                    {data.innerTitle.tocTitle}
                  </h2>
                </div>

                <ol className="divide-y divide-[#4b3e30]/12 border-y border-[#4b3e30]/20">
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
                            <span className="text-[15px] font-medium text-[#1e1812] group-hover:text-[#1f3b2c] transition-colors">
                              {chapter.title}
                            </span>
                            <span
                              aria-hidden="true"
                              className="flex-1 border-b border-dotted border-[#5b4b39]/35 mx-1.5"
                            />
                            <span
                              className="text-xs text-[#5d4e3e] tabular-nums shrink-0"
                              style={{ fontFamily: 'var(--font-display)' }}
                            >
                              p. {target.pageNumber}
                            </span>
                          </div>
                          <p className="text-xs text-[#6a5a48] pl-9 mt-0.5">
                            {chapter.shortDesc}
                          </p>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <p className="text-xs text-[#6a5a48] pt-4 text-right italic">
                장 제목을 누르면 해당 페이지로 이동합니다.
              </p>
            </div>
          ),
        };
      }

      // I. 책머리에 (작품 소개)
      case 'preface': {
        return {
          leftHeader: data.meta.title,
          rightHeader: `${data.preface.romanNumeral}. ${data.preface.title}`,
          left: (
            <div className="flex flex-col items-center justify-center h-full text-center px-4 py-6">
              <span
                className="text-2xl sm:text-3xl text-[#6e3026] mb-2"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {data.preface.romanNumeral}
              </span>
              <h2 className="text-xl sm:text-2xl font-semibold text-[#1e1812] mb-2">
                {data.preface.title}
              </h2>
              <p
                className="text-[11px] tracking-[0.2em] uppercase text-[#6a5a48] mb-6"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {data.preface.subtitle}
              </p>

              <FluteEngravingVignette className="w-40 h-8 opacity-75 mb-6" />

              {data.meta.externalVideoUrl ? (
                <div className="space-y-2.5 max-w-[260px]">
                  <p className="text-xs text-[#5a4b3c] leading-relaxed">
                    {data.meta.externalVideoNote}
                  </p>
                  <button
                    type="button"
                    onClick={onOpenVideo}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#1e1812] border border-[#4b3e30]/40 hover:bg-[#4b3e30]/10 transition-colors"
                  >
                    <Film className="w-3.5 h-3.5" />
                    {data.meta.externalVideoButtonLabel}
                  </button>
                </div>
              ) : (
                <p className="text-xs text-[#6a5a48] max-w-[240px] leading-relaxed">
                  {data.meta.coverSubtitle}
                </p>
              )}
            </div>
          ),
          right: (
            <div className="flex flex-col justify-center h-full py-4 sm:py-6 px-1 sm:px-3">
              <div className="space-y-5 text-[15px] sm:text-[16px] leading-[1.92] text-[#241e18] max-w-[54ch]">
                {data.preface.paragraphs.map((para, idx) => (
                  <p key={idx} className={idx === 0 ? 'book-drop-cap' : ''}>
                    {para}
                  </p>
                ))}
              </div>
              <div className="mt-8">
                <BookFleuron className="w-8 h-5 mx-auto opacity-70" />
              </div>
            </div>
          ),
        };
      }

      // II. 하멜른 이후의 이야기 (시놉시스 - 2페이지 연속 산문)
      case 'synopsis': {
        const paras = data.synopsisSection.paragraphs;
        const splitIdx = Math.ceil(paras.length / 2);
        const leftParas = paras.slice(0, splitIdx);
        const rightParas = paras.slice(splitIdx);

        return {
          leftHeader: `${data.synopsisSection.romanNumeral}. ${data.synopsisSection.title}`,
          rightHeader: data.meta.title,
          left: (
            <div className="flex flex-col h-full py-2 sm:py-3 px-1">
              <div className="mb-5">
                <p
                  className="text-[11px] tracking-[0.2em] uppercase text-[#6a5a48] mb-1"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {data.synopsisSection.romanNumeral}. {data.synopsisSection.subtitle}
                </p>
                <h2 className="text-xl sm:text-2xl font-semibold text-[#1e1812]">
                  {data.synopsisSection.title}
                </h2>
                <div className="w-12 h-px bg-[#4b3e30]/35 mt-3" />
              </div>

              <div className="space-y-4 text-[15px] sm:text-[15.5px] leading-[1.9] text-[#241e18]">
                {leftParas.map((para, idx) => (
                  <p key={idx} className={idx === 0 ? 'book-drop-cap' : ''}>
                    {para}
                  </p>
                ))}
              </div>
            </div>
          ),
          right: (
            <div className="flex flex-col justify-between h-full py-4 sm:py-6 px-1">
              <div className="space-y-4 text-[15px] sm:text-[15.5px] leading-[1.9] text-[#241e18] pt-2">
                {rightParas.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="pt-6">
                <WoodcutRule />
              </div>
            </div>
          ),
        };
      }

      // III. 이 이야기를 만든 뜻 (연출 의도 - 작가 서문 형식)
      case 'intent': {
        const paras = data.intentSection.paragraphs;
        const splitIdx = Math.min(4, Math.ceil(paras.length * 0.65));
        const leftParas = paras.slice(0, splitIdx);
        const rightParas = paras.slice(splitIdx);

        return {
          leftHeader: `${data.intentSection.romanNumeral}. ${data.intentSection.title}`,
          rightHeader: data.meta.title,
          left: (
            <div className="flex flex-col h-full py-2 sm:py-3 px-1">
              <div className="mb-5 pb-3 border-b border-[#4b3e30]/20">
                <p
                  className="text-[11px] tracking-[0.2em] uppercase text-[#6a5a48] mb-1"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {data.intentSection.romanNumeral}. {data.intentSection.subtitle}
                </p>
                <h2 className="text-xl sm:text-2xl font-semibold text-[#1e1812]">
                  {data.intentSection.title}
                </h2>
              </div>

              <div className="space-y-4 text-[15px] sm:text-[15.5px] leading-[1.9] text-[#241e18]">
                {leftParas.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          ),
          right: (
            <div className="flex flex-col justify-between h-full py-4 sm:py-6 px-1 sm:px-2">
              <div className="space-y-4 text-[15px] sm:text-[15.5px] leading-[1.9] text-[#241e18] pt-2">
                {rightParas.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="my-auto py-8 text-center">
                <div className="w-16 h-px bg-[#4b3e30]/30 mx-auto mb-6" />
                <p className="text-base sm:text-lg font-medium text-[#1e1812] leading-relaxed">
                  {data.intentSection.closingQuestion}
                </p>
                <BookFleuron className="w-8 h-5 mx-auto mt-6 opacity-65" />
              </div>
            </div>
          ),
        };
      }

      // IV. 이야기 속 인물들 (인물별 1인 1스프레드 도감)
      case 'character': {
        const chars = data.charactersSection.items;
        const char = chars[spread.characterIndex];
        const firstCharSpread = getChapterStartSpread(allSpreads, 'IV').spreadIndex;

        if (!char) {
          return {
            leftHeader: `${data.charactersSection.romanNumeral}. ${data.charactersSection.title}`,
            rightHeader: data.meta.title,
            left: (
              <div className="flex items-center justify-center h-full text-xs text-[#6a5a48]">
                등록된 인물 정보가 없습니다.
              </div>
            ),
            right: <div className="h-full" />,
          };
        }

        return {
          leftHeader: `${data.charactersSection.romanNumeral}. ${data.charactersSection.title}`,
          rightHeader: `${char.orderLabel}. ${char.name}`,
          left: (
            <div className="flex flex-col items-center justify-center h-full py-3 px-2 sm:px-4">
              <div className="w-full max-w-[270px] sm:max-w-[300px] p-2 border border-[#4b3e30]/35 bg-[#e6dac2]/50">
                <ArchivalPlateImage
                  src={char.portraitImage}
                  alt={char.name}
                  variant="portrait"
                  className="w-full aspect-[3/4]"
                  emptyCaption={`${char.name} 초상 자리`}
                />
              </div>
              <p
                className="mt-3 text-[11px] tracking-[0.18em] uppercase text-[#5d4e3e]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {char.englishSubtitle}
              </p>
            </div>
          ),
          right: (
            <div className="flex flex-col justify-between h-full py-2 sm:py-3 px-1">
              <div>
                <p
                  className="text-[11px] tracking-[0.18em] uppercase text-[#6a5a48] mb-2"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {data.charactersSection.romanNumeral}. {data.charactersSection.subtitle}
                </p>

                <div className="mb-4 pb-3 border-b border-[#4b3e30]/20">
                  <div className="flex items-baseline gap-2">
                    <span
                      className="text-lg font-medium text-[#6e3026] tabular-nums"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {char.orderLabel}.
                    </span>
                    <h2 className="text-2xl font-semibold text-[#1e1812]">{char.name}</h2>
                  </div>
                  <p
                    className="text-xs tracking-[0.16em] uppercase text-[#5d4e3e] mt-1"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {char.englishSubtitle}
                  </p>
                  <p className="text-xs text-[#4a3e32] mt-1.5">{char.role}</p>
                </div>

                <div className="space-y-4 text-[15px] leading-[1.88] text-[#241e18]">
                  {char.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </div>

              {/* Character Direct Page Index inside Chapter IV */}
              <div className="pt-4 mt-4 border-t border-[#4b3e30]/15 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-1.5">
                  {chars.map((item, idx) => {
                    const isCurrent = idx === spread.characterIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onGoToSpread(firstCharSpread + idx, 'left')}
                        className={`px-2 py-1 transition-colors border ${
                          isCurrent
                            ? 'bg-[#213729] text-[#ede4cf] border-[#213729]'
                            : 'text-[#4a3e32] border-[#4b3e30]/25 hover:bg-[#4b3e30]/10'
                        }`}
                      >
                        {item.orderLabel}. {item.name}
                      </button>
                    );
                  })}
                </div>
                <span className="tabular-nums text-[#6a5a48]" style={{ fontFamily: 'var(--font-display)' }}>
                  {spread.characterIndex + 1} / {chars.length}
                </span>
              </div>
            </div>
          ),
        };
      }

      // V. 제작의 연보 (6단계 연대기)
      case 'timeline': {
        const entries = data.timelineSection.entries;
        const perSpread = 6;
        const start = spread.timelinePage * perSpread;
        const slice = entries.slice(start, start + perSpread);
        const leftEntries = slice.slice(0, 3);
        const rightEntries = slice.slice(3, 6);

        const renderRecord = (entry: CodexBookData['timelineSection']['entries'][number]) => (
          <article key={entry.id} className="pb-4 border-b border-[#4b3e30]/15 last:border-b-0">
            <h3 className="text-[14px] sm:text-[15px] font-semibold text-[#1e1812]">
              {entry.recordLabel}
            </h3>
            <p className="text-xs font-medium text-[#6e3026] mt-0.5 mb-1.5">
              {entry.subtitle}
            </p>
            <p className="text-[13.5px] sm:text-[14px] leading-[1.78] text-[#2d261f]">
              {entry.description}
            </p>
            {entry.thumbnailImage && (
              <div className="mt-2.5 w-36 p-1 border border-[#4b3e30]/30 bg-[#e6dac2]/50">
                <ArchivalPlateImage
                  src={entry.thumbnailImage}
                  alt={entry.recordLabel}
                  className="w-full aspect-video"
                />
              </div>
            )}
          </article>
        );

        return {
          leftHeader: `${data.timelineSection.romanNumeral}. ${data.timelineSection.title}`,
          rightHeader: data.meta.title,
          left: (
            <div className="flex flex-col h-full py-1 px-1">
              <div className="mb-4 pb-2.5 border-b border-[#4b3e30]/20">
                <p
                  className="text-[11px] tracking-[0.2em] uppercase text-[#6a5a48] mb-1"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {data.timelineSection.romanNumeral}. {data.timelineSection.subtitle}
                </p>
                <h2 className="text-xl sm:text-2xl font-semibold text-[#1e1812]">
                  {data.timelineSection.title}
                </h2>
              </div>

              <div className="space-y-4">
                {leftEntries.map(renderRecord)}
              </div>
            </div>
          ),
          right: (
            <div className="flex flex-col justify-between h-full py-2 px-1">
              <div className="space-y-4">
                {rightEntries.map(renderRecord)}
              </div>

              <div className="pt-4">
                <BookFleuron className="w-7 h-4 mx-auto opacity-55" />
              </div>
            </div>
          ),
        };
      }

      // VI. 이야기의 장면들 (주요 스틸컷 도판 + 마지막 문장)
      case 'stillCuts': {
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
              <div className="flex flex-col items-center justify-center h-full text-center px-6">
                <FluteEngravingVignette className="w-36 h-7 opacity-65 mb-6" />
                <p className="text-base sm:text-lg italic text-[#2a221b] leading-relaxed">
                  {data.stillCutsSection.closingLine}
                </p>
                <BookFleuron className="w-8 h-5 mt-6 opacity-60" />
              </div>
            );
          }

          if (!item) {
            return <div className="h-full" />;
          }

          const hasImage = Boolean(item.image);

          const captionBlock = (
            <div className="space-y-1.5">
              <div className="flex items-baseline gap-2">
                <span
                  className="text-sm font-medium text-[#6e3026] tabular-nums"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {item.sceneNumber}.
                </span>
                <h3 className="text-base sm:text-lg font-semibold text-[#1e1812]">
                  {item.title}
                </h3>
              </div>
              <p className="text-[13.5px] sm:text-[14px] leading-[1.8] text-[#2c251e]">
                {item.description}
              </p>
            </div>
          );

          const plateBlock = hasImage ? (
            <button
              type="button"
              onClick={() => onOpenLightbox(absoluteIdx)}
              aria-label={`${item.sceneNumber}. ${item.title} 크게 보기`}
              className="group relative w-full text-left p-1.5 border border-[#4b3e30]/35 bg-[#e6dac2]/60 transition-colors hover:border-[#213729] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#213729]"
            >
              <ArchivalPlateImage
                src={item.image}
                alt={item.title}
                className="w-full aspect-[16/10]"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 text-[11px] bg-[#1b1814]/82 text-[#ede4cf] opacity-90 group-hover:opacity-100 transition-opacity">
                <Expand className="w-3 h-3" />
                크게 보기
              </span>
            </button>
          ) : (
            <div className="w-full p-1.5 border border-[#4b3e30]/30 bg-[#e6dac2]/45">
              <ArchivalPlateImage
                src=""
                alt={item.title}
                variant="still"
                className="w-full aspect-[16/10]"
                emptyCaption={`도판 ${item.sceneNumber} · 등록된 이미지가 없습니다`}
              />
            </div>
          );

          return (
            <div className="flex flex-col justify-between h-full py-1 px-1">
              {showChapterHeader && (
                <div className="mb-3 pb-2 border-b border-[#4b3e30]/20">
                  <p
                    className="text-[11px] tracking-[0.2em] uppercase text-[#6a5a48]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {data.stillCutsSection.romanNumeral}. {data.stillCutsSection.subtitle}
                  </p>
                  <h2 className="text-lg sm:text-xl font-semibold text-[#1e1812]">
                    {data.stillCutsSection.title}
                  </h2>
                </div>
              )}

              <div className="my-auto space-y-4">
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

              <div className="pt-2 text-right text-[11px] text-[#6a5a48] tabular-nums">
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

      // VII. 책을 만든 사람들 (판권기)
      case 'colophon':
      default: {
        return {
          leftHeader: `${data.colophonSection.romanNumeral}. ${data.colophonSection.title}`,
          rightHeader: 'COLOPHON',
          left: (
            <div className="flex flex-col justify-between h-full py-2 px-1">
              <div>
                <div className="mb-5 pb-2.5 border-b border-[#4b3e30]/20">
                  <p
                    className="text-[11px] tracking-[0.2em] uppercase text-[#6a5a48] mb-1"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {data.colophonSection.romanNumeral}. {data.colophonSection.subtitle}
                  </p>
                  <h2 className="text-xl sm:text-2xl font-semibold text-[#1e1812]">
                    {data.colophonSection.title}
                  </h2>
                </div>

                {/* 등장인물과 목소리 */}
                <div className="mb-6">
                  <h3 className="text-xs font-semibold tracking-wider text-[#6e3026] mb-2.5">
                    {data.colophonSection.voiceCastHeading}
                  </h3>
                  <dl className="divide-y divide-[#4b3e30]/15 border-y border-[#4b3e30]/20">
                    {data.colophonSection.voiceCast.map((item) => (
                      <div
                        key={item.id}
                        className="py-2 flex items-baseline justify-between gap-4 text-sm"
                      >
                        <dt className="text-[#4a3e32]">{item.role}</dt>
                        <dd className="font-medium text-[#1e1812] text-right">{item.name}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* 제작 */}
                <div>
                  <h3 className="text-xs font-semibold tracking-wider text-[#6e3026] mb-2.5">
                    {data.colophonSection.productionHeading}
                  </h3>
                  <dl className="divide-y divide-[#4b3e30]/15 border-y border-[#4b3e30]/20">
                    {data.colophonSection.productionCrew.map((item) => (
                      <div
                        key={item.id}
                        className="py-2 flex items-baseline justify-between gap-4 text-sm"
                      >
                        <dt className="text-[#4a3e32]">{item.role}</dt>
                        <dd className="font-medium text-[#1e1812] text-right">{item.name}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          ),
          right: (
            <div className="flex flex-col items-center justify-between h-full text-center py-6 px-3">
              <div className="text-[11px] tracking-[0.22em] uppercase text-[#6a5a48]" style={{ fontFamily: 'var(--font-display)' }}>
                COLOPHON
              </div>

              <div className="my-auto space-y-5 max-w-[320px]">
                <h3 className="text-lg font-semibold text-[#1e1812]">
                  《{data.meta.title}》
                </h3>
                <FluteEngravingVignette className="w-40 h-8 mx-auto opacity-75" />
                <p className="text-[14.5px] sm:text-[15.5px] italic leading-relaxed text-[#2a221b]">
                  {data.colophonSection.closingLine}
                </p>
                <BookFleuron className="w-7 h-4 mx-auto opacity-60" />
              </div>

              <div className="w-full max-w-[260px] space-y-2.5">
                {data.meta.externalVideoUrl && (
                  <button
                    type="button"
                    onClick={onOpenVideo}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium bg-[#213729] text-[#ede4cf] hover:bg-[#2a4634] transition-colors"
                  >
                    <Film className="w-3.5 h-3.5" />
                    {data.meta.externalVideoButtonLabel}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onGoToSpread(0, 'left')}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-[#3b3025] border border-[#4b3e30]/35 hover:bg-[#4b3e30]/10 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  겉표지로 책 덮기
                </button>
              </div>
            </div>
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
        } border-b lg:border-b-0 lg:border-r border-[#4b3e30]/20`}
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
