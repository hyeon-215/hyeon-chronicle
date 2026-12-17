import React, { useEffect, useState } from 'react';
import { CharacterIllustrationKey, TimelineIllustrationKey } from '../types/codex';

/**
 * Reference 1: 6-Point Gold Foil Star flanking cover title lines
 */
export function SixPointStar({
  color = '#d4af37',
  className = 'w-3 h-3',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M8 1L10.2 5.4L14.8 5.4L11.8 8.4L14.2 12.2L9.6 11.4L8 15L6.4 11.4L1.8 12.2L4.2 8.4L1.2 5.4L5.8 5.4L8 1Z" fill={color} />
    </svg>
  );
}

/**
 * Reference 1: Tall Gold-Foil Woodcut Frame for the Navy-Charcoal Cover
 * Features arched woodland trees, crescent moon, winding forest path, Hamelin spires,
 * Pied Piper playing flute, and the three trailing children.
 */
export function CoverWoodcutEngraving({
  inkColor = '#d4af37',
  className = '',
}: {
  inkColor?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 220 270" fill="none" aria-hidden="true" className={className}>
      {/* Outer Rectangular Woodcut Frame */}
      <rect x="14" y="34" width="192" height="226" stroke={inkColor} strokeWidth="1.5" />
      <rect x="18" y="38" width="184" height="218" stroke={inkColor} strokeOpacity="0.45" strokeWidth="0.7" />

      {/* Crescent Moon Centered Above the Archway (Image 1 signature motif) */}
      <path
        d="M118 14C102 14 91 26 91 41C91 56 103 67 118 67C109 63 104 53 104 41C104 29 109 19 118 14Z"
        fill={inkColor}
      />

      {/* Left & Right Framing Oak/Forest Trees Forming an Arch */}
      <g fill={inkColor}>
        {/* Left Tree Trunk & Roots */}
        <path d="M18 256H38C36 226 35 168 38 118C41 94 56 80 86 72L82 66C52 74 34 88 28 112L26 256Z" />
        {/* Right Tree Trunk & Roots */}
        <path d="M202 256H182C184 226 185 168 182 118C179 94 164 80 134 72L138 66C168 74 186 88 192 112L194 256Z" />
      </g>

      {/* Stylized Gold Leaf Canopy Clusters at Top Left & Right (Image 1 foliage style) */}
      <g stroke={inkColor} strokeWidth="1" fill={inkColor} fillOpacity="0.9">
        {[
          'M22 68C20 56 28 46 36 52C38 40 50 38 54 48C62 42 74 48 72 60C82 62 84 74 72 78C64 84 52 80 46 74C36 80 24 76 22 68Z',
          'M198 68C200 56 192 46 184 52C182 40 170 38 166 48C158 42 146 48 148 60C138 62 136 74 148 78C156 84 168 80 174 74C184 80 196 76 198 68Z',
        ].map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      {/* Negative-space leaf vein cuts inside canopies */}
      <g stroke="#3b1015" strokeWidth="1.2">
        <path d="M38 56L48 68M54 50L56 68M68 58L58 70M182 56L172 68M166 50L164 68M152 58L162 70" />
      </g>

      {/* Distant Rolling Hills & Hamelin Spires Along Horizon */}
      <path d="M40 108C76 96 144 96 180 108" stroke={inkColor} strokeWidth="1.1" />
      <path
        d="M52 104L60 90L66 101L74 82L82 99L90 92L96 103"
        stroke={inkColor}
        strokeWidth="1"
        fill={inkColor}
        fillOpacity="0.22"
      />

      {/* Winding Path / Stream Sweeping from Horizon Down to Foreground */}
      <path
        d="M112 104C98 122 138 134 114 156C88 180 144 198 106 228C88 242 66 250 52 256"
        stroke={inkColor}
        strokeWidth="1.6"
      />
      <path
        d="M122 104C112 122 152 136 128 160C106 182 162 200 130 232C118 244 104 252 94 256"
        stroke={inkColor}
        strokeOpacity="0.7"
        strokeWidth="1.1"
      />
      {/* Horizontal woodcut water/path ripples */}
      {[120, 146, 174, 206, 236].map((y, idx) => (
        <line
          key={y}
          x1={92 + idx * 4}
          y1={y}
          x2={142 - idx * 3}
          y2={y}
          stroke={inkColor}
          strokeOpacity="0.45"
          strokeWidth="0.8"
          strokeDasharray="6 4"
        />
      ))}

      {/* Pied Piper Gold Silhouette (Center-Right Foreground) */}
      <g fill={inkColor}>
        <path d="M138 148L154 142L158 151L136 153Z" />
        <path d="M153 143C161 134 168 131 172 133" stroke={inkColor} strokeWidth="1.2" fill="none" />
        <circle cx="145" cy="158" r="5.5" />
        <path d="M141 164C128 182 120 198 115 212L139 209L144 238L152 238L152 164Z" />
        {/* Flute */}
        <path d="M148 160L178 152" stroke={inkColor} strokeWidth="2.1" />
        <path
          d="M179 147C186 143 190 146 196 142M181 155C188 152 192 156 198 152"
          stroke={inkColor}
          strokeOpacity="0.65"
          strokeWidth="0.9"
          strokeDasharray="2 2.5"
          fill="none"
        />
      </g>

      {/* Three Trailing Children Silhouettes */}
      <g fill={inkColor}>
        {/* Johannes (Foreground Left) */}
        <circle cx="62" cy="196" r="4.2" />
        <path d="M60 201L53 230L64 230L65 246L70 246L67 201Z" />
        {/* Finn (Mid Left) */}
        <circle cx="88" cy="176" r="3.8" />
        <path d="M86 180L81 206L90 206L91 220L95 220L92 180Z" />
        {/* Theo (Closest behind Piper) */}
        <circle cx="112" cy="166" r="3.4" />
        <path d="M110 170L106 192L115 192L116 204L119 204L116 170Z" />
      </g>

      {/* Foreground Woodcut Grass Blades */}
      <path
        d="M38 256C44 244 48 242 52 256M156 256C162 242 168 242 174 256M176 256C180 246 184 246 188 256"
        stroke={inkColor}
        strokeWidth="1.2"
      />
    </svg>
  );
}

/**
 * Reference 2 Layout + Reference 3 Gold/Charcoal Ink Tone:
 * Delicate Engraved Botanical Vine Headpiece for Table of Contents (1면)
 */
export function TocVineHeadpiece({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 68" fill="none" aria-hidden="true" className={className}>
      {/* Central Flower Blossom */}
      <path
        d="M160 12C154 20 154 30 160 38C166 30 166 20 160 12Z"
        stroke="#2c241b"
        strokeWidth="1"
        fill="#c49d40"
        fillOpacity="0.65"
      />
      <path
        d="M160 20C148 24 146 36 154 44M160 20C172 24 174 36 166 44"
        stroke="#2c241b"
        strokeWidth="0.95"
      />
      {/* Left & Right Sweeping Vine Scrolls */}
      <path
        d="M150 22C116 12 72 10 38 18C26 21 20 30 28 36C36 40 46 34 42 26"
        stroke="#b89036"
        strokeWidth="1.4"
      />
      <path
        d="M170 22C204 12 248 10 282 18C294 21 300 30 292 36C284 40 274 34 278 26"
        stroke="#b89036"
        strokeWidth="1.4"
      />
      {/* Symmetrical Acanthus Leaf Clusters */}
      <path
        d="M92 20C76 26 68 42 54 54C64 46 76 42 82 48C78 52 72 58 64 62C80 56 92 44 98 28Z"
        stroke="#2c241b"
        strokeWidth="0.85"
        fill="#c49d40"
        fillOpacity="0.45"
      />
      <path
        d="M228 20C244 26 252 42 266 54C256 46 244 42 238 48C242 52 248 58 256 62C240 56 228 44 222 28Z"
        stroke="#2c241b"
        strokeWidth="0.85"
        fill="#c49d40"
        fillOpacity="0.45"
      />
      {/* Fine Berries & Tendrils */}
      {[48, 62, 114, 206, 258, 272].map((cx) => (
        <circle key={cx} cx={cx} cy="16" r="2.2" fill="#b89036" stroke="#2c241b" strokeWidth="0.7" />
      ))}
    </svg>
  );
}

/**
 * Reference 3 (LE RUBIS) Style Symmetrical Gold & Charcoal Ornamental Headpiece
 */
export function GoldBotanicalHeadpiece({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 340 84" fill="none" aria-hidden="true" className={className}>
      {/* Gold Arched Botanical Foliage Dome */}
      <g fill="#c69e42" fillOpacity="0.88" stroke="#8a6a22" strokeWidth="0.6">
        <path d="M170 8C164 20 164 38 170 72C176 38 176 20 170 8Z" />
        <path d="M170 52C152 42 138 28 124 22C134 36 148 48 168 58Z" />
        <path d="M170 52C188 42 202 28 216 22C206 36 192 48 172 58Z" />
        <path d="M168 62C144 58 118 46 96 42C112 56 138 66 168 68Z" />
        <path d="M172 62C196 58 222 46 244 42C228 56 202 66 172 68Z" />
      </g>

      {/* Charcoal-Black Accent Rosettes Inside the Foliage */}
      {[
        { x: 170, y: 18, r: 4.5 },
        { x: 146, y: 26, r: 4 },
        { x: 194, y: 26, r: 4 },
        { x: 124, y: 38, r: 3.5 },
        { x: 216, y: 38, r: 3.5 },
      ].map((dot, idx) => (
        <g key={idx}>
          <circle cx={dot.x} cy={dot.y} r={dot.r + 2} fill="#c69e42" fillOpacity="0.4" />
          <circle cx={dot.x} cy={dot.y} r={dot.r} fill="#2b251f" />
          <circle cx={dot.x} cy={dot.y} r={1.3} fill="#f2ead8" />
        </g>
      ))}

      {/* Symmetrical Charcoal Silhouettes Flanking Left & Right (Ref 3 dark guardians) */}
      <g fill="#2b251f" stroke="#c69e42" strokeWidth="0.9">
        <path d="M30 74C36 68 42 62 46 52C50 44 62 42 74 46C86 50 98 56 114 60C122 62 128 68 126 74Z" />
        <path d="M310 74C304 68 298 62 294 52C290 44 278 42 266 46C254 50 242 56 226 60C218 62 212 68 214 74Z" />
      </g>
      {/* Internal gold scrollwork lines inside dark silhouettes */}
      <path
        d="M52 68C64 60 80 58 102 66M288 68C276 60 260 58 238 66"
        stroke="#c69e42"
        strokeWidth="0.9"
      />

      {/* Base Hairline */}
      <line x1="20" y1="76" x2="320" y2="76" stroke="#b99036" strokeWidth="0.8" strokeOpacity="0.55" />
    </svg>
  );
}

/**
 * Reference 3 (LE RUBIS) Style Horizontal Antique Gold Botanical Tailpiece Band
 */
export function GoldTailpieceBand({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 18" fill="none" aria-hidden="true" className={className}>
      <rect x="8" y="2" width="304" height="14" stroke="#c69e42" strokeOpacity="0.45" strokeWidth="0.7" />
      {Array.from({ length: 19 }).map((_, idx) => {
        const x = 16 + idx * 16;
        return (
          <g key={idx}>
            <path
              d={`M${x} 9C${x + 4} 3 ${x + 8} 3 ${x + 12} 9C${x + 8} 15 ${x + 4} 15 ${x} 9Z`}
              fill="#c69e42"
              fillOpacity="0.55"
            />
            <circle cx={x + 6} cy="9" r="1.4" fill="#8b6921" fillOpacity="0.7" />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Reference 3 (LE RUBIS) Illuminated Square Gold Floral Drop Cap Box
 */
export function IlluminatedDropCap({ letter }: { letter: string }) {
  return (
    <span
      className="relative float-left mr-3 mt-1 inline-flex items-center justify-center w-[50px] h-[50px] border border-[#b99036] bg-[#f7f0dd] select-none shrink-0"
      aria-hidden="true"
    >
      {/* Gold Botanical Scrollwork Inside Box */}
      <svg viewBox="0 0 50 50" fill="none" className="absolute inset-0 w-full h-full">
        <rect x="2.5" y="2.5" width="45" height="45" stroke="#c69e42" strokeWidth="0.8" />
        <path
          d="M8 14C16 8 34 8 42 14M8 36C16 42 34 42 42 36M14 8C8 16 8 34 14 42M36 8C42 16 42 34 36 42"
          stroke="#c69e42"
          strokeWidth="1.2"
          strokeOpacity="0.6"
        />
        <circle cx="9" cy="9" r="2.2" fill="#c69e42" fillOpacity="0.7" />
        <circle cx="41" cy="9" r="2.2" fill="#c69e42" fillOpacity="0.7" />
        <circle cx="9" cy="41" r="2.2" fill="#c69e42" fillOpacity="0.7" />
        <circle cx="41" cy="41" r="2.2" fill="#c69e42" fillOpacity="0.7" />
      </svg>
      <span
        className="relative z-10 text-[26px] font-bold text-[#241c14] leading-none"
        style={{ fontFamily: 'var(--font-body)' }}
      >
        {letter}
      </span>
    </span>
  );
}

/**
 * Subtle flute line-art vignette (kept from narrative motifs)
 */
export function FluteEngravingVignette({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 34" fill="none" aria-hidden="true" className={className}>
      <path
        d="M16 17.5L164 14.5L164 19.5L16 20.5Z"
        stroke="#2c241b"
        strokeWidth="1"
        fill="#c69e42"
        fillOpacity="0.22"
      />
      <path d="M32 17V20.5M148 14.8V19.8M156 14.6V19.7" stroke="#2c241b" strokeWidth="0.9" />
      {[68, 80, 92, 106, 118, 130].map((cx) => (
        <circle key={cx} cx={cx} cy="17.3" r="1.4" stroke="#2c241b" strokeWidth="0.8" />
      ))}
      <path
        d="M44 25C72 23.5 108 23.5 138 25"
        stroke="#8b6921"
        strokeWidth="0.7"
        strokeOpacity="0.55"
        strokeDasharray="2 2.5"
      />
    </svg>
  );
}

/**
 * Small woodcut book fleuron
 */
export function BookFleuron({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M18 4C15.5 8 12.5 10.5 7 12C12.5 13.5 15.5 16 18 20C20.5 16 23.5 13.5 29 12C23.5 10.5 20.5 8 18 4Z"
        stroke="#8b6921"
        strokeWidth="0.9"
        fill="#c69e42"
        fillOpacity="0.24"
      />
      <circle cx="18" cy="12" r="1.5" fill="#2c241b" fillOpacity="0.65" />
    </svg>
  );
}

/**
 * Reference 4 Left Page Style: Crisp Framed Black-and-White Woodcut Character Plates
 */
export function CharacterWoodcutPortrait({
  characterKey = 'piper',
  className = '',
  frameless = false,
}: {
  characterKey?: CharacterIllustrationKey;
  className?: string;
  frameless?: boolean;
}) {
  return (
    <svg viewBox="0 0 240 175" fill="none" aria-hidden="true" className={className}>
      {!frameless && (
        <>
          <rect x="2" y="2" width="236" height="171" fill="#f3ebd6" stroke="#261f18" strokeWidth="1.6" />
          <rect x="6" y="6" width="228" height="163" stroke="#261f18" strokeOpacity="0.35" strokeWidth="0.7" />
        </>
      )}

      {/* Woodcut sky hatching */}
      {[20, 26, 32, 38, 44, 50].map((y) => (
        <line
          key={y}
          x1="12"
          y1={y}
          x2="228"
          y2={y}
          stroke="#261f18"
          strokeOpacity="0.16"
          strokeWidth="0.7"
          strokeDasharray="8 4"
        />
      ))}

      {characterKey === 'piper' && (
        <g>
          {/* Forest trees & distant Hamelin roofs */}
          <path d="M18 148V82M18 96L30 110M18 112L32 128M218 148V76M218 92L204 108M218 110L202 126" stroke="#261f18" strokeWidth="1.2" />
          <path d="M36 144L48 126L58 138L68 120L78 144" stroke="#261f18" strokeWidth="0.9" fill="#261f18" fillOpacity="0.08" />
          {/* Pied Piper Playing Flute */}
          <path d="M98 62C112 56 134 56 146 62L134 52L128 38L108 42L104 54Z" fill="#261f18" />
          <path d="M130 40C142 30 152 27 160 29" stroke="#261f18" strokeWidth="1.3" />
          <circle cx="120" cy="74" r="13" fill="#261f18" />
          <path d="M88 164C92 120 102 94 120 92C138 94 148 120 152 164Z" fill="#261f18" />
          {/* Flute */}
          <path d="M124 78L178 68" stroke="#261f18" strokeWidth="2.5" />
          <path d="M180 65C188 61 194 64 200 60" stroke="#261f18" strokeOpacity="0.5" strokeWidth="0.9" strokeDasharray="3 2" />
          <path d="M14 148H226" stroke="#261f18" strokeWidth="1.1" />
        </g>
      )}

      {characterKey === 'johannes' && (
        <g>
          {/* Cobbler's lantern & warm window behind */}
          <path d="M160 144V96L186 78L212 96V144" stroke="#261f18" strokeWidth="1.1" fill="#261f18" fillOpacity="0.07" />
          <rect x="178" y="108" width="16" height="18" stroke="#261f18" strokeWidth="1" fill="#c69e42" fillOpacity="0.28" />
          {/* Johannes with felt cap & two goose feathers turning gently */}
          <path d="M96 66C100 50 132 50 136 66Z" fill="#261f18" />
          <path d="M126 54C133 41 138 35 142 34M130 56C138 45 143 42 147 41" stroke="#261f18" strokeWidth="1.2" />
          <circle cx="116" cy="80" r="13.5" stroke="#261f18" strokeWidth="1.2" fill="#261f18" fillOpacity="0.14" />
          <path d="M88 164C92 122 100 98 116 98C132 98 140 122 144 164Z" fill="#261f18" fillOpacity="0.88" />
          <path d="M14 148H226" stroke="#261f18" strokeWidth="1.1" />
        </g>
      )}

      {characterKey === 'theo' && (
        <g>
          {/* Long empty forest trail behind Theo */}
          <path d="M24 148C74 128 110 120 120 108C130 120 166 128 216 148" stroke="#261f18" strokeOpacity="0.45" strokeWidth="1" />
          {[38, 56, 184, 202].map((tx) => (
            <path key={tx} d={`M${tx} 138V86M${tx} 94L${tx - 8} 106M${tx} 94L${tx + 8} 106`} stroke="#261f18" strokeOpacity="0.45" strokeWidth="0.95" />
          ))}
          {/* Theo standing quietly with the offered flute */}
          <circle cx="120" cy="78" r="12.5" fill="#261f18" fillOpacity="0.85" />
          <path d="M106 72C111 58 129 58 134 72" fill="#261f18" />
          <path d="M96 164C98 124 104 96 120 96C136 96 142 124 144 164Z" fill="#261f18" fillOpacity="0.84" />
          {/* Wooden flute held gently horizontally */}
          <path d="M78 122L162 114" stroke="#261f18" strokeWidth="2.4" />
          <path d="M14 148H226" stroke="#261f18" strokeWidth="1.1" />
        </g>
      )}

      {characterKey === 'finn' && (
        <g>
          {/* High City Towers & Battlements Behind Finn */}
          <path
            d="M20 148V92L34 80L48 92V148M188 148V74L204 60L220 74V148"
            stroke="#261f18"
            strokeWidth="1.1"
            fill="#261f18"
            fillOpacity="0.12"
          />
          {/* Upright resolute figure looking toward the horizon */}
          <circle cx="120" cy="72" r="13" fill="#261f18" />
          <path d="M102 64C108 53 132 53 138 64" stroke="#261f18" strokeWidth="2.4" />
          <path d="M90 164L98 102L120 94L142 102L150 164Z" fill="#261f18" />
          <line x1="120" y1="94" x2="120" y2="164" stroke="#f3ebd6" strokeOpacity="0.35" strokeWidth="1" />
          <path d="M14 148H226" stroke="#261f18" strokeWidth="1.1" />
        </g>
      )}
    </svg>
  );
}

/**
 * Reference 4 Left Page Style: Wide Crisp Woodcut Illustrations for All 6 Timeline Steps
 */
export function TimelineWoodcutIllustration({
  kind = 'seed',
  className = '',
}: {
  kind?: TimelineIllustrationKey;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 240 100" fill="none" aria-hidden="true" className={className}>
      <rect x="2" y="2" width="236" height="96" fill="#f3ebd6" stroke="#261f18" strokeWidth="1.5" />
      <rect x="5.5" y="5.5" width="229" height="89" stroke="#261f18" strokeOpacity="0.3" strokeWidth="0.6" />

      {kind === 'seed' && (
        <g>
          <path d="M52 78L64 52C82 48 104 50 120 56C136 50 158 48 176 52L188 78C162 74 140 75 120 80C100 75 78 74 52 78Z" stroke="#261f18" strokeWidth="1.2" fill="#261f18" fillOpacity="0.08" />
          <path d="M120 56V24M120 40C106 34 102 26 107 20C114 23 118 32 120 40ZM120 36C134 30 138 22 133 16C126 19 122 28 120 36Z" stroke="#261f18" strokeWidth="1.1" />
          <line x1="30" y1="84" x2="210" y2="84" stroke="#261f18" strokeOpacity="0.4" strokeWidth="0.9" />
        </g>
      )}

      {kind === 'script' && (
        <g>
          <rect x="52" y="18" width="108" height="64" stroke="#261f18" strokeWidth="1.1" fill="#261f18" fillOpacity="0.06" />
          {[30, 40, 50, 60, 70].map((y) => (
            <line key={y} x1="66" y1={y} x2="146" y2={y} stroke="#261f18" strokeOpacity="0.45" strokeWidth="0.9" />
          ))}
          <path d="M148 70C162 46 178 28 194 16C182 36 166 54 148 70Z" stroke="#261f18" strokeWidth="1.1" fill="#261f18" fillOpacity="0.18" />
        </g>
      )}

      {kind === 'visual' && (
        <g>
          <rect x="34" y="15" width="136" height="68" stroke="#261f18" strokeWidth="1.1" />
          <path d="M34 68L68 42L96 58L128 32L170 68" stroke="#261f18" strokeWidth="1.1" fill="#261f18" fillOpacity="0.12" />
          <circle cx="144" cy="28" r="6" stroke="#261f18" strokeWidth="1" />
          <path d="M184 78L202 20" stroke="#261f18" strokeWidth="2.1" />
          <path d="M198 22L206 14L204 26Z" fill="#261f18" />
        </g>
      )}

      {kind === 'storyboard' && (
        <g>
          {[24, 78, 132, 186].map((x, idx) => (
            <g key={x}>
              <rect x={x} y="22" width="38" height="54" stroke="#261f18" strokeWidth="1.05" fill="#261f18" fillOpacity="0.06" />
              <line x1={x + 6} y1={58 - idx * 5} x2={x + 32} y2={46 + idx * 3} stroke="#261f18" strokeWidth="1" />
              <circle cx={x + 19} cy={38} r="3.5" fill="#261f18" fillOpacity="0.7" />
            </g>
          ))}
        </g>
      )}

      {kind === 'animation' && (
        <g>
          {[58, 98, 138, 178].map((cx, i) => (
            <g key={cx} opacity={0.28 + i * 0.24}>
              <circle cx={cx} cy="32" r="6" stroke="#261f18" strokeWidth="1.1" />
              <path d={`M${cx} 38L${cx - 8} 72M${cx} 38L${cx + 7} 72M${cx - 8} 52L${cx + 10} 46`} stroke="#261f18" strokeWidth="1.1" />
            </g>
          ))}
          <line x1="30" y1="78" x2="210" y2="78" stroke="#261f18" strokeOpacity="0.4" strokeWidth="0.9" />
        </g>
      )}

      {kind === 'post' && (
        <g>
          <path d="M38 40L202 34L202 41L38 45Z" stroke="#261f18" strokeWidth="1.1" fill="#261f18" fillOpacity="0.14" />
          <path d="M44 64C64 52 80 76 100 64C120 52 136 76 156 64C176 52 192 72 204 64" stroke="#261f18" strokeWidth="1.1" />
          <line x1="30" y1="82" x2="210" y2="82" stroke="#261f18" strokeOpacity="0.35" strokeWidth="0.9" />
        </g>
      )}
    </svg>
  );
}

/**
 * Reference 4 Left Page Style: Woodcut Plate Frame Placeholder for Unuploaded Still Cuts
 */
export function StillCutWoodcutPlaceholder({
  sceneNumber,
  className = '',
}: {
  sceneNumber: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 240 120" fill="none" aria-hidden="true" className={className}>
      <rect x="2" y="2" width="236" height="116" fill="#f0e7d1" stroke="#261f18" strokeWidth="1.5" />
      <rect x="6" y="6" width="228" height="108" stroke="#261f18" strokeOpacity="0.28" strokeWidth="0.6" />
      {/* Subtle crosshatch forest horizon */}
      <path d="M18 90C64 74 116 74 162 86C188 92 208 88 222 80" stroke="#261f18" strokeOpacity="0.38" strokeWidth="1" />
      <path d="M18 100H222" stroke="#261f18" strokeOpacity="0.25" strokeWidth="0.8" />
      <text
        x="120"
        y="60"
        textAnchor="middle"
        fill="#5b4a38"
        fontSize="11"
        fontFamily="serif"
      >
        장면 {sceneNumber} · 스틸컷 도판 자리
      </text>
    </svg>
  );
}

/**
 * Crimson/Gold Wax Seal Emblem for Final Page (15면) Animation Link
 */
export function WaxSealEmblem({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <path
        d="M22 3C26 3 28 5 31 5C34 5 37 8 38 11C39 14 41 16 40 20C40 24 41 26 39 29C37 32 36 35 33 37C30 39 27 40 23 40C19 40 16 41 13 38C10 36 7 35 6 31C5 28 3 25 4 21C4 17 5 14 7 11C9 8 12 6 15 5C18 4 19 3 22 3Z"
        fill="#8d2424"
        stroke="#571313"
        strokeWidth="1"
      />
      <circle cx="22" cy="22" r="12.5" stroke="#d4af37" strokeOpacity="0.72" strokeWidth="1" />
      <path d="M18 16L29 22L18 28V16Z" fill="#f3e6c8" />
    </svg>
  );
}

interface ArchivalPlateImageProps {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  emptyCaption?: string;
  variant?: 'portrait' | 'still' | 'timeline';
  fallbackNode?: React.ReactNode;
  frameless?: boolean;
}

export function ArchivalPlateImage({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  emptyCaption = '도판 자리',
  variant = 'still',
  fallbackNode,
  frameless = false,
}: ArchivalPlateImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    if (fallbackNode) {
      return <div className={`overflow-hidden ${className}`}>{fallbackNode}</div>;
    }

    return (
      <div
        className={`flex flex-col items-center justify-center text-center p-4 ${
          frameless
            ? 'bg-transparent border-0 outline-none shadow-none'
            : 'bg-[#efe5ce] border border-[#261f18]'
        } ${className}`}
      >
        <div
          className={`w-full h-full flex flex-col items-center justify-center p-3 ${
            frameless ? '' : 'border border-dashed border-[#5b4b39]/35'
          }`}
        >
          {variant === 'portrait' ? (
            <svg
              viewBox="0 0 64 80"
              fill="none"
              aria-hidden="true"
              className="w-9 h-11 text-[#6b5a47]/45 mb-1.5"
            >
              <circle cx="32" cy="24" r="11" stroke="currentColor" strokeWidth="1" />
              <path
                d="M14 66C14 52 21 44 32 44C43 44 50 52 50 66"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>
          ) : (
            <div className="w-9 h-5 border border-[#6b5a47]/40 mb-1.5" aria-hidden="true" />
          )}
          <span className="text-[11px] tracking-wide text-[#5c4c3a]">
            {emptyCaption}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`overflow-hidden ${
        frameless
          ? 'border-0 outline-none shadow-none bg-transparent'
          : 'border border-[#261f18] bg-[#f0e8d4]'
      } ${className}`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={imgClassName}
      />
    </div>
  );
}
