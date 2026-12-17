import React from 'react';
import { BookOpen } from 'lucide-react';
import { CodexBookData, CoverBindingTone, FoilTone } from '../types/codex';
import {
  ArchivalPlateImage,
  CoverWoodcutEngraving,
  SixPointStar,
} from './OrnamentalSvg';

const BINDING_SURFACES: Record<CoverBindingTone, { bg: string; spine: string }> = {
  'vintage-burgundy': {
    bg: 'linear-gradient(155deg, #4a151b 0%, #3b1015 48%, #2b0a0e 100%)',
    spine:
      'linear-gradient(to right, rgba(16,4,6,0.52) 0%, rgba(255,228,210,0.08) 36%, rgba(16,4,6,0.38) 84%, rgba(16,4,6,0.14) 100%)',
  },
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
};

const STAMP_COLORS: Record<FoilTone, { ink: string; border: string; sub: string }> = {
  'antique-gold': {
    ink: '#d4af37',
    border: 'rgba(212, 175, 55, 0.36)',
    sub: '#d7c9a6',
  },
  'muted-brass': {
    ink: '#c5a049',
    border: 'rgba(197, 160, 73, 0.34)',
    sub: '#cfc09e',
  },
  'warm-ochre': {
    ink: '#dbb962',
    border: 'rgba(219, 185, 98, 0.36)',
    sub: '#dfd2b3',
  },
};

interface FlipbookCoverProps {
  data: CodexBookData;
  onOpenBook: () => void;
}

export function FlipbookCover({ data, onOpenBook }: FlipbookCoverProps) {
  const binding =
    BINDING_SURFACES[data.meta.coverTone] ?? BINDING_SURFACES['vintage-burgundy'];
  const stamp = STAMP_COLORS[data.meta.foilTone] ?? STAMP_COLORS['antique-gold'];
  const hasCustomCoverImage = Boolean(data.cover.thumbnailImage);

  return (
    <div className="relative flex flex-col items-center justify-center w-full py-2">
      {/* Vintage Burgundy Leather Hardcover Book with Gold Foil Stamping */}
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
        className="group relative w-full max-w-[450px] aspect-[3/4.35] rounded-r-lg rounded-l-xs cursor-pointer select-none transition-transform duration-300 ease-out hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
        style={{
          background: binding.bg,
          boxShadow:
            '16px 22px 44px rgba(0, 0, 0, 0.7), 4px 6px 14px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255,248,230,0.08)',
        }}
      >
        {/* Aged Ivory Stacked Paper Fore-edge & Bottom Edge */}
        <div
          aria-hidden="true"
          className="absolute top-[7px] bottom-[7px] -right-[8px] w-[8px] rounded-r-xs pointer-events-none"
          style={{
            background:
              'repeating-linear-gradient(to right, #cbbba0 0px, #e3d6bc 1.5px, #b29f7d 3px)',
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

        {/* Worn Leather Weave & Rubbed Edge Patina */}
        <div className="absolute inset-0 worn-cloth-binding-texture rounded-r-lg rounded-l-xs pointer-events-none" />
        {/* Subtle Gold Foil Outer Blind-Tooled Frame */}
        <div
          aria-hidden="true"
          className="absolute top-3 bottom-3 right-3 left-9 sm:left-10 border pointer-events-none rounded-r-sm"
          style={{ borderColor: stamp.border }}
        />

        {/* Left Book Spine with Subtle Binding Ridge */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-7 sm:w-8 rounded-l-xs pointer-events-none"
          style={{
            background: binding.spine,
            borderRight: '1px solid rgba(0,0,0,0.45)',
          }}
        >
          {[18, 34, 66, 82].map((pct) => (
            <div
              key={pct}
              className="absolute inset-x-0 h-[2px]"
              style={{
                top: `${pct}%`,
                background:
                  'linear-gradient(to bottom, rgba(255,246,224,0.08), rgba(0,0,0,0.45))',
              }}
            />
          ))}
        </div>

        {/* Cover Composition (Reference 1 Hierarchy: Top Gold Foil Title + Star Motifs -> Gold Woodcut Frame -> Bottom Year) */}
        <div className="relative h-full pl-10 sm:pl-12 pr-5 sm:pr-7 py-6 sm:py-7 flex flex-col justify-between items-center text-center">
          {/* Top Gold-Stamped Serif Title & Flanking 6-Pointed Stars */}
          <div className="relative z-10 w-full pt-1 space-y-1.5">
            <h1
              className="text-[22px] sm:text-[26px] font-semibold tracking-[0.06em] leading-snug gold-foil-stamped whitespace-nowrap"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              《{data.meta.title}》
            </h1>

            {data.meta.coverSubtitle && (
              <div className="flex items-center justify-center gap-2.5 pt-0.5">
                <SixPointStar color={stamp.ink} className="w-2.5 h-2.5 shrink-0" />
                <p
                  className="text-[11px] sm:text-xs tracking-[0.12em] opacity-90"
                  style={{ color: stamp.ink }}
                >
                  {data.meta.coverSubtitle}
                </p>
                <SixPointStar color={stamp.ink} className="w-2.5 h-2.5 shrink-0" />
              </div>
            )}
          </div>

          {/* Centerpiece: Tall Gold Woodcut Illustration Frame (Image 1 Layout) */}
          <div className="relative z-10 w-full max-w-[260px] sm:max-w-[282px] my-auto py-1">
            {hasCustomCoverImage ? (
              <div
                className="p-1.5 border bg-[#2b0a0e]/85"
                style={{ borderColor: stamp.ink }}
              >
                <ArchivalPlateImage
                  src={data.cover.thumbnailImage}
                  alt={data.meta.title}
                  className="w-full aspect-[4/5] border-none"
                />
              </div>
            ) : (
              <CoverWoodcutEngraving
                inkColor={stamp.ink}
                className="w-full h-auto opacity-95"
              />
            )}
          </div>

          {/* Bottom Imprint / Year & Subtle Open Affordance */}
          <div className="relative z-10 flex flex-col items-center gap-2 pb-0.5">
            {data.cover.bottomMark && (
              <span
                className="text-xs tracking-[0.22em] tabular-nums gold-foil-stamped"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {data.cover.bottomMark}
              </span>
            )}

            <span
              className="inline-flex items-center gap-1.5 px-4 py-1 text-[11px] tracking-wider border transition-colors duration-200 group-hover:bg-white/5 whitespace-nowrap"
              style={{
                borderColor: stamp.border,
                color: stamp.ink,
              }}
            >
              <BookOpen className="w-3.5 h-3.5 opacity-85" />
              책 펼치기
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
