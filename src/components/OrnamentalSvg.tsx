import React, { useEffect, useState } from 'react';
import { CharacterIllustrationKey, TimelineIllustrationKey } from '../types/codex';

/**
 * Restrained woodcut printer's rule
 */
export function WoodcutRule({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-[#4b3e30]/25" />
      <svg viewBox="0 0 28 12" className="h-3 w-7 shrink-0 text-[#4b3e30]/55" fill="none">
        <path d="M1 6H9M19 6H27" stroke="currentColor" strokeWidth="0.85" />
        <path
          d="M14 2L17.5 6L14 10L10.5 6L14 2Z"
          stroke="currentColor"
          strokeWidth="0.85"
          fill="currentColor"
          fillOpacity="0.12"
        />
      </svg>
      <span className="h-px flex-1 bg-[#4b3e30]/25" />
    </div>
  );
}

/**
 * 19th-century woodcut-style flute vignette (narrative motif preserved)
 */
export function FluteEngravingVignette({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 36" fill="none" aria-hidden="true" className={className}>
      <path
        d="M16 18.5L164 15.5L164 20.5L16 21.5Z"
        stroke="#3c3126"
        strokeWidth="1"
        fill="#3c3126"
        fillOpacity="0.06"
      />
      <path d="M32 18V21.5M148 15.8V20.8M156 15.6V20.7" stroke="#3c3126" strokeWidth="0.9" />
      {[68, 80, 92, 106, 118, 130].map((cx) => (
        <circle key={cx} cx={cx} cy="18.3" r="1.45" stroke="#3c3126" strokeWidth="0.8" />
      ))}
      <path
        d="M44 26C72 24.5 108 24.5 138 26"
        stroke="#3c3126"
        strokeWidth="0.6"
        strokeOpacity="0.45"
        strokeDasharray="2 2.5"
      />
    </svg>
  );
}

/**
 * Quiet leaf & vine corner ornament for title pages
 */
export function VineCornerOrnament({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M6 12C16 12 22 6 32 6C42 6 48 12 58 12"
        stroke="#4b3e30"
        strokeWidth="0.8"
        strokeOpacity="0.45"
      />
      <path
        d="M20 9C17 6 14 6 12 8C14 10 17 10 20 9Z"
        stroke="#4b3e30"
        strokeWidth="0.7"
        strokeOpacity="0.5"
        fill="#4b3e30"
        fillOpacity="0.08"
      />
      <path
        d="M44 9C47 6 50 6 52 8C50 10 47 10 44 9Z"
        stroke="#4b3e30"
        strokeWidth="0.7"
        strokeOpacity="0.5"
        fill="#4b3e30"
        fillOpacity="0.08"
      />
      <circle cx="32" cy="6" r="1.4" fill="#4b3e30" fillOpacity="0.45" />
    </svg>
  );
}

/**
 * Subtle departing footprints narrative vignette
 */
export function FootprintsVignette({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 28" fill="none" aria-hidden="true" className={className}>
      <path
        d="M8 18C34 15 62 15 92 12C108 10 122 10 132 12"
        stroke="#4b3e30"
        strokeWidth="0.7"
        strokeOpacity="0.35"
        strokeDasharray="2.5 3"
      />
      {[
        { x: 24, y: 12, r: -8 },
        { x: 42, y: 18, r: -4 },
        { x: 60, y: 11, r: -10 },
        { x: 78, y: 17, r: -6 },
        { x: 96, y: 10, r: -9 },
        { x: 114, y: 14, r: -7 },
      ].map((fp, i) => (
        <ellipse
          key={i}
          cx={fp.x}
          cy={fp.y}
          rx="2.3"
          ry="1.3"
          transform={`rotate(${fp.r} ${fp.x} ${fp.y})`}
          fill="#4b3e30"
          fillOpacity={0.5 - i * 0.05}
        />
      ))}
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
        stroke="#4b3e30"
        strokeWidth="0.9"
        strokeOpacity="0.55"
        fill="#4b3e30"
        fillOpacity="0.08"
      />
      <circle cx="18" cy="12" r="1.5" fill="#4b3e30" fillOpacity="0.55" />
    </svg>
  );
}

/**
 * Classical 19th-century etching/woodcut illustration for the worn leather cover:
 * Pied Piper silhouette, dark forest trail, Hamelin gable roofs in shadow, and three trailing children.
 */
export function CoverWoodcutEngraving({
  inkColor = '#c7a96e',
  className = '',
}: {
  inkColor?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 240 165" fill="none" aria-hidden="true" className={className}>
      {/* Fine oval etching plate hairline */}
      <rect
        x="8"
        y="8"
        width="224"
        height="149"
        rx="2"
        stroke={inkColor}
        strokeOpacity="0.34"
        strokeWidth="0.9"
      />
      <rect
        x="12"
        y="12"
        width="216"
        height="141"
        stroke={inkColor}
        strokeOpacity="0.18"
        strokeWidth="0.6"
      />

      {/* Crescent Moon & Starry Etching Hatch Sky */}
      <path
        d="M182 31C177 31 173 35 173 40C173 45 177 49 182 49C179 47.5 177.5 44 177.5 40C177.5 36 179 32.5 182 31Z"
        fill={inkColor}
        fillOpacity="0.55"
      />
      <path
        d="M24 34H88M32 41H76M140 30H208M152 38H212"
        stroke={inkColor}
        strokeOpacity="0.16"
        strokeWidth="0.7"
        strokeDasharray="3 4"
      />

      {/* Distant Hamelin Spire & Steep Gables (Left Background) */}
      <path
        d="M16 112L28 96L36 105L44 88L53 102L62 92L70 112"
        stroke={inkColor}
        strokeOpacity="0.45"
        strokeWidth="0.9"
        fill={inkColor}
        fillOpacity="0.06"
      />
      <path d="M44 88V72L47 88" stroke={inkColor} strokeOpacity="0.5" strokeWidth="0.9" />

      {/* Tall Pine Trees Framing the Dark Forest Road (Right & Mid) */}
      {[150, 174, 198, 214].map((tx, idx) => (
        <g key={tx} opacity={0.46 + idx * 0.08}>
          <path
            d={`M${tx} 118V48M${tx} 56L${tx - 11} 72M${tx} 56L${tx + 11} 72M${tx} 70L${tx - 15} 90M${tx} 70L${tx + 15} 90M${tx} 86L${tx - 18} 108M${tx} 86L${tx + 18} 108`}
            stroke={inkColor}
            strokeWidth="0.85"
          />
        </g>
      ))}
      <path
        d="M18 118L222 118M22 126L218 126"
        stroke={inkColor}
        strokeOpacity="0.24"
        strokeWidth="0.7"
      />

      {/* Winding Forest Path Leading Beyond Hamelin */}
      <path
        d="M28 148C66 135 96 124 128 118C144 115 162 114 176 118"
        stroke={inkColor}
        strokeOpacity="0.42"
        strokeWidth="1"
      />
      <path
        d="M66 148C94 137 118 126 140 118"
        stroke={inkColor}
        strokeOpacity="0.28"
        strokeWidth="0.8"
        strokeDasharray="3 3"
      />

      {/* Pied Piper Silhouette (Center-Right, Playing Flute) */}
      <g>
        {/* Hat with feather */}
        <path
          d="M132 58L142 54L146 61L130 62Z"
          fill={inkColor}
          fillOpacity="0.82"
        />
        <path d="M142 55C148 49 152 47 155 48" stroke={inkColor} strokeWidth="0.9" />
        {/* Head */}
        <circle cx="137" cy="65" r="4.2" fill={inkColor} fillOpacity="0.85" />
        {/* Cape & Stride */}
        <path
          d="M134 69L122 103L133 101L136 118M138 70L144 102L142 118"
          stroke={inkColor}
          strokeWidth="1.2"
          fill={inkColor}
          fillOpacity="0.25"
        />
        <path
          d="M134 70C125 82 118 92 114 100L131 99Z"
          fill={inkColor}
          fillOpacity="0.72"
        />
        {/* Flute & Floating Melody Wind Lines */}
        <path d="M139 66L159 61" stroke={inkColor} strokeWidth="1.3" />
        <path
          d="M161 58C168 54 174 58 182 54M163 63C170 61 177 64 185 60"
          stroke={inkColor}
          strokeOpacity="0.48"
          strokeWidth="0.8"
          strokeDasharray="2 2.5"
        />
      </g>

      {/* Three Trailing Children Silhouettes on the Path */}
      {/* Child 1 (Johannes - glancing back/aside) */}
      <g>
        <circle cx="70" cy="109" r="3.1" fill={inkColor} fillOpacity="0.72" />
        <path
          d="M70 112L66 130L73 130L71 112ZM68 130L66 141M72 130L74 140"
          stroke={inkColor}
          strokeWidth="1"
          fill={inkColor}
          fillOpacity="0.6"
        />
      </g>
      {/* Child 2 (Finn - striding upright) */}
      <g>
        <circle cx="92" cy="103" r="3" fill={inkColor} fillOpacity="0.78" />
        <path
          d="M92 106L89 122L95 122L93 106ZM90 122L89 133M94 122L96 133"
          stroke={inkColor}
          strokeWidth="0.95"
          fill={inkColor}
          fillOpacity="0.64"
        />
      </g>
      {/* Child 3 (Theo - closest behind the piper) */}
      <g>
        <circle cx="112" cy="99" r="2.7" fill={inkColor} fillOpacity="0.82" />
        <path
          d="M112 102L109 116L115 116L113 102ZM110 116L109 125M114 116L115 125"
          stroke={inkColor}
          strokeWidth="0.9"
          fill={inkColor}
          fillOpacity="0.68"
        />
      </g>

      {/* Foreground Woodcut Grass Hatching */}
      <path
        d="M20 144C40 141 62 145 84 143M152 136C174 134 196 138 218 135"
        stroke={inkColor}
        strokeOpacity="0.32"
        strokeWidth="0.75"
      />
    </svg>
  );
}

/**
 * Chapter I Etching Plate: Medieval Gate of Hamelin at Dusk
 */
export function HamelinGatePlateSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 190" fill="none" aria-hidden="true" className={className}>
      <rect x="6" y="6" width="248" height="178" stroke="#3c3126" strokeOpacity="0.45" strokeWidth="0.9" />
      <rect x="10" y="10" width="240" height="170" stroke="#3c3126" strokeOpacity="0.2" strokeWidth="0.6" />

      {/* Dusk sky cross-hatching */}
      {[28, 35, 42, 49, 56].map((y) => (
        <line
          key={y}
          x1="22"
          y1={y}
          x2="238"
          y2={y}
          stroke="#4b3e30"
          strokeOpacity="0.16"
          strokeWidth="0.6"
          strokeDasharray="6 4"
        />
      ))}

      {/* Stone Town Wall & Steep Roofs */}
      <path
        d="M18 142V86L42 64L64 84V142M192 142V82L216 60L242 84V142"
        stroke="#2f251c"
        strokeWidth="1.05"
        fill="#3c3126"
        fillOpacity="0.06"
      />
      {/* Central Gate Arch */}
      <path
        d="M72 142V76H184V142"
        stroke="#2f251c"
        strokeWidth="1.1"
        fill="#3c3126"
        fillOpacity="0.08"
      />
      <path d="M104 142V104C104 90 115 80 128 80C141 80 152 90 152 104V142" fill="#e5d9bf" stroke="#2f251c" strokeWidth="1" />
      {/* Gate Spire */}
      <path d="M108 76L128 42L148 76" stroke="#2f251c" strokeWidth="1.05" fill="#3c3126" fillOpacity="0.1" />
      <line x1="128" y1="30" x2="128" y2="42" stroke="#2f251c" strokeWidth="0.9" />

      {/* Cobblestone Path Out of the Arch */}
      <path d="M108 142C98 156 84 166 64 176M148 142C158 156 174 166 198 176" stroke="#3c3126" strokeWidth="0.9" />
      <path
        d="M116 146C124 145 132 145 140 146M108 156C120 155 136 155 148 156M96 167C116 166 140 166 164 167"
        stroke="#3c3126"
        strokeOpacity="0.35"
        strokeWidth="0.7"
      />

      {/* Tiny Distant Procession Silhouettes Leaving Gate */}
      {[128, 121, 114].map((cx, i) => (
        <g key={cx}>
          <circle cx={cx} cy={131 + i * 2} r={1.8 - i * 0.2} fill="#2f251c" fillOpacity="0.75" />
          <line x1={cx} y1={133 + i * 2} x2={cx} y2={141} stroke="#2f251c" strokeWidth="1.1" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Chapter II Wide Woodcut Plate: Forking Paths Beyond the Woods
 */
export function ForestForkPlateSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 132" fill="none" aria-hidden="true" className={className}>
      <rect x="4" y="4" width="312" height="124" stroke="#3c3126" strokeOpacity="0.4" strokeWidth="0.85" />

      {/* Left: Warm Cobbler's Cottage Chimney & Lantern */}
      <path d="M24 98V74L44 58L64 74V98Z" stroke="#2f251c" strokeWidth="0.9" fill="#3c3126" fillOpacity="0.07" />
      <rect x="40" y="81" width="8" height="17" stroke="#2f251c" strokeWidth="0.8" />
      <path d="M52 58V48H57V64" stroke="#2f251c" strokeWidth="0.85" />
      <path d="M55 46C56 41 60 39 59 34" stroke="#4b3e30" strokeOpacity="0.45" strokeWidth="0.7" />

      {/* Center: Three Diverging Paths */}
      <path d="M160 122C158 102 150 92 126 84C98 75 74 88 54 98" stroke="#3c3126" strokeWidth="0.9" />
      <path d="M160 122C160 98 160 76 160 54" stroke="#3c3126" strokeWidth="0.85" strokeDasharray="3 2.5" />
      <path d="M160 122C166 102 184 92 214 86C236 82 258 84 274 92" stroke="#3c3126" strokeWidth="0.9" />

      {/* Center Forest Silhouettes */}
      {[124, 140, 178, 196].map((x) => (
        <path
          key={x}
          d={`M${x} 76V40M${x} 46L${x - 8} 58M${x} 46L${x + 8} 58M${x} 58L${x - 10} 70M${x} 58L${x + 10} 70`}
          stroke="#3c3126"
          strokeOpacity="0.55"
          strokeWidth="0.85"
        />
      ))}

      {/* Right: High City Towers on a Hill */}
      <path
        d="M236 92V62L244 52L252 62V92M256 92V44L266 32L276 44V92M278 92V66L288 56L298 66V92"
        stroke="#2f251c"
        strokeWidth="0.9"
        fill="#3c3126"
        fillOpacity="0.08"
      />
      <path d="M18 108C96 102 224 102 302 108" stroke="#3c3126" strokeOpacity="0.3" strokeWidth="0.7" />
    </svg>
  );
}

/**
 * Chapter III Vignette: Crossroads & Wooden Flute
 */
export function CrossroadsFluteVignette({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 54" fill="none" aria-hidden="true" className={className}>
      <path d="M90 48V28M90 28C72 22 46 20 20 22M90 28C108 22 134 20 160 22" stroke="#4b3e30" strokeOpacity="0.4" strokeWidth="0.85" />
      <path d="M36 14L144 12L144 16L36 17Z" stroke="#2f251c" strokeWidth="0.9" fill="#3c3126" fillOpacity="0.08" />
      {[72, 82, 92, 102, 112].map((cx) => (
        <circle key={cx} cx={cx} cy="14.3" r="1.2" stroke="#2f251c" strokeWidth="0.75" />
      ))}
    </svg>
  );
}

/**
 * Chapter IV Character Woodcut Portrait Fallbacks (distinct silhouette/etching plates)
 */
export function CharacterWoodcutPortrait({
  characterKey = 'piper',
  className = '',
}: {
  characterKey?: CharacterIllustrationKey;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 180 230" fill="none" aria-hidden="true" className={className}>
      <rect x="6" y="6" width="168" height="218" stroke="#3c3126" strokeOpacity="0.4" strokeWidth="0.85" />
      <rect x="11" y="11" width="158" height="208" stroke="#3c3126" strokeOpacity="0.18" strokeWidth="0.6" />

      {/* Background Hatching */}
      {[34, 42, 50, 58, 66, 74].map((y) => (
        <line
          key={y}
          x1="22"
          y1={y}
          x2="158"
          y2={y}
          stroke="#4b3e30"
          strokeOpacity="0.14"
          strokeWidth="0.6"
          strokeDasharray="4 4"
        />
      ))}

      {characterKey === 'piper' && (
        <g>
          {/* Feathered brimmed hat */}
          <path d="M48 76C68 70 112 70 132 76L114 66L108 48L74 52L68 68Z" fill="#2d241b" fillOpacity="0.86" />
          <path d="M108 50C124 38 136 34 146 36" stroke="#2d241b" strokeWidth="1.4" />
          {/* Profile shadow & cloak */}
          <circle cx="90" cy="92" r="16" fill="#2d241b" fillOpacity="0.82" />
          <path d="M52 204C54 148 66 116 90 114C114 116 126 148 128 204Z" fill="#2d241b" fillOpacity="0.78" />
          {/* Flute */}
          <path d="M92 98L148 86L149 90L92 102Z" fill="#c7a96e" stroke="#2d241b" strokeWidth="0.9" />
          <path d="M148 83C156 79 162 82 166 78" stroke="#4b3e30" strokeOpacity="0.45" strokeWidth="0.8" />
        </g>
      )}

      {characterKey === 'johannes' && (
        <g>
          {/* Felt cap with two tiny goose feathers */}
          <path d="M64 82C68 64 112 64 116 82Z" fill="#3b3024" fillOpacity="0.8" />
          <path d="M104 68C112 52 118 46 122 44M108 70C118 58 124 54 128 53" stroke="#3b3024" strokeWidth="1.2" />
          {/* Gentle boy turning slightly aside */}
          <circle cx="90" cy="98" r="17" stroke="#2d241b" strokeWidth="1.1" fill="#3b3024" fillOpacity="0.16" />
          <path d="M58 204C60 156 68 124 90 124C112 124 120 156 122 204Z" fill="#3b3024" fillOpacity="0.72" />
          {/* Cobbler's lantern beside him */}
          <rect x="128" y="158" width="14" height="20" stroke="#2d241b" strokeWidth="1" fill="#c7a96e" fillOpacity="0.25" />
          <path d="M126 158L135 148L144 158" stroke="#2d241b" strokeWidth="1" />
        </g>
      )}

      {characterKey === 'finn' && (
        <g>
          {/* Distant towering skyline behind */}
          <path d="M24 178V122L36 112L46 122V178M136 178V110L148 98L158 110V178" stroke="#4b3e30" strokeOpacity="0.35" strokeWidth="0.9" />
          {/* Upright resolute figure */}
          <circle cx="90" cy="88" r="16" fill="#2d241b" fillOpacity="0.82" />
          <path d="M68 78C76 66 104 66 110 80" stroke="#2d241b" strokeWidth="2.5" />
          <path d="M54 204L64 120L90 112L116 120L126 204Z" fill="#2d241b" fillOpacity="0.78" />
          <path d="M90 114V204" stroke="#e5d9bf" strokeOpacity="0.35" strokeWidth="0.9" />
        </g>
      )}

      {characterKey === 'theo' && (
        <g>
          {/* Quiet young boy standing on long road */}
          <path d="M40 204C68 178 112 178 140 204" stroke="#4b3e30" strokeOpacity="0.32" strokeWidth="0.9" />
          <circle cx="90" cy="96" r="15.5" fill="#2d241b" fillOpacity="0.76" />
          <path d="M74 88C80 72 102 72 106 88" fill="#2d241b" fillOpacity="0.8" />
          <path d="M64 204C66 156 72 122 90 122C108 122 114 156 116 204Z" fill="#2d241b" fillOpacity="0.72" />
          {/* Offered flute resting diagonally across foreground */}
          <path d="M46 158L136 144" stroke="#c7a96e" strokeWidth="2.2" />
          <path d="M46 158L136 144" stroke="#2d241b" strokeWidth="0.9" />
        </g>
      )}
    </svg>
  );
}

/**
 * Chapter V Spread 0 Left Page Plate: Old Atelier / Writing Desk
 */
export function WorkshopAtelierPlateSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 155" fill="none" aria-hidden="true" className={className}>
      <rect x="6" y="6" width="248" height="143" stroke="#3c3126" strokeOpacity="0.38" strokeWidth="0.85" />
      {/* Desk tabletop */}
      <path d="M22 118H238M32 118L26 140M228 118L234 140" stroke="#2f251c" strokeWidth="1.05" />
      {/* Open manuscript sketchbook */}
      <path
        d="M64 114L72 86C88 83 106 84 120 90C134 84 152 83 168 86L176 114C154 110 136 111 120 116C104 111 86 110 64 114Z"
        stroke="#2f251c"
        strokeWidth="1"
        fill="#efe5cf"
      />
      <line x1="120" y1="90" x2="120" y2="116" stroke="#2f251c" strokeWidth="0.8" />
      {/* Tiny drawn flute sketch inside open book */}
      <line x1="130" y1="98" x2="160" y2="94" stroke="#4b3e30" strokeWidth="0.8" />
      <path d="M78 96H110M78 102H106" stroke="#4b3e30" strokeOpacity="0.45" strokeWidth="0.7" />
      {/* Inkwell & Quill Feather */}
      <rect x="192" y="102" width="14" height="15" stroke="#2f251c" strokeWidth="0.95" fill="#3c3126" fillOpacity="0.2" />
      <path d="M199 102C206 80 218 62 228 52C220 68 210 86 199 102Z" stroke="#2f251c" strokeWidth="0.9" fill="#3c3126" fillOpacity="0.1" />
      {/* Candle on Left */}
      <rect x="38" y="88" width="9" height="29" stroke="#2f251c" strokeWidth="0.9" fill="#efe5cf" />
      <path d="M42.5 88V82M42.5 72C40 76 40 80 42.5 81C45 80 45 76 42.5 72Z" stroke="#2f251c" strokeWidth="0.85" fill="#c7a96e" fillOpacity="0.55" />
    </svg>
  );
}

