import React from 'react';
import { ArrowUpRight, Expand, Film, RotateCcw } from 'lucide-react';
import { CodexBookData } from '../types/codex';
import { BookSpreadDescriptor, getChapterStartSpread } from '../utils/bookPagination';
import {
  ArchivalPlateImage,
  BookFleuron,
  CharacterWoodcutPortrait,
  CrossroadsFluteVignette,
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

const PAPER_TONES = [
  'aged-paper-1',
  'aged-paper-2',
  'aged-paper-3',
  'aged-paper-4',
  'aged-paper-5',
  'aged-paper-6',
] as const;

function getPaperTone(spreadIndex: number, side: 'left' | 'right'): string {
  const index = (spreadIndex * 2 + (side === 'right' ? 1 : 0)) % PAPER_TONES.length;
  return PAPER_TONES[index];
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
  const paperClass = getPaperTone(spreadIndex, side);

  return (
    <div
      className={`relative flex flex-col justify-between h-full px-6 sm:px-10 py-6 sm:py-8 ${paperClass} ${
        isLeft ? 'page-verso-shadow' : 'page-recto-shadow'
      } text-[#241d16]`}
    >
      {/* Hanji / Cotton Fiber Grain & Subtle Organic Foxing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 paper-grain-overlay opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 paper-foxing-overlay"
      />

      {/* Running Header — understated classical letterpress */}
      <div
        className={`relative z-10 flex items-center justify-between pb-2.5 mb-2 text-[11px] tracking-[0.14em] text-[#695743]`}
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

      {/* Main Page Content */}
      <div className="relative z-10 flex-1 min-h-0 overflow-y-auto codex-scroll pr-1">
        {children}
      </div>

      {/* Quiet Centered Folio Number */}
      <div className="relative z-10 pt-2 flex items-center justify-center text-[10px] tracking-[0.22em] text-[#75624c]/75">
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
      // ================================================================
      // 속표지 (Title Page — Balanced Symmetry) & 목차 (Table of Contents)
      // ================================================================
      case 'toc': {
        return {
          leftHeader: data.meta.title,
          rightHeader: `${data.innerTitle.tocTitle} · ${data.innerTitle.tocSubtitle}`,
          left: (
            <div className="relative flex flex-col items-center justify-between h-full text-center py-5 sm:py-6 px-4">
              {/* Subtle Engraved Corner Flourishes on Title Page */}
              <VineCornerOrnament className="hidden sm:block absolute top-1 left-1 w-8 h-8 text-[#594734]" />
              <VineCornerOrnament flipX className="hidden sm:block absolute top-1 right-1 w-8 h-8 text-[#594734]" />
              <VineCornerOrnament flipY className="hidden sm:block absolute bottom-1 left-1 w-8 h-8 text-[#594734]" />
              <VineCornerOrnament flipX flipY className="hidden sm:block absolute bottom-1 right-1 w-8 h-8 text-[#594734]" />

              {/* Top Publication Note */}
              <div className="space-y-1.5 pt-2">
                <p
                  className="text-[10.5px] tracking-[0.26em] uppercase text-[#665441]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {data.innerTitle.halfTitleNote}
                </p>
                <div className="w-12 h-px bg-[#5b4936]/30 mx-auto" />
              </div>

              {/* Centered Title & Epigraph Block */}
              <div className="my-auto flex flex-col items-center max-w-[330px] space-y-5">
                <BookFleuron className="w-10 h-5 opacity-70" />

                <div className="space-y-2.5">
                  <h2
                    className="text-2xl sm:text-[29px] font-semibold text-[#1e1711] leading-snug tracking-[0.04em]"
                    style={{ fontFamily: 'var(--font-heading)', textWrap: 'balance' }}
                  >
                    《{data.meta.title}》
                  </h2>
                  <p className="text-xs sm:text-[13px] tracking-[0.04em] text-[#5c4b39]">
                    {data.meta.coverSubtitle}
                  </p>
                </div>

                <p className="text-[13px] leading-[1.85] text-[#45382a] max-w-[30ch]">
                  {data.innerTitle.editionLine}
                </p>

                {data.innerTitle.epigraphQuote && (
                  <blockquote className="pt-3 pb-3 px-3 border-y border-[#4b3e30]/20 text-[12.5px] italic leading-[1.8] text-[#3a2e22]">
                    “{data.innerTitle.epigraphQuote}”
                  </blockquote>
                )}
              </div>

              {/* Bottom Imprint & Roman Year */}
              <div className="pb-1 space-y-1">
                <p className="text-[11.5px] tracking-[0.14em] text-[#4f4030]">
                  {data.meta.studioImprint}
                </p>
                <p
                  className="text-[10.5px] tracking-[0.24em] text-[#6d5b47] tabular-nums"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {data.meta.year}
                </p>
              </div>
            </div>
          ),
          right: (
            <div className="flex flex-col h-full justify-between py-4 sm:py-5 px-1 sm:px-2">
              <div>
                <div className="mb-6 text-center">
                  <p
                    className="text-[10.5px] tracking-[0.24em] uppercase text-[#695743] mb-1"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {data.innerTitle.tocSubtitle}
                  </p>
                  <h2
                    className="text-xl sm:text-2xl font-semibold text-[#1e1711] tracking-wide"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {data.innerTitle.tocTitle}
                  </h2>
                </div>

                <ol className="space-y-1">
                  {data.innerTitle.chapters.map((chapter) => {
                    const target = getChapterStartSpread(allSpreads, chapter.chapterId);
                    return (
                      <li key={chapter.chapterId}>
                        <button
                          type="button"
                          onClick={() => onGoToSpread(target.spreadIndex, 'left')}
                          className="group w-full text-left py-2.5 px-2 -mx-2 transition-colors hover:bg-[#3f3326]/7 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#4b3e30]"
                        >
                          <div className="flex items-baseline gap-2.5">
                            <span
                              className="text-sm font-medium text-[#6e3026] w-7 shrink-0 tabular-nums"
                              style={{ fontFamily: 'var(--font-display)' }}
                            >
                              {chapter.romanNumeral}.
                            </span>
                            <span
                              className="text-[15px] font-medium text-[#1e1711] group-hover:text-[#4e3422] transition-colors"
                              style={{ fontFamily: 'var(--font-heading)' }}
                            >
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
                          <p className="text-[11.5px] text-[#6a5846] pl-9 mt-0.5">
                            {chapter.shortDesc}
                          </p>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className="pt-4 flex items-center justify-between text-[11px] text-[#6b5a48]">
                <BookFleuron className="w-7 h-3.5 opacity-55" />
                <span className="italic">장 제목을 누르면 해당 펼침면으로 넘어갑니다.</span>
              </div>
            </div>
          ),
        };
      }

      // ================================================================
      // I. 책머리에 — Layout: Left Full Archival Woodcut Plate / Right Unboxed Drop-Cap Prose
      // ================================================================
      case 'preface': {
        return {
          leftHeader: data.meta.title,
          rightHeader: `${data.preface.romanNumeral}. ${data.preface.title}`,
          left: (
            <div className="flex flex-col items-center justify-center h-full px-3 py-4">
              <div className="w-full max-w-[270px] sm:max-w-[290px]">
                <HamelinGatePlateSvg className="w-full h-auto" />
              </div>
              <p
                className="mt-4 text-[10.5px] tracking-[0.18em] uppercase text-[#5e4d3c] text-center"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Tabula I · Portae Hamelinenses
              </p>
            </div>
          ),
          right: (
            <div className="flex flex-col justify-between h-full py-4 sm:py-6 px-1 sm:px-3">
              <div className="pt-2">
                <p
                  className="text-[11px] tracking-[0.22em] uppercase text-[#6e3026] mb-1.5"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {data.preface.romanNumeral}. {data.preface.subtitle}
                </p>
                <h2
                  className="text-2xl sm:text-[28px] font-semibold text-[#1e1711] tracking-wide mb-7"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {data.preface.title}
                </h2>

                <div className="space-y-5 text-[15px] sm:text-[15.5px] leading-[1.95] text-[#241d16] max-w-[52ch]">
                  {data.preface.paragraphs.map((para, idx) => (
                    <p key={idx} className={idx === 0 ? 'book-drop-cap' : ''}>
                      {para}
                    </p>
                  ))}
                </div>
              </div>

              <div className="pt-6">
                <BookFleuron className="w-8 h-4 mx-auto opacity-60" />
              </div>
            </div>
          ),
        };
      }

      // ================================================================
      // II. 하멜른 이후의 이야기 — Layout: Left Editorial Opening / Right Prose + Landscape Forest Fork Plate
      // ================================================================
      case 'synopsis': {
        const paras = data.synopsisSection.paragraphs;
        const splitIdx = Math.ceil(paras.length / 2);
        const leftParas = paras.slice(0, splitIdx);
        const rightParas = paras.slice(splitIdx);

        return {
          leftHeader: `${data.synopsisSection.romanNumeral}. ${data.synopsisSection.title}`,
          rightHeader: data.meta.title,
          left: (
            <div className="flex flex-col justify-start h-full py-3 sm:py-5 px-1 sm:px-2">
              <div className="mb-7">
                <p
                  className="text-[11px] tracking-[0.22em] uppercase text-[#6e3026] mb-1.5"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {data.synopsisSection.romanNumeral}. {data.synopsisSection.subtitle}
                </p>
                <h2
                  className="text-2xl sm:text-[27px] font-semibold text-[#1e1711] tracking-wide"
                  style={{ fontFamily: 'var(--font-heading)', textWrap: 'balance' }}
                >
                  {data.synopsisSection.title}
                </h2>
              </div>

              <div className="space-y-4 text-[15px] sm:text-[15.5px] leading-[1.92] text-[#241d16]">
                {leftParas.map((para, idx) => (
                  <p key={idx} className={idx === 0 ? 'book-drop-cap' : ''}>
                    {para}
                  </p>
                ))}
              </div>
            </div>
          ),
          right: (
            <div className="flex flex-col justify-between h-full py-3 sm:py-4 px-1">
              <div className="space-y-4 text-[15px] sm:text-[15.5px] leading-[1.92] text-[#241d16] pt-2">
                {rightParas.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="pt-5 mt-4">
                <ForestForkPlateSvg className="w-full max-w-[350px] mx-auto h-auto" />
                <p
                  className="mt-2 text-center text-[10.5px] tracking-[0.16em] text-[#665441]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Tabula II · Tres Semitae in Silva
                </p>
              </div>
            </div>
          ),
        };
      }

      // ================================================================
      // III. 이 이야기를 만든 뜻 — Layout: Literary Essay + Centered Pull-Question + Flute Vignette
      // ================================================================
      case 'intent': {
        const paras = data.intentSection.paragraphs;
        const splitIdx = Math.min(4, Math.ceil(paras.length * 0.65));
        const leftParas = paras.slice(0, splitIdx);
        const rightParas = paras.slice(splitIdx);

        return {
          leftHeader: `${data.intentSection.romanNumeral}. ${data.intentSection.title}`,
          rightHeader: data.meta.title,
          left: (
            <div className="flex flex-col h-full py-4 sm:py-6 px-1 sm:px-3">
              <div className="mb-8">
                <p
                  className="text-[11px] tracking-[0.22em] uppercase text-[#6e3026] mb-1.5"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {data.intentSection.romanNumeral}. {data.intentSection.subtitle}
                </p>
                <h2
                  className="text-2xl sm:text-[27px] font-semibold text-[#1e1711] tracking-wide"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {data.intentSection.title}
                </h2>
              </div>

              <div className="space-y-4 text-[15px] sm:text-[15.5px] leading-[1.92] text-[#241d16]">
                {leftParas.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          ),
          right: (
            <div className="flex flex-col justify-between h-full py-4 sm:py-6 px-1 sm:px-3">
              <div className="space-y-4 text-[15px] sm:text-[15.5px] leading-[1.92] text-[#241d16] pt-2">
                {rightParas.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="my-auto py-7 text-center space-y-5">
                <WoodcutRule className="max-w-[200px] mx-auto" />
                <p
                  className="text-base sm:text-[18px] font-medium text-[#1e1711] leading-[1.75] max-w-[28ch] mx-auto"
                  style={{ fontFamily: 'var(--font-heading)', textWrap: 'balance' }}
                >
                  {data.intentSection.closingQuestion}
                </p>
                <CrossroadsFluteVignette className="w-48 h-16 mx-auto opacity-85" />
              </div>
            </div>
          ),
        };
      }

      // ================================================================
      // IV. 이야기 속 인물들 — Layout: Archival Specimen Plate Left + Bio Folio Right
      // ================================================================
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
              <div className="w-full max-w-[245px] sm:max-w-[270px]">
                <ArchivalPlateImage
                  src={char.portraitImage}
                  alt={char.name}
                  variant="portrait"
                  className="w-full aspect-[3/4]"
                  fallbackIllustration={
                    char.defaultIllustrationKey ? (
                      <CharacterWoodcutPortrait
                        characterKey={char.defaultIllustrationKey}
                        className="w-full h-full"
                      />
                    ) : undefined
                  }
                  emptyCaption={`${char.name} 초상 자리`}
                />
              </div>
              <p
                className="mt-3.5 text-[11px] tracking-[0.2em] uppercase text-[#5c4b39]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                FIG. {char.orderLabel} · {char.englishSubtitle}
              </p>
            </div>
          ),
          right: (
            <div className="flex flex-col justify-between h-full py-3 sm:py-4 px-1 sm:px-2">
              <div>
                <p
                  className="text-[10.5px] tracking-[0.2em] uppercase text-[#695743] mb-3"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {data.charactersSection.romanNumeral}. {data.charactersSection.subtitle}
                </p>

                <div className="mb-6">
                  <div className="flex items-baseline gap-2.5">
                    <span
                      className="text-lg font-medium text-[#6e3026] tabular-nums"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {char.orderLabel}.
                    </span>
                    <h2
                      className="text-2xl sm:text-[26px] font-semibold text-[#1e1711]"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {char.name}
                    </h2>
                  </div>
                  <p
                    className="text-[11px] tracking-[0.16em] uppercase text-[#665441] mt-1"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {char.englishSubtitle}
                  </p>
                  <p className="text-xs text-[#4e3f30] mt-2 italic">{char.role}</p>
                </div>

                <div className="space-y-4 text-[15px] leading-[1.9] text-[#241d16]">
                  {char.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </div>

              {/* Clean Text-Based Folio Index (No pill badges) */}
              <div className="pt-4 mt-4 border-t border-[#4b3e30]/18 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  {chars.map((item, idx) => {
                    const isCurrent = idx === spread.characterIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onGoToSpread(firstCharSpread + idx, 'left')}
                        className={`pb-0.5 border-b transition-colors whitespace-nowrap ${
                          isCurrent
                            ? 'text-[#1e1711] font-semibold border-[#6e3026]'
                            : 'text-[#6a5846] border-transparent hover:text-[#1e1711] hover:border-[#4b3e30]/40'
                        }`}
                      >
                        {item.orderLabel}. {item.name}
                      </button>
                    );
                  })}
                </div>
                <span
                  className="tabular-nums text-[#695743]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {spread.characterIndex + 1} / {chars.length}
                </span>
              </div>
            </div>
          ),
        };
      }

      // ================================================================
      // V. 제작의 연보 — Layout: 2 Illustrated Chronicle Spreads (6 records, each with woodcut/uploaded image)
      // ================================================================
      case 'timeline': {
        const entries = data.timelineSection.entries;

        const renderChronicleEntry = (
          entry: CodexBookData['timelineSection']['entries'][number]
        ) => (
          <article
            key={entry.id}
            className="flex flex-col sm:flex-row items-start gap-3.5 pb-4 border-b border-[#4b3e30]/15 last:border-b-0 last:pb-0"
          >
            <div className="w-full sm:w-[132px] shrink-0 aspect-[3/2] bg-[#dfd3b8]/40">
              <ArchivalPlateImage
                src={entry.image}
                alt={entry.recordLabel}
                className="w-full h-full"
                fallbackIllustration={
                  <TimelineWoodcutIllustration
                    illustrationKey={entry.defaultIllustrationKey ?? 'seed'}
                    className="w-full h-full"
                  />
                }
              />
            </div>
            <div className="min-w-0 flex-1">
              <h3
                className="text-[14px] sm:text-[14.5px] font-semibold text-[#1e1711] leading-snug"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {entry.recordLabel}
              </h3>
              <p className="text-[11.5px] text-[#6e3026] mt-0.5 mb-1.5">{entry.subtitle}</p>
              <p className="text-[13px] leading-[1.76] text-[#2c241c]">{entry.description}</p>
            </div>
          </article>
        );

        // Spread 0: Left = Chapter Intro + Atelier Woodcut Plate, Right = Records 1 & 2
        if (spread.timelinePage === 0) {
          const rightEntries = entries.slice(0, 2);
          return {
            leftHeader: `${data.timelineSection.romanNumeral}. ${data.timelineSection.title}`,
            rightHeader: data.meta.title,
            left: (
              <div className="flex flex-col justify-between h-full py-4 sm:py-5 px-2">
                <div>
                  <p
                    className="text-[11px] tracking-[0.22em] uppercase text-[#6e3026] mb-1.5"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {data.timelineSection.romanNumeral}. {data.timelineSection.subtitle}
                  </p>
                  <h2
                    className="text-2xl sm:text-[27px] font-semibold text-[#1e1711] tracking-wide mb-4"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {data.timelineSection.title}
                  </h2>
                  <p className="text-[14px] leading-[1.85] text-[#3a2f24] max-w-[38ch]">
                    한 편의 동화가 움직이는 그림이 되기까지 거친 여섯 겹의 흔적입니다. 각 기록 옆의 도판은 편집 모드에서 실제 작업 스케치나 사진으로 교체할 수 있습니다.
                  </p>
                </div>

                <div className="my-auto py-4">
                  <WorkshopAtelierPlateSvg className="w-full max-w-[260px] mx-auto h-auto" />
                  <p
                    className="mt-2 text-center text-[10.5px] tracking-[0.16em] text-[#665441]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Tabula III · Officina Fabulae
                  </p>
                </div>

                <div className="text-right text-[11px] text-[#695743] tabular-nums">
                  연보 1 / {spread.totalTimelinePages}
                </div>
              </div>
            ),
            right: (
              <div className="flex flex-col justify-center h-full py-3 px-1 space-y-6">
                {rightEntries.map(renderChronicleEntry)}
              </div>
            ),
          };
        }

        // Subsequent Timeline Spreads: 2 entries on Left + 2 entries on Right
        const baseIdx = 2 + (spread.timelinePage - 1) * 4;
        const leftEntries = entries.slice(baseIdx, baseIdx + 2);
        const rightEntries = entries.slice(baseIdx + 2, baseIdx + 4);

        return {
          leftHeader: `${data.timelineSection.romanNumeral}. ${data.timelineSection.title}`,
          rightHeader: data.meta.title,
          left: (
            <div className="flex flex-col justify-center h-full py-3 px-1 space-y-6">
              {leftEntries.map(renderChronicleEntry)}
            </div>
          ),
          right: (
            <div className="flex flex-col justify-between h-full py-3 px-1">
              <div className="my-auto space-y-6">{rightEntries.map(renderChronicleEntry)}</div>
              <div className="pt-3 flex items-center justify-between text-[11px] text-[#695743]">
                <BookFleuron className="w-6 h-3.5 opacity-55" />
                <span className="tabular-nums">
                  연보 {spread.timelinePage + 1} / {spread.totalTimelinePages}
                </span>
              </div>
            </div>
          ),
        };
      }

      // ================================================================
      // VI. 이야기의 장면들 — Layout: Alternating Gallery Plates + Final Line
      // ================================================================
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
              <div className="flex flex-col items-center justify-center h-full text-center px-6 space-y-5">
                <CrossroadsFluteVignette className="w-40 h-14 opacity-70" />
                <p
                  className="text-base sm:text-lg italic text-[#2a2118] leading-relaxed"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {data.stillCutsSection.closingLine}
                </p>
                <BookFleuron className="w-8 h-4 opacity-60" />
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
                <h3
                  className="text-base sm:text-lg font-semibold text-[#1e1711]"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {item.title}
                </h3>
              </div>
              <p className="text-[13.5px] sm:text-[14px] leading-[1.82] text-[#2c241c]">
                {item.description}
              </p>
            </div>
          );

          const plateBlock = hasImage ? (
            <button
              type="button"
              onClick={() => onOpenLightbox(absoluteIdx)}
              aria-label={`${item.sceneNumber}. ${item.title} 크게 보기`}
              className="group relative w-full text-left p-1.5 border border-[#4b3e30]/35 bg-[#dfd3b8]/55 transition-colors hover:border-[#2a2219] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4b3e30]"
            >
              <ArchivalPlateImage
                src={item.image}
                alt={item.title}
                className="w-full aspect-[16/10]"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 text-[11px] bg-[#181410]/85 text-[#ede4cf] opacity-90 group-hover:opacity-100 transition-opacity">
                <Expand className="w-3 h-3" />
                크게 보기
              </span>
            </button>
          ) : (
            <div className="w-full p-1 border border-[#4b3e30]/25 bg-[#dfd3b8]/40">
              <ArchivalPlateImage
                src=""
                alt={item.title}
                variant="still"
                className="w-full aspect-[16/10]"
                emptyCaption={`도판 ${item.sceneNumber} · 편집 모드에서 스틸컷 등록`}
              />
            </div>
          );

          return (
            <div className="flex flex-col justify-between h-full py-1 px-1">
              {showChapterHeader && (
                <div className="mb-3">
                  <p
                    className="text-[10.5px] tracking-[0.2em] uppercase text-[#6e3026]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {data.stillCutsSection.romanNumeral}. {data.stillCutsSection.subtitle}
                  </p>
                  <h2
                    className="text-lg sm:text-xl font-semibold text-[#1e1711]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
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

              <div className="pt-2 text-right text-[11px] text-[#695743] tabular-nums">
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

      // ================================================================
      // VII. 책을 만든 사람들 — Layout: Simplified 4-Person Colophon (Left) + Wax-Seal Animation Bookmark (Right)
      // ================================================================
      case 'colophon':
      default: {
        const hasVideoUrl = Boolean(data.meta.externalVideoUrl.trim());

        return {
          leftHeader: `${data.colophonSection.romanNumeral}. ${data.colophonSection.title}`,
          rightHeader: 'COLOPHON',
          left: (
            <div className="flex flex-col justify-between h-full py-4 sm:py-5 px-2 sm:px-3">
              <div>
                <p
                  className="text-[11px] tracking-[0.22em] uppercase text-[#6e3026] mb-1.5"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {data.colophonSection.romanNumeral}. {data.colophonSection.subtitle}
                </p>
                <h2
                  className="text-2xl sm:text-[26px] font-semibold text-[#1e1711] tracking-wide mb-8"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {data.colophonSection.title}
                </h2>

                {/* Simplified Fixed 4-Person Colophon List */}
                <div className="space-y-2">
                  <p className="text-[11px] tracking-[0.16em] uppercase text-[#695743] mb-3">
                    {data.colophonSection.creditsHeading}
                  </p>
                  <dl className="divide-y divide-[#4b3e30]/18 border-y border-[#4b3e30]/25">
                    {data.colophonSection.credits.slice(0, 4).map((person, idx) => (
                      <div
                        key={person.id}
                        className="py-4 flex items-baseline justify-between gap-4"
                      >
                        <dt className="text-[13px] text-[#5c4b39] flex items-baseline gap-2.5">
                          <span
                            className="text-xs text-[#6e3026] tabular-nums"
                            style={{ fontFamily: 'var(--font-display)' }}
                          >
                            0{idx + 1}.
                          </span>
                          <span>{person.role}</span>
                        </dt>
                        <dd
                          className="text-[15px] font-medium text-[#1e1711] text-right"
                          style={{ fontFamily: 'var(--font-heading)' }}
                        >
                          {person.name}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="pt-6 text-[11px] text-[#695743] flex items-center justify-between">
                <span>{data.meta.studioImprint}</span>
                <span className="tabular-nums">{data.meta.year}</span>
              </div>
            </div>
          ),
          right: (
            <div className="relative flex flex-col items-center justify-between h-full text-center py-5 px-3">
              <VineCornerOrnament className="hidden sm:block absolute top-1 left-1 w-7 h-7 text-[#594734]" />
              <VineCornerOrnament flipX className="hidden sm:block absolute top-1 right-1 w-7 h-7 text-[#594734]" />

              <p
                className="text-[10.5px] tracking-[0.24em] uppercase text-[#695743]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                EXPLICIT LIBER · FINIS
              </p>

              {/* Back-matter Seal + Classical Bookmark Link to Full Animation */}
              <div className="my-auto space-y-5 max-w-[320px] flex flex-col items-center">
                <h3
                  className="text-lg sm:text-xl font-semibold text-[#1e1711]"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  《{data.meta.title}》
                </h3>

                <p className="text-[14px] sm:text-[15px] italic leading-[1.85] text-[#2d241b]">
                  {data.colophonSection.closingLine}
                </p>

                <BookFleuron className="w-8 h-4 opacity-60" />

                {/* Wax-Seal / Ribbon Bookmark Style Animation Link on the Very Last Page */}
                <div className="w-full pt-2 flex flex-col items-center gap-2.5">
                  {hasVideoUrl ? (
                    <a
                      href={data.meta.externalVideoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative w-full max-w-[260px] flex items-center gap-3 px-4 py-3 text-left bg-[#29261b] text-[#eadfc6] border border-[#b89a60]/45 shadow-md hover:bg-[#343022] transition-colors"
                    >
                      <WaxSealEmblem className="w-9 h-9 shrink-0 transition-transform duration-200 group-hover:scale-105" />
                      <div className="min-w-0 flex-1">
                        <span className="block text-[10px] tracking-[0.18em] uppercase text-[#c4a66a]">
                          ANIMATION FILM
                        </span>
                        <span className="block text-xs sm:text-[13px] font-medium truncate">
                          {data.meta.externalVideoButtonLabel}
                        </span>
                      </div>
                      <ArrowUpRight className="w-4 h-4 shrink-0 text-[#c4a66a]" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={onOpenVideo}
                      className="group relative w-full max-w-[260px] flex items-center gap-3 px-4 py-3 text-left bg-[#29261b] text-[#eadfc6] border border-[#b89a60]/45 shadow-md hover:bg-[#343022] transition-colors"
                    >
                      <WaxSealEmblem className="w-9 h-9 shrink-0 transition-transform duration-200 group-hover:scale-105" />
                      <div className="min-w-0 flex-1">
                        <span className="block text-[10px] tracking-[0.18em] uppercase text-[#c4a66a]">
                          ANIMATION FILM
                        </span>
                        <span className="block text-xs sm:text-[13px] font-medium truncate">
                          {data.meta.externalVideoButtonLabel}
                        </span>
                      </div>
                      <Film className="w-4 h-4 shrink-0 text-[#c4a66a]" />
                    </button>
                  )}

                  {hasVideoUrl && (
                    <button
                      type="button"
                      onClick={onOpenVideo}
                      className="text-[11px] text-[#5c4b39] underline underline-offset-4 hover:text-[#1e1711] transition-colors"
                    >
                      책 안에서 바로 영상 재생하기
                    </button>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onGoToSpread(0, 'left')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs text-[#4b3e30] border border-[#4b3e30]/30 hover:bg-[#4b3e30]/10 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                겉표지로 책 덮기
              </button>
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
