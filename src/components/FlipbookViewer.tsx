import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Link2, X } from 'lucide-react';
import { CodexBookData, TocChapterMeta } from '../types/codex';
import { BookSpreadDescriptor, getChapterStartSpread } from '../utils/bookPagination';
import { FlipbookCover } from './FlipbookCover';
import { BookSpreadPages } from './BookSpreadPages';
import { ArchivalPlateImage } from './OrnamentalSvg';

interface FlipbookViewerProps {
  data: CodexBookData;
  spreads: BookSpreadDescriptor[];
  activeSpread: number;
  onChangeSpread: (nextSpread: number) => void;
  onOpenVideoSetup: () => void;
  isEditorOpen: boolean;
}

function getEmbeddableVideoInfo(url: string):
  | { kind: 'iframe'; src: string }
  | { kind: 'video'; src: string }
  | { kind: 'external'; src: string } {
  const trimmed = url.trim();
  if (!trimmed) return { kind: 'external', src: '' };

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '');

    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const vid = parsed.searchParams.get('v');
      if (vid) {
        return { kind: 'iframe', src: `https://www.youtube.com/embed/${vid}` };
      }
      if (parsed.pathname.startsWith('/embed/')) {
        return { kind: 'iframe', src: trimmed };
      }
    }
    if (host === 'youtu.be') {
      const vid = parsed.pathname.slice(1);
      if (vid) {
        return { kind: 'iframe', src: `https://www.youtube.com/embed/${vid}` };
      }
    }
    if (host === 'vimeo.com') {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      if (id && /^\d+$/.test(id)) {
        return { kind: 'iframe', src: `https://player.vimeo.com/video/${id}` };
      }
    }
    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(parsed.pathname)) {
      return { kind: 'video', src: trimmed };
    }
  } catch {
    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed)) {
      return { kind: 'video', src: trimmed };
    }
  }

  return { kind: 'external', src: trimmed };
}

