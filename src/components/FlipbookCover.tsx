import React from 'react';
import { BookOpen } from 'lucide-react';
import { CodexBookData, CoverBindingTone, FoilTone } from '../types/codex';
import { ArchivalPlateImage } from './OrnamentalSvg';

const BINDING_SURFACES: Record<CoverBindingTone, { bg: string; spine: string }> = {
  'forest-green': {
    bg: 'linear-gradient(155deg, #213729 0%, #18291f 48%, #111d16 100%)',
    spine: 'linear-gradient(to right, rgba(0,0,0,0.42) 0%, rgba(255,255,255,0.04) 36%, rgba(0,0,0,0.28) 84%, rgba(0,0,0,0.08) 100%)',
  },
  'aged-leather': {
    bg: 'linear-gradient(155deg, #3a271d 0%, #2b1c14 50%, #1d120c 100%)',
    spine: 'linear-gradient(to right, rgba(0,0,0,0.46) 0%, rgba(255,245,230,0.05) 38%, rgba(0,0,0,0.32) 85%, rgba(0,0,0,0.1) 100%)',
  },
  'slate-green': {
    bg: 'linear-gradient(155deg, #1f3330 0%, #162624 48%, #0f1b19 100%)',
    spine: 'linear-gradient(to right, rgba(0,0,0,0.44) 0%, rgba(255,255,255,0.04) 36%, rgba(0,0,0,0.3) 84%, rgba(0,0,0,0.08) 100%)',
  },
};

const STAMP_COLORS: Record<FoilTone, { ink: string; border: string }> = {
  'antique-gold': { ink: '#c9ac72', border: 'rgba(201, 172, 114, 0.36)' },
  'muted-brass': { ink: '#bfa065', border: 'rgba(191, 160, 101, 0.34)' },
  'warm-ochre': { ink: '#cfb684', border: 'rgba(207, 182, 132, 0.36)' },
};

interface FlipbookCoverProps {
  data: CodexBookData;
  onOpenBook: () => void;
}

export function FlipbookCover({ data, onOpenBook }: FlipbookCoverProps) {
  const binding = BINDING_SURFACES[data.meta.coverTone] ?? BINDING_SURFACES['forest-green'];
  const stamp = STAMP_COLORS[data.meta.foilTone] ?? STAMP_COLORS['antique-gold'];
  const hasCustomCoverImage = Boolean(data.cover.thumbnailImage);

  return (
    <div className="relative flex flex-col items-center justify-center w-full py-2">
      {/* Matte 19th-Century Hardcover Book */}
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
        className="group relative w-full max-w-[470px] aspect-[3/4.2] rounded-r-lg rounded-l-xs cursor-pointer select-none transition-transform duration-300 ease-out hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9ac72]"
        style={{
          background: binding.bg,
          boxShadow:
            '14px 20px 40px rgba(0, 0, 0, 0.65), 3px 5px 12px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255,248,230,0.08)',
        }}
      >
        {/* Aged Ivory Stacked Paper Fore-edge & Bottom Edge */}
        <div
          aria-hidden="true"
          className="absolute top-[7px] bottom-[7px] -right-[8px] w-[8px] rounded-r-xs pointer-events-none"
          style={{
            background:
              'repeating-linear-gradient(to right, #cfc0a3 0px, #e3d6bc 1.5px, #b8a685 3px)',
            boxShadow: 'inset 2px 0 3px rgba(0,0,0,0.3)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute left-[18px] right-0 -bottom-[6px] h-[6px] rounded-b-xs pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, #c4b394 0%, #9b8968 100%)',
          }}
        />

        {/* Matte Cloth / Leather Texture Overlay */}
        <div className="absolute inset-0 matte-binding-texture rounded-r-lg rounded-l-xs pointer-events-none" />

        {/* Left Book Spine with Subtle Blind-Tooled Bands */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-8 sm:w-10 rounded-l-xs pointer-events-none"
          style={{
            background: binding.spine,
            borderRight: '1px solid rgba(0,0,0,0.35)',
          }}
        >
          {[18, 34, 66, 82].map((pct) => (
            <div
              key={pct}
              className="absolute inset-x-0 h-[3px]"
              style={{
                top: `${pct}%`,
                background: 'linear-gradient(to bottom, rgba(255,248,230,0.08), rgba(0,0,0,0.38))',
              }}
            />
          ))}
        </div>

        {/* Cover Layout: Restrained Debossed Frame + Centered Stamped Gold Title */}
        <div className="relative h-full pl-11 sm:pl-14 pr-6 sm:pr-8 py-8 sm:py-10 flex flex-col justify-between">
          {/* Subtle Single Debossed Border Rule */}
          <div
            aria-hidden="true"
            className="absolute top-5 right-5 bottom-5 left-12 sm:left-14 pointer-events-none border"
            style={{
              borderColor: stamp.border,
              boxShadow: 'inset 0 0 0 4px transparent, inset 0 0 0 5px rgba(0,0,0,0.18)',
            }}
          />

          {/* Top Restrained Inscription */}
          <div className="relative z-10 text-center pt-1">
            {data.cover.topInscription && (
              <p
                className="text-[10px] sm:text-[11px] tracking-[0.26em] uppercase opacity-75"
                style={{ fontFamily: 'var(--font-display)', color: stamp.ink }}
              >
                {data.cover.topInscription}
              </p>
            )}
          </div>

          {/* Centerpiece: Dignified Stamped Title & Optional Cover Illustration */}
          <div className="relative z-10 flex flex-col items-center text-center my-auto px-3">
            {hasCustomCoverImage && (
              <div
                className="w-36 sm:w-44 aspect-[3/3.6] mb-6 p-1 border bg-[#121914]/60"
                style={{ borderColor: stamp.border }}
              >
                <ArchivalPlateImage
                  src={data.cover.thumbnailImage}
                  alt={data.meta.title}
                  className="w-full h-full"
                />
              </div>
            )}

            <h1
              className="text-2xl sm:text-[34px] font-semibold tracking-[0.04em] leading-snug aged-gold-stamped"
              style={{
                fontFamily: 'var(--font-body)',
                textWrap: 'balance',
              }}
            >
              {data.meta.title}
            </h1>

            {data.meta.coverSubtitle && (
              <>
                <div
                  className="w-14 h-px my-4 opacity-50"
                  style={{ backgroundColor: stamp.ink }}
                />
                <p
                  className="text-xs sm:text-[13px] tracking-wider leading-relaxed max-w-[260px] opacity-85"
                  style={{ color: '#d7cab0' }}
                >
                  {data.meta.coverSubtitle}
                </p>
              </>
            )}
          </div>

          {/* Bottom Year & Subtle Open Affordance */}
          <div className="relative z-10 flex flex-col items-center gap-3 pb-1">
            {data.cover.bottomMark && (
              <span
                className="text-[10px] tracking-[0.24em] uppercase opacity-65 tabular-nums"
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