/**
 * Chapter V Individual Etching Thumbnails for Each of the 6 Production Records
 */
export function TimelineWoodcutIllustration({
  kind = 'seed',
  className = '',
}: {
  kind?: TimelineIllustrationKey;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 120 84" fill="none" aria-hidden="true" className={className}>
      <rect x="3" y="3" width="114" height="78" stroke="#3c3126" strokeOpacity="0.36" strokeWidth="0.8" />

      {kind === 'seed' && (
        <g>
          {/* Open storybook & sprouting motif */}
          <path d="M22 64L30 44C42 42 52 44 60 48C68 44 78 42 90 44L98 64C82 61 70 62 60 66C50 62 38 61 22 64Z" stroke="#2f251c" strokeWidth="0.9" fill="#3c3126" fillOpacity="0.06" />
          <path d="M60 48V24M60 36C52 32 48 26 51 22C55 24 58 30 60 36ZM60 32C68 28 72 22 69 18C65 20 62 26 60 32Z" stroke="#2f251c" strokeWidth="0.9" />
        </g>
      )}

      {kind === 'script' && (
        <g>
          {/* Rolled parchment manuscript & quill */}
          <rect x="26" y="18" width="54" height="48" stroke="#2f251c" strokeWidth="0.9" fill="#3c3126" fillOpacity="0.05" />
          {[28, 36, 44, 52].map((y) => (
            <line key={y} x1="34" y1={y} x2="72" y2={y} stroke="#4b3e30" strokeOpacity="0.45" strokeWidth="0.8" />
          ))}
          <path d="M74 56C82 38 92 24 102 16C94 30 84 44 74 56Z" stroke="#2f251c" strokeWidth="0.9" fill="#3c3126" fillOpacity="0.16" />
        </g>
      )}

      {kind === 'visual' && (
        <g>
          {/* Framed landscape mood sketch & ink brush */}
          <rect x="20" y="16" width="66" height="46" stroke="#2f251c" strokeWidth="0.9" />
          <path d="M20 52L38 36L52 46L66 30L86 52" stroke="#2f251c" strokeWidth="0.85" fill="#3c3126" fillOpacity="0.08" />
          <circle cx="72" cy="26" r="4" stroke="#2f251c" strokeWidth="0.8" />
          <path d="M92 64L102 22" stroke="#2f251c" strokeWidth="1.4" />
        </g>
      )}

      {kind === 'storyboard' && (
        <g>
          {/* 4-panel storyboard grid */}
          {[
            { x: 18, y: 15 },
            { x: 64, y: 15 },
            { x: 18, y: 45 },
            { x: 64, y: 45 },
          ].map((p, idx) => (
            <g key={idx}>
              <rect x={p.x} y={p.y} width="38" height="24" stroke="#2f251c" strokeWidth="0.85" fill="#3c3126" fillOpacity="0.04" />
              <line x1={p.x + 5} y1={p.y + 18 - idx * 2} x2={p.x + 33} y2={p.y + 12 + idx} stroke="#4b3e30" strokeOpacity="0.55" strokeWidth="0.8" />
            </g>
          ))}
        </g>
      )}

      {kind === 'animation' && (
        <g>
          {/* Overlapping motion frames / onion skin figure */}
          {[36, 54, 72].map((cx, i) => (
            <g key={cx} opacity={0.3 + i * 0.3}>
              <circle cx={cx} cy={28} r="4.5" stroke="#2f251c" strokeWidth="0.9" />
              <path d={`M${cx} 33L${cx - 6} 58M${cx} 33L${cx + 5} 58M${cx - 6} 44L${cx + 7} 40`} stroke="#2f251c" strokeWidth="0.9" />
            </g>
          ))}
          <path d="M22 64H98" stroke="#4b3e30" strokeOpacity="0.35" strokeWidth="0.8" />
        </g>
      )}

      {kind === 'post' && (
        <g>
          {/* Flute acoustic waves & stitched reel/book binding */}
          <path d="M22 36L98 32L98 37L22 40Z" stroke="#2f251c" strokeWidth="0.9" fill="#3c3126" fillOpacity="0.1" />
          <path d="M32 52C44 44 52 60 64 52C76 44 84 60 96 52" stroke="#2f251c" strokeWidth="0.9" />
          <path d="M28 64H92" stroke="#4b3e30" strokeOpacity="0.35" strokeWidth="0.8" />
        </g>
      )}
    </svg>
  );
}