export function FlipbookViewer({
  data,
  spreads,
  activeSpread,
  onChangeSpread,
  onOpenVideoSetup,
  isEditorOpen,
}: FlipbookViewerProps) {
  const [mobileLeaf, setMobileLeaf] = useState<'left' | 'right'>('left');
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev'>('next');
  const [isFlipping, setIsFlipping] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const flipTimeoutRef = useRef<number | null>(null);

  const maxSpreadIndex = Math.max(0, spreads.length - 1);
  const clampedSpreadIndex = Math.max(0, Math.min(maxSpreadIndex, activeSpread));
  const currentSpread = spreads[clampedSpreadIndex] ?? spreads[0];

  const totalPrintedPages = useMemo(() => {
    let maxPage = 0;
    for (const sp of spreads) {
      if (sp.leftPage && sp.leftPage.pageNumber > maxPage) {
        maxPage = sp.leftPage.pageNumber;
      }
      if (sp.rightPage && sp.rightPage.pageNumber > maxPage) {
        maxPage = sp.rightPage.pageNumber;
      }
    }
    return maxPage;
  }, [spreads]);

  const registeredStillIndices = useMemo(
    () =>
      data.stillCutsSection.items
        .map((item, idx) => (item.image ? idx : -1))
        .filter((idx) => idx >= 0),
    [data.stillCutsSection.items]
  );

  const triggerFlipAnimation = useCallback((dir: 'next' | 'prev') => {
    setFlipDirection(dir);
    setIsFlipping(true);
    if (flipTimeoutRef.current) {
      window.clearTimeout(flipTimeoutRef.current);
    }
    flipTimeoutRef.current = window.setTimeout(() => {
      setIsFlipping(false);
    }, 440);
  }, []);

  useEffect(() => {
    return () => {
      if (flipTimeoutRef.current) {
        window.clearTimeout(flipTimeoutRef.current);
      }
    };
  }, []);

  const goToSpread = useCallback(
    (target: number, targetLeaf: 'left' | 'right' = 'left') => {
      const clamped = Math.max(0, Math.min(maxSpreadIndex, target));
      if (clamped === clampedSpreadIndex && targetLeaf === mobileLeaf) return;
      const dir = clamped >= clampedSpreadIndex ? 'next' : 'prev';
      triggerFlipAnimation(dir);
      setMobileLeaf(targetLeaf);
      onChangeSpread(clamped);
    },
    [clampedSpreadIndex, maxSpreadIndex, mobileLeaf, onChangeSpread, triggerFlipAnimation]
  );

  const hasRightLeafOnCurrent =
    Boolean(currentSpread.rightPage) &&
    currentSpread.rightPage?.kind !== 'backCoverEndpaper';

  const handleNext = useCallback(() => {
    const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;
    if (clampedSpreadIndex === 0) {
      goToSpread(1, 'left');
      return;
    }
    if (!isDesktop && mobileLeaf === 'left' && hasRightLeafOnCurrent) {
      triggerFlipAnimation('next');
      setMobileLeaf('right');
      return;
    }
    if (clampedSpreadIndex < maxSpreadIndex) {
      goToSpread(clampedSpreadIndex + 1, 'left');
    }
  }, [
    clampedSpreadIndex,
    goToSpread,
    hasRightLeafOnCurrent,
    maxSpreadIndex,
    mobileLeaf,
    triggerFlipAnimation,
  ]);

  const handlePrev = useCallback(() => {
    const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;
    if (clampedSpreadIndex === 0) return;
    if (!isDesktop && mobileLeaf === 'right') {
      triggerFlipAnimation('prev');
      setMobileLeaf('left');
      return;
    }
    if (clampedSpreadIndex === 1) {
      goToSpread(0, 'left');
      return;
    }
    goToSpread(clampedSpreadIndex - 1, isDesktop ? 'left' : 'right');
  }, [clampedSpreadIndex, goToSpread, mobileLeaf, triggerFlipAnimation]);

  const stepLightbox = useCallback(
    (delta: 1 | -1) => {
      if (lightboxIndex === null || registeredStillIndices.length === 0) return;
      const pos = registeredStillIndices.indexOf(lightboxIndex);
      if (pos === -1) return;
      const nextPos =
        (pos + delta + registeredStillIndices.length) % registeredStillIndices.length;
      setLightboxIndex(registeredStillIndices[nextPos]);
    },
    [lightboxIndex, registeredStillIndices]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (isVideoOpen) {
        if (e.key === 'Escape') setIsVideoOpen(false);
        return;
      }

      if (lightboxIndex !== null) {
        if (e.key === 'Escape') {
          setLightboxIndex(null);
        } else if (e.key === 'ArrowRight') {
          stepLightbox(1);
        } else if (e.key === 'ArrowLeft') {
          stepLightbox(-1);
        }
        return;
      }

      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, isVideoOpen, lightboxIndex, stepLightbox]);

  const activeLightboxStill =
    lightboxIndex !== null ? data.stillCutsSection.items[lightboxIndex] : null;
  const videoInfo = getEmbeddableVideoInfo(data.meta.externalVideoUrl);

  const outerBindingBg =
    data.meta.coverTone === 'aged-leather'
      ? 'linear-gradient(145deg, #352319 0%, #261810 60%, #190f0a 100%)'
      : data.meta.coverTone === 'worn-olive-leather'
        ? 'linear-gradient(145deg, #2d2a1e 0%, #211e15 60%, #16140d 100%)'
        : 'linear-gradient(145deg, #4a151b 0%, #380f14 60%, #2b0a0e 100%)';

  const statusText = useMemo(() => {
    if (clampedSpreadIndex === 0 || !currentSpread.leftPage) {
      return `겉표지 · 전체 ${totalPrintedPages}면`;
    }
    const leftNum = currentSpread.leftPage.pageNumber;
    const rightNum = currentSpread.rightPage?.pageNumber ?? 0;
    if (rightNum > 0) {
      return `${currentSpread.label} · ${leftNum}–${rightNum} / ${totalPrintedPages}면`;
    }
    return `${currentSpread.label} · ${leftNum} / ${totalPrintedPages}면`;
  }, [clampedSpreadIndex, currentSpread, totalPrintedPages]);

  const finaleTarget = getChapterStartSpread(spreads, 'FINALE');

  const isNextDisabled =
    clampedSpreadIndex === maxSpreadIndex &&
    (!hasRightLeafOnCurrent || mobileLeaf === 'right');

  return (
    <div className="relative flex flex-col items-center justify-center w-full flex-1 px-3 sm:px-6 py-4 sm:py-5">
      {/* Main Book Desk Stage */}
      <div
        className={`relative flex items-center justify-center w-full transition-all duration-300 ${
          isEditorOpen ? 'max-w-[960px]' : 'max-w-[1140px]'
        }`}
      >
        {/* Left Page Turn Arrow */}
        {clampedSpreadIndex > 0 && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="이전 페이지"
            className="hidden sm:flex items-center justify-center w-9 h-14 mr-2 lg:mr-4 shrink-0 rounded-xs border border-[#d4af37]/25 bg-[#1b1f25]/85 text-[#d7cab0] hover:bg-[#262b33] hover:text-[#ede4cf] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        {/* Book Shell */}
        {clampedSpreadIndex === 0 ? (
          <div className="w-full flex justify-center book-perspective">
            <FlipbookCover
              data={data}
              onOpenBook={() => goToSpread(1, 'left')}
            />
          </div>
        ) : (
          <div
            className="relative w-full book-perspective"
            style={{
              maxWidth: isEditorOpen ? '880px' : '1040px',
            }}
          >
            {/* Outer Dark Navy-Charcoal Hardcover Backing behind Open Pages */}
            <div
              className="relative rounded-sm p-2 sm:p-3 transition-all duration-300"
              style={{
                background: outerBindingBg,
                boxShadow:
                  '0 24px 56px rgba(0, 0, 0, 0.72), 0 6px 16px rgba(0, 0, 0, 0.5), inset 0 0 0 1px rgba(212, 175, 55, 0.22)',
              }}
            >
              {/* Stacked Paper Edges Left & Right */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute inset-y-2.5 left-1.5 w-2 rounded-l-xs"
                style={{
                  background:
                    'repeating-linear-gradient(to right, #c5b496 0px, #e3d6bc 1.5px, #ac9a7b 3px)',
                }}
              />
              {hasRightLeafOnCurrent && (
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute inset-y-2.5 right-1.5 w-2 rounded-r-xs"
                  style={{
                    background:
                      'repeating-linear-gradient(to left, #c5b496 0px, #e3d6bc 1.5px, #ac9a7b 3px)',
                  }}
                />
              )}

              {/* Open Dual-Page Spread Canvas (Generous Height, Zero Clipping) */}
              <div className="relative mx-auto bg-[#f0e8d4] rounded-xs overflow-hidden min-h-[640px] sm:min-h-[680px] lg:h-[720px] shadow-inner">
                {/* Central Spine Shadow Gutter on Desktop */}
                <div
                  aria-hidden="true"
                  className="hidden lg:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-11 z-20"
                  style={{
                    background:
                      'linear-gradient(to right, rgba(40,28,16,0) 0%, rgba(40,28,16,0.16) 44%, rgba(26,17,8,0.3) 50%, rgba(40,28,16,0.16) 56%, rgba(40,28,16,0) 100%)',
                  }}
                />

                {/* Animated Spread Transition */}
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`${clampedSpreadIndex}-${mobileLeaf}`}
                    initial={{
                      opacity: 0.78,
                      rotateY: flipDirection === 'next' ? 7 : -7,
                    }}
                    animate={{ opacity: 1, rotateY: 0 }}
                    exit={{
                      opacity: 0.78,
                      rotateY: flipDirection === 'next' ? -7 : 7,
                    }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full book-leaf-3d"
                  >
                    <BookSpreadPages
                      spread={currentSpread}
                      allSpreads={spreads}
                      data={data}
                      mobileLeaf={mobileLeaf}
                      onGoToSpread={goToSpread}
                      onOpenLightbox={(stillIdx) => setLightboxIndex(stillIdx)}
                      onOpenVideo={() => setIsVideoOpen(true)}
                    />
                  </motion.div>
                </AnimatePresence>

                {/* 3D Turning Page Leaf Overlay during Flip */}
                <AnimatePresence>
                  {isFlipping && (
                    <motion.div
                      key={`leaf-${clampedSpreadIndex}-${flipDirection}`}
                      aria-hidden="true"
                      initial={{
                        rotateY: flipDirection === 'next' ? 0 : -180,
                        opacity: 0.9,
                      }}
                      animate={{
                        rotateY: flipDirection === 'next' ? -180 : 0,
                        opacity: 0,
                      }}
                      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-1/2 z-30 origin-left book-leaf-3d"
                      style={{
                        background:
                          'linear-gradient(to right, rgba(214, 199, 171, 0.94) 0%, rgba(240, 232, 212, 0.96) 55%, rgba(206, 189, 157, 0.94) 100%)',
                        boxShadow: '-8px 0 24px rgba(25, 16, 8, 0.26)',
                      }}
                    />
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        )}

        {/* Right Page Turn Arrow */}
        {clampedSpreadIndex > 0 && (
          <button
            type="button"
            onClick={handleNext}
            disabled={clampedSpreadIndex === maxSpreadIndex}
            aria-label="다음 페이지"
            className="hidden sm:flex items-center justify-center w-9 h-14 ml-2 lg:ml-4 shrink-0 rounded-xs border border-[#d4af37]/25 bg-[#1b1f25]/85 text-[#d7cab0] hover:bg-[#262b33] hover:text-[#ede4cf] disabled:opacity-25 disabled:pointer-events-none transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Current Page Indicator & Book Chapter Index */}
      <div className="mt-4 flex flex-col items-center gap-2.5 w-full max-w-[1040px] px-2">
        <div className="flex items-center justify-center gap-3 text-xs text-[#b8b0a2]">
          <button
            type="button"
            onClick={handlePrev}
            disabled={clampedSpreadIndex === 0}
            className="inline-flex sm:hidden items-center gap-1 px-3 py-1.5 rounded-xs border border-[#d4af37]/30 bg-[#1e232a] text-[#e2d6be] disabled:opacity-30"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            이전
          </button>

          <span className="tabular-nums tracking-wide">{statusText}</span>

          <button
            type="button"
            onClick={handleNext}
            disabled={isNextDisabled}
            className="inline-flex sm:hidden items-center gap-1 px-3 py-1.5 rounded-xs border border-[#d4af37]/30 bg-[#1e232a] text-[#e2d6be] disabled:opacity-30"
          >
            다음
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Chapter Bookmark Strip */}
        <nav
          aria-label="책 목차 바로가기"
          className="flex flex-wrap items-center justify-center gap-1 bg-[#1b1f25]/90 border border-[#d4af37]/20 rounded-xs p-1"
        >
          <button
            type="button"
            onClick={() => goToSpread(0, 'left')}
            className={`px-2.5 py-1 text-[11px] sm:text-xs transition-colors whitespace-nowrap shrink-0 ${
              clampedSpreadIndex === 0
                ? 'bg-[#2c333b] text-[#d4af37]'
                : 'text-[#bdb6a8] hover:text-[#ede4cf] hover:bg-white/5'
            }`}
          >
            겉표지
          </button>
          <button
            type="button"
            onClick={() => goToSpread(1, 'left')}
            className={`px-2.5 py-1 text-[11px] sm:text-xs transition-colors whitespace-nowrap shrink-0 ${
              clampedSpreadIndex === 1 && mobileLeaf === 'left'
                ? 'bg-[#2c333b] text-[#d4af37]'
                : 'text-[#bdb6a8] hover:text-[#ede4cf] hover:bg-white/5'
            }`}
          >
            차례
          </button>
          {data.innerTitle.chapters.map((ch: TocChapterMeta) => {
            const target = getChapterStartSpread(spreads, ch.chapterId);
            const matchesLeft =
              currentSpread.leftPage?.kind ===
              (ch.chapterId === 'I'
                ? 'preface'
                : ch.chapterId === 'II'
                  ? 'synopsis'
                  : ch.chapterId === 'III'
                    ? 'intent'
                    : ch.chapterId === 'IV'
                      ? 'character'
                      : ch.chapterId === 'V'
                        ? 'timeline'
                        : 'stillCuts');
            const matchesRight =
              currentSpread.rightPage?.kind ===
              (ch.chapterId === 'I'
                ? 'preface'
                : ch.chapterId === 'II'
                  ? 'synopsis'
                  : ch.chapterId === 'III'
                    ? 'intent'
                    : ch.chapterId === 'IV'
                      ? 'character'
                      : ch.chapterId === 'V'
                        ? 'timeline'
                        : 'stillCuts');
            const isActive =
              clampedSpreadIndex > 0 && (matchesLeft || matchesRight);

            return (
              <button
                key={ch.chapterId}
                type="button"
                onClick={() => goToSpread(target.spreadIndex, target.leaf)}
                className={`px-2.5 py-1 text-[11px] sm:text-xs transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#2c333b] text-[#d4af37]'
                    : 'text-[#bdb6a8] hover:text-[#ede4cf] hover:bg-white/5'
                }`}
              >
                <span className="mr-1 opacity-75" style={{ fontFamily: 'var(--font-display)' }}>
                  {ch.romanNumeral}.
                </span>
                {ch.title}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => goToSpread(finaleTarget.spreadIndex, finaleTarget.leaf)}
            className={`px-2.5 py-1 text-[11px] sm:text-xs transition-colors whitespace-nowrap shrink-0 ${
              currentSpread.leftPage?.kind === 'videoFinale'
                ? 'bg-[#2c333b] text-[#d4af37]'
                : 'text-[#bdb6a8] hover:text-[#ede4cf] hover:bg-white/5'
            }`}
          >
            본편 영상
          </button>
        </nav>
      </div>

      {/* Fullscreen Still-Cut Lightbox */}
      {activeLightboxStill && activeLightboxStill.image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxStill.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-[#1a1e24] border border-[#d4af37]/35 rounded-xs overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-[#d4af37]/20 text-[#f0e8d4]">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="text-xs tracking-widest shrink-0 tabular-nums text-[#d4af37]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {activeLightboxStill.sceneNumber}.
                </span>
                <h3 className="text-sm sm:text-base font-medium truncate">
                  {activeLightboxStill.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="확대 뷰어 닫기"
                className="p-1.5 text-[#d7cab0] hover:bg-white/10 rounded-xs transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#0c0e11] flex items-center justify-center max-h-[70vh]">
              <ArchivalPlateImage
                src={activeLightboxStill.image}
                alt={activeLightboxStill.title}
                className="w-full max-h-[68vh] border-none"
                imgClassName="w-full max-h-[68vh] object-contain"
              />

              {registeredStillIndices.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="이전 스틸컷"
                    onClick={() => stepLightbox(-1)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/65 text-[#ede4cf] border border-[#d4af37]/35 hover:bg-[#2c333b]"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="다음 스틸컷"
                    onClick={() => stepLightbox(1)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/65 text-[#ede4cf] border border-[#d4af37]/35 hover:bg-[#2c333b]"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-4 sm:px-6 py-3.5 border-t border-[#d4af37]/15 flex items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-[#cfc3ad] leading-relaxed">
                {activeLightboxStill.description}
              </p>
              <span className="text-xs text-[#d4af37] tabular-nums shrink-0">
                {registeredStillIndices.indexOf(lightboxIndex ?? -1) + 1} /{' '}
                {registeredStillIndices.length}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Video Screening Modal */}
      {isVideoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={data.meta.externalVideoButtonLabel}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8"
          onClick={() => setIsVideoOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#1a1e24] border border-[#d4af37]/35 rounded-xs overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#d4af37]/20 text-[#f0e8d4]">
              <h3 className="text-sm sm:text-base font-medium">
                《{data.meta.title}》 — {data.meta.externalVideoButtonLabel}
              </h3>
              <button
                type="button"
                onClick={() => setIsVideoOpen(false)}
                aria-label="영상 창 닫기"
                className="p-1.5 text-[#d7cab0] hover:bg-white/10 rounded-xs transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {!data.meta.externalVideoUrl ? (
              <div className="p-8 sm:p-12 text-center space-y-4 bg-[#14171c]">
                <p className="text-sm text-[#dfd2b6] leading-relaxed">
                  아직 본편 애니메이션 영상 주소가 연결되지 않았습니다.
                </p>
                <p className="text-xs text-[#a59985] leading-relaxed max-w-md mx-auto">
                  편집 모드의 ‘표지·영상’ 탭에서 YouTube, Vimeo, MP4 또는 상영 페이지 주소를 입력하시면
                  책의 마지막 장에서 바로 영상을 감상하실 수 있습니다.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsVideoOpen(false);
                      onOpenVideoSetup();
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[#2c333b] text-[#ede4cf] border border-[#d4af37]/40 hover:bg-[#37404a]"
                  >
                    <Link2 className="w-4 h-4" />
                    영상 링크 연결하러 가기
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="bg-black aspect-video w-full flex items-center justify-center">
                  {videoInfo.kind === 'iframe' && (
                    <iframe
                      src={videoInfo.src}
                      title={data.meta.title}
                      className="w-full h-full"
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                    />
                  )}
                  {videoInfo.kind === 'video' && (
                    <video
                      src={videoInfo.src}
                      controls
                      autoPlay
                      className="w-full h-full"
                    />
                  )}
                  {videoInfo.kind === 'external' && (
                    <div className="text-center p-8 space-y-4">
                      <p className="text-sm text-[#d7cab0]">
                        {data.meta.externalVideoNote ||
                          '연결된 상영 페이지에서 본편 애니메이션을 감상하실 수 있습니다.'}
                      </p>
                      <a
                        href={videoInfo.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[#2c333b] text-[#ede4cf] border border-[#d4af37]/40 hover:bg-[#37404a]"
                      >
                        <span>본편 상영 페이지로 이동하기</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  )}
                </div>

                <div className="px-5 py-3 border-t border-[#d4af37]/15 flex items-center justify-between gap-4 text-xs text-[#b8ac98]">
                  <span className="truncate">{data.meta.externalVideoNote}</span>
                  <a
                    href={data.meta.externalVideoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#d4af37] hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>새 창에서 열기</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
