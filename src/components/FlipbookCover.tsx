import React from 'react';
import { BookOpen } from 'lucide-react';
import { CodexBookData, CoverBindingTone, FoilTone } from '../types/codex';
import { ArchivalPlateImage, CoverWoodcutEngraving } from './OrnamentalSvg';

const BINDING_SURFACES: Record<
  CoverBindingTone,
  { bg: string; spine: string; edgeHighlight: string }
> = {
  'worn-olive-leather': {
    bg: 'linear-gradient(154deg, #322f22 0%, #262319 46%, #1a1811 100%)',
    spine:
      'linear-gradient(to right, rgba(10,8,5,0.55) 0%, rgba(168,146,102,0.06) 34%, rgba(12,10,6,0.38) 84%, rgba(0,0,0,0.12) 100%)',
    edgeHighlight: 'rgba(182, 156, 106, 0.14)',
  },
  'aged-leather': {
    bg: 'linear-gradient(154deg, #3b281d 0%, #2b1c14 48%, #1c120c 100%)',
    spine:
      'linear-gradient(to right, rgba(10,6,4,0.56) 0%, rgba(220,185,140,0.06) 36%, rgba(12,8,5,0.38) 85%, rgba(0,0,0,0.12) 100%)',
    edgeHighlight: 'rgba(196, 154, 108, 0.14)',
  },
  'forest-green': {
    bg: 'linear-gradient(154deg, #213428 0%, #17261c 48%, #101b14 100%)',
    spine:
      'linear-gradient(to right, rgba(6,10,7,0.52) 0%, rgba(200,220,195,0.05) 36%, rgba(8,12,9,0.34) 84%, rgba(0,0,0,0.1) 100%)',
    edgeHighlight: 'rgba(184, 168, 120, 0.14)',
  },
};