/**
 * Crimson/Ochre Wax Seal Emblem for the Final-Page Main Animation Shortcut
 */
export function WaxSealEmblem({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <path
        d="M22 3C26 3 28 5 31 5C34 5 37 8 38 11C39 14 41 16 40 20C40 24 41 26 39 29C37 32 36 35 33 37C30 39 27 40 23 40C19 40 16 41 13 38C10 36 7 35 6 31C5 28 3 25 4 21C4 17 5 14 7 11C9 8 12 6 15 5C18 4 19 3 22 3Z"
        fill="#6e2920"
        stroke="#491711"
        strokeWidth="1"
      />
      <circle cx="22" cy="22" r="12.5" stroke="#c89e64" strokeOpacity="0.65" strokeWidth="0.9" />
      <path d="M18 16L29 22L18 28V16Z" fill="#e9d8b6" />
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
}

/**
 * Displays user-registered image if present; otherwise renders provided
 * vintage etching SVG fallback, or a clean quiet archival plate frame.
 */
export function ArchivalPlateImage({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  emptyCaption = '도판 자리',
  variant = 'still',
  fallbackNode,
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
        className={`flex flex-col items-center justify-center text-center p-5 bg-[#e2d4b8]/60 border border-[#5b4b39]/25 ${className}`}
      >
        <div className="w-full h-full border border-dashed border-[#5b4b39]/25 flex flex-col items-center justify-center p-4">
          {variant === 'portrait' ? (
            <svg
              viewBox="0 0 64 80"
              fill="none"
              aria-hidden="true"
              className="w-10 h-12 text-[#6b5a47]/40 mb-2"
            >
              <circle cx="32" cy="24" r="11" stroke="currentColor" strokeWidth="1" />
              <path
                d="M14 66C14 52 21 44 32 44C43 44 50 52 50 66"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>
          ) : (
            <div className="w-10 h-6 border border-[#6b5a47]/35 mb-2" aria-hidden="true" />
          )}
          <span className="text-[11px] tracking-wide text-[#6b5a47]/80">
            {emptyCaption}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${className}`}>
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
