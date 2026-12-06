import React from 'react';
import { BookOpen } from 'lucide-react';
import { CodexBookData, CoverBindingTone, FoilTone } from '../types/codex';
import { ArchivalPlateImage, CoverWoodcutEngraving } from './OrnamentalSvg';

const BINDING_SURFACES: Record<CoverBindingTone, { bg: string; spine: string }> = {
  'worn-olive-leather': {
    bg: 'linear-gradient(156deg, #322f22 0%, #262318 48%, #1a1710 100%)',
    spine:
      'linear-gradient(to right, rgba(0,0,0,0.48) 0%, rgba(255,244,218,0.05) 34%, rgba(0,0,0,0.34) 84%, rgba(0,0,0,0.12) 100%)',
  },
  'aged-leather': {
    bg: 'linear-gradient(156deg, #3c291e 0%, #2d1e15 50%, #1e130c 100%)',
    spine:
      'linear-gradient(to right, rgba(0,0,0,0.48) 0%, rgba(255,245,230,0.05) 38%, rgba(0,0,0,0.34) 85%, rgba(0,0,0,0.12) 100%)',
  },
  'forest-green': {
    bg: 'linear-gradient(156deg, #223528 0%, #18271e 48%, #101b14 100%)',
    spine:
      'linear-gradient(to right, rgba(0,0,0,0.45) 0%, rgba(255,255,255,0.04) 36%, rgba(0,0,0,0.3) 84%, rgba(0,0,0,0.1) 100%)',
  },
};

const STAMP_COLORS: Record<FoilTone, { ink: string; border: string; sub: string }> = {
  'antique-gold': {
    ink: '#c7a96e',
    border: 'rgba(199, 169, 110, 0.34)',
    sub: '#d4c6ab',
  },
  'muted-brass': {
    ink: '#bd9d62',
    border: 'rgba(189, 157, 98, 0.32)',
    sub: '#cebfa3',
  },
  'warm-ochre': {
    ink: '#ceb480',
    border: 'rgba(206, 180, 128, 0.34)',
    sub: '#d9ccb2',
  },
};

interface FlipbookCoverProps {
  data: CodexBookData;
  onOpenBook: () => void;
}