const STAMP_COLORS: Record<FoilTone, { ink: string; border: string }> = {
  'antique-gold': { ink: '#c4a66a', border: 'rgba(196, 166, 106, 0.34)' },
  'muted-brass': { ink: '#b9995d', border: 'rgba(185, 153, 93, 0.32)' },
  'warm-ochre': { ink: '#cbb27e', border: 'rgba(203, 178, 126, 0.34)' },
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
      {/* Worn 19th-Century Vintage Leather Hardcover */}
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
        className="group relative w-full max-w-[465px] aspect-[3/4.25] rounded-r-md rounded-l-xs cursor-pointer select-none transition-transform duration-300 ease-out hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c4a66a]"
        style={{
          background: binding.bg,
          boxShadow:
            '16px 22px 44px rgba(0, 0, 0, 0.72), 4px 6px 14px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255,244,216,0.07), inset -2px -2px 10px rgba(0,0,0,0.45)',
        }}
      >
        {/* Aged Ivory Stacked Paper Fore-edge & Bottom Edge */}
        <div
          aria-hidden="true"
          className="absolute top-[7px] bottom-[7px] -right-[8px] w-[8px] rounded-r-xs pointer-events-none"
          style={{
            background:
              'repeating-linear-gradient(to right, #cab997 0px, #dfd2b6 1.5px, #b09d7b 3px)',
            boxShadow: 'inset 2px 0 3px rgba(0,0,0,0.35)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute left-[18px] right-0 -bottom-[6px] h-[6px] rounded-b-xs pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, #bfa984 0%, #927e5a 100%)',
          }}
        />

        {/* Tactile Worn Leather Grain & Rubbed Corner Patina */}
        <div className="absolute inset-0 worn-leather-texture rounded-r-md rounded-l-xs pointer-events-none" />

        {/* Subtle Rubbed Corner Patina (Top-Right & Bottom-Right wear) */}
        <div
          aria-hidden="true"
          className="absolute top-0 right-0 w-14 h-14 rounded-tr-md pointer-events-none"
          style={{
            background: `radial-gradient(circle at 100% 0%, ${binding.edgeHighlight} 0%, transparent 65%)`,
          }}
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 right-0 w-16 h-16 rounded-br-md pointer-events-none"
          style={{
            background: `radial-gradient(circle at 100% 100%, ${binding.edgeHighlight} 0%, transparent 68%)`,
          }}
        />

        {/* Left Book Spine with Raised Cord Hubs & Blind-Tooled Crease */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-8 sm:w-10 rounded-l-xs pointer-events-none"
          style={{
            background: binding.spine,
            borderRight: '1px solid rgba(0,0,0,0.42)',
          }}
        >
          {[16, 33, 67, 84].map((pct) => (
            <div
              key={pct}
              className="absolute inset-x-0 h-[4px]"
              style={{
                top: `${pct}%`,
                background:
                  'linear-gradient(to bottom, rgba(212,188,142,0.08), rgba(0,0,0,0.48))',
              }}
            />
          ))}
        </div>

        {/* Cover Composition: Blind-Tooled Frame, Restrained Ming Title & Etching Plate */}
        <div className="relative h-full pl-11 sm:pl-14 pr-6 sm:pr-8 py-7 sm:py-8 flex flex-col justify-between">
          {/* Outer Debossed Rule & Inner Hairline */}
          <div
            aria-hidden="true"
            className="absolute top-4 right-4 bottom-4 left-11 sm:left-13 pointer-events-none border"
            style={{
              borderColor: 'rgba(18, 14, 9, 0.65)',
              boxShadow: `inset 0 0 0 1px ${stamp.border}, inset 0 0 0 5px transparent, inset 0 0 0 6px rgba(10,8,5,0.45)`,
            }}
          />

          {/* Top Latin Inscription + Small Restrained Foil-Stamped Ming Title */}
          <div className="relative z-10 text-center pt-1 px-2">
            {data.cover.topInscription && (
              <p
                className="text-[9.5px] sm:text-[10px] tracking-[0.26em] uppercase opacity-70 mb-3"
                style={{ fontFamily: 'var(--font-display)', color: stamp.ink }}
              >
                {data.cover.topInscription}
              </p>
            )}

            <h1
              className="text-lg sm:text-[22px] font-medium tracking-[0.1em] foil-stamped-title"
              style={{
                fontFamily: 'var(--font-heading)',
                color: stamp.ink,
                textWrap: 'balance',
              }}
            >
              〈{data.meta.title}〉
            </h1>

            {data.meta.coverSubtitle && (
              <p
                className="mt-1.5 text-[11px] sm:text-xs tracking-[0.06em] opacity-75"
                style={{ color: '#cfc1a3' }}
              >
                {data.meta.coverSubtitle}
              </p>
            )}
          </div>

          {/* Central Hand-Crafted Etching Plate (or User Custom Cover Plate) */}
          <div className="relative z-10 flex flex-col items-center justify-center my-auto px-2">
            {hasCustomCoverImage ? (
              <div
                className="w-40 sm:w-48 aspect-[3/3.6] p-1 border bg-[#14120c]/70"
                style={{ borderColor: stamp.border }}
              >
                <ArchivalPlateImage
                  src={data.cover.thumbnailImage}
                  alt={data.meta.title}
                  className="w-full h-full"
                />
              </div>
            ) : (
              <div className="w-44 sm:w-52">
                <CoverWoodcutEngraving
                  strokeColor={stamp.ink}
                  className="w-full h-auto drop-shadow-[0_1px_1px_rgba(0,0,0,0.65)]"
                />
              </div>
            )}
          </div>

          {/* Bottom Year Mark & Quiet Open Prompt */}
          <div className="relative z-10 flex flex-col items-center gap-2.5 pb-0.5">
            {data.cover.bottomMark && (
              <span
                className="text-[9.5px] tracking-[0.24em] uppercase opacity-60 tabular-nums"
                style={{ fontFamily: 'var(--font-display)', color: stamp.ink }}
              >
                {data.cover.bottomMark}
              </span>
            )}

            <span
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[11px] tracking-[0.12em] border transition-colors duration-200 group-hover:bg-white/5 whitespace-nowrap"
              style={{
                borderColor: stamp.border,
                color: stamp.ink,
              }}
            >
              <BookOpen className="w-3 h-3 opacity-80" />
              책 펼치기
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