export function FlipbookCover({ data, onOpenBook }: FlipbookCoverProps) {
  const binding =
    BINDING_SURFACES[data.meta.coverTone] ?? BINDING_SURFACES['worn-olive-leather'];
  const stamp = STAMP_COLORS[data.meta.foilTone] ?? STAMP_COLORS['antique-gold'];
  const hasCustomCoverImage = Boolean(data.cover.thumbnailImage);

  return (
    <div className="relative flex flex-col items-center justify-center w-full py-2">
      {/* 19th-Century Worn Leather Bound Book Cover */}
      <div
        role="button"
        tabIndex={0}
        onClick={onOpenBook}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenBook();
          }
        }}
        aria-label={`${data.meta.title} 표지 펼치기`}
        className="group relative w-full max-w-[460px] aspect-[3/4.2] rounded-r-lg rounded-l-xs cursor-pointer select-none transition-transform duration-300 ease-out hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c7a96e]"
        style={{
          background: binding.bg,
          boxShadow:
            '16px 22px 44px rgba(0, 0, 0, 0.68), 4px 6px 14px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255,244,220,0.08)',
        }}
      >
        {/* Aged Ivory Stacked Paper Fore-edge & Bottom Edge */}
        <div
          aria-hidden="true"
          className="absolute top-[7px] bottom-[7px] -right-[8px] w-[8px] rounded-r-xs pointer-events-none"
          style={{
            background:
              'repeating-linear-gradient(to right, #cbbba0 0px, #dfd2b6 1.5px, #b29f7d 3px)',
            boxShadow: 'inset 2px 0 3px rgba(0,0,0,0.34)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute left-[18px] right-0 -bottom-[6px] h-[6px] rounded-b-xs pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, #bfa988 0%, #93805f 100%)',
          }}
        />

        {/* Worn Leather Grain & Rubbed Corner Patina */}
        <div className="absolute inset-0 worn-leather-texture rounded-r-lg rounded-l-xs pointer-events-none" />

        {/* Left Book Spine with Raised Cord Bands */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-8 sm:w-9 rounded-l-xs pointer-events-none"
          style={{
            background: binding.spine,
            borderRight: '1px solid rgba(0,0,0,0.42)',
          }}
        >
          {[17, 33, 67, 83].map((pct) => (
            <div
              key={pct}
              className="absolute inset-x-0 h-[3px]"
              style={{
                top: `${pct}%`,
                background: 'linear-gradient(to bottom, rgba(255,246,224,0.09), rgba(0,0,0,0.44))',
              }}
            />
          ))}
        </div>

        {/* Cover Composition: Blind-Tooled Frame, Restrained Foil Title, & Custom Etching */}
        <div className="relative h-full pl-11 sm:pl-13 pr-6 sm:pr-8 py-7 sm:py-9 flex flex-col justify-between">
          {/* Double Blind-Tooled & Gold-Rule Border Frame */}
          <div
            aria-hidden="true"
            className="absolute top-5 right-5 bottom-5 left-12 sm:left-13 pointer-events-none border"
            style={{
              borderColor: stamp.border,
              boxShadow: 'inset 0 0 0 4px transparent, inset 0 0 0 5px rgba(0,0,0,0.22)',
            }}
          />

          {/* Top Quiet Inscription (pure Korean book imprint, no modern English tags) */}
          <div className="relative z-10 text-center pt-1">
            {data.cover.topInscription && (
              <p
                className="text-[11px] tracking-[0.14em] opacity-75"
                style={{ color: stamp.sub }}
              >
                {data.cover.topInscription}
              </p>
            )}
          </div>

          {/* Centerpiece: Restrained Foil Title + Hand-Drawn Woodcut Engraving */}
          <div className="relative z-10 flex flex-col items-center text-center my-auto px-2">
            <h1
              className="text-[22px] sm:text-[26px] font-semibold tracking-[0.04em] leading-snug aged-gold-stamped whitespace-nowrap"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              〈{data.meta.title}〉
            </h1>

            {data.meta.coverSubtitle && (
              <p
                className="text-xs tracking-wider leading-relaxed mt-2 opacity-80"
                style={{ color: stamp.sub }}
              >
                {data.meta.coverSubtitle}
              </p>
            )}

            {/* Etching Illustration Plate (Custom image if uploaded, else bespoke SVG woodcut) */}
            <div className="w-full max-w-[260px] sm:max-w-[280px] my-5">
              {hasCustomCoverImage ? (
                <div
                  className="p-1.5 border bg-[#14110c]/70"
                  style={{ borderColor: stamp.border }}
                >
                  <ArchivalPlateImage
                    src={data.cover.thumbnailImage}
                    alt={data.meta.title}
                    className="w-full aspect-[16/11]"
                  />
                </div>
              ) : (
                <CoverWoodcutEngraving
                  inkColor={stamp.ink}
                  className="w-full h-auto opacity-90"
                />
              )}
            </div>
          </div>

          {/* Bottom Year & Quiet Open Affordance */}
          <div className="relative z-10 flex flex-col items-center gap-2.5 pb-1">
            {data.cover.bottomMark && (
              <span
                className="text-[11px] tracking-[0.22em] opacity-65 tabular-nums"
                style={{ fontFamily: 'var(--font-display)', color: stamp.ink }}
              >
                {data.cover.bottomMark}
              </span>
            )}

            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 text-xs tracking-wider border transition-colors duration-200 group-hover:bg-white/5 whitespace-nowrap"
              style={{
                borderColor: stamp.border,
                color: stamp.ink,
              }}
            >
              <BookOpen className="w-3.5 h-3.5 opacity-80" />
              책 펼치기
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
