import React, { useEffect, useState } from 'react';
import {
  CharacterIllustrationKey,
  TimelineIllustrationKey,
} from '../types/codex';

/**
 * Restrained 19th-century printer's diamond & hairline rule
 */
export function WoodcutRule({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-[#4b3e30]/22" />
      <svg viewBox="0 0 36 12" className="h-3 w-9 shrink-0 text-[#4b3e30]/55" fill="none">
        <path d="M1 6H11M25 6H35" stroke="currentColor" strokeWidth="0.8" />
        <path
          d="M18 2L22 6L18 10L14 6L18 2Z"
          stroke="currentColor"
          strokeWidth="0.85"
          fill="currentColor"
          fillOpacity="0.14"
        />
        <circle cx="18" cy="6" r="1" fill="currentColor" />
      </svg>
      <span className="h-px flex-1 bg-[#4b3e30]/22" />
    </div>
  );
}

/**
 * Delicate botanical fleuron used sparingly at section endings and title page
 */
export function BookFleuron({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M24 3C21.5 7.5 18.5 10.5 13 12C18.5 13.5 21.5 16.5 24 21C26.5 16.5 29.5 13.5 35 12C29.5 10.5 26.5 7.5 24 3Z"
        stroke="#4b3e30"
        strokeWidth="0.85"
        strokeOpacity="0.58"
        fill="#4b3e30"
        fillOpacity="0.08"
      />
      <path
        d="M6 12C9 10 11 10 13 12C11 14 9 14 6 12ZM42 12C39 10 37 10 35 12C37 14 39 14 42 12Z"
        stroke="#4b3e30"
        strokeWidth="0.75"
        strokeOpacity="0.45"
      />
      <circle cx="24" cy="12" r="1.4" fill="#4b3e30" fillOpacity="0.58" />
    </svg>
  );
}

/**
 * Subtle engraved vine corner flourish
 */
export function VineCornerOrnament({
  className = '',
  flipX = false,
  flipY = false,
}: {
  className?: string;
  flipX?: boolean;
  flipY?: boolean;
}) {
  const transform = `${flipX ? 'scale(-1, 1)' : ''} ${flipY ? 'scale(1, -1)' : ''}`.trim();
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
      style={transform ? { transform } : undefined}
    >
      <path
        d="M3 37V10C3 6.134 6.134 3 10 3H37"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeOpacity="0.4"
      />
      <path
        d="M7 26C7 16 11 10 21 8C16 12 13 17 11 24"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeOpacity="0.35"
      />
      <circle cx="7" cy="7" r="1.3" fill="currentColor" fillOpacity="0.35" />
    </svg>
  );
}

/**
 * 1. Cover Etching: Pied Piper silhouette, dark forest trail, distant Hamelin spire, & three children
 */
export function CoverWoodcutEngraving({
  strokeColor = '#c4a66a',
  className = '',
}: {
  strokeColor?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 220 260"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Arched blind-tooled plate border */}
      <path
        d="M22 246V98C22 49 61 14 110 14C159 14 198 49 198 98V246H22Z"
        stroke={strokeColor}
        strokeWidth="1"
        strokeOpacity="0.55"
      />
      <path
        d="M28 240V99C28 53 64 20 110 20C156 20 192 53 192 99V240H28Z"
        stroke={strokeColor}
        strokeWidth="0.6"
        strokeOpacity="0.32"
      />

      {/* Fine cross-hatched evening sky lines */}
      {[42, 49, 56, 63, 70, 77, 84].map((y, idx) => (
        <path
          key={y}
          d={`M${44 - idx * 2} ${y}H${176 + idx * 2}`}
          stroke={strokeColor}
          strokeWidth="0.45"
          strokeOpacity="0.22"
          strokeDasharray={idx % 2 === 0 ? '4 2' : '7 3'}
        />
      ))}

      {/* Crescent Moon */}
      <path
        d="M156 46C149 47 145 53 146 60C147 66 153 70 159 69C153 67 151 62 151 57C151 52 153 48 156 46Z"
        stroke={strokeColor}
        strokeWidth="0.9"
        strokeOpacity="0.72"
        fill={strokeColor}
        fillOpacity="0.16"
      />

      {/* Distant Hamelin town silhouette & spire on left ridge */}
      <path
        d="M32 142L44 134L54 139L60 118L66 138L78 134L88 144"
        stroke={strokeColor}
        strokeWidth="0.85"
        strokeOpacity="0.5"
      />
      <path
        d="M28 152C60 144 95 144 128 150C156 155 178 146 192 142"
        stroke={strokeColor}
        strokeWidth="0.8"
        strokeOpacity="0.48"
      />

      {/* Left & Right tall forest pines / gnarled oaks framing the dark forest trail */}
      <path
        d="M42 238V118M42 142L30 130M42 158L55 145M42 174L31 164M42 192L54 182"
        stroke={strokeColor}
        strokeWidth="1.15"
        strokeOpacity="0.65"
      />
      <path
        d="M58 238V136M58 156L48 146M58 172L68 162"
        stroke={strokeColor}
        strokeWidth="0.85"
        strokeOpacity="0.48"
      />
      <path
        d="M174 238V106M174 132L187 120M174 148L161 136M174 166L186 154M174 186L162 175"
        stroke={strokeColor}
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />
      <path
        d="M158 238V132M158 152L168 142M158 168L148 159"
        stroke={strokeColor}
        strokeWidth="0.85"
        strokeOpacity="0.45"
      />

      {/* Winding Forest Path in center perspective */}
      <path
        d="M96 240C92 214 106 196 116 178C124 164 114 152 104 146"
        stroke={strokeColor}
        strokeWidth="0.9"
        strokeOpacity="0.58"
      />
      <path
        d="M138 240C134 214 126 196 128 178C130 164 122 152 114 146"
        stroke={strokeColor}
        strokeWidth="0.9"
        strokeOpacity="0.58"
      />

      {/* Etched ground grass hatching */}
      {[196, 206, 216, 226, 234].map((y, idx) => (
        <path
          key={y}
          d={`M${48 + idx * 4} ${y}H${86}M${142} ${y}H${174 - idx * 4}`}
          stroke={strokeColor}
          strokeWidth="0.5"
          strokeOpacity="0.3"
        />
      ))}

      {/* Three Children Walking in Line Along the Forest Trail */}
      {/* Child 3 (furthest back, left) */}
      <g opacity="0.82" fill={strokeColor} fillOpacity="0.72" stroke={strokeColor} strokeWidth="0.7">
        <circle cx="88" cy="186" r="3" />
        <path d="M84 190L92 190L93 206L83 206Z" />
        <path d="M86 206V214M90 206V214" fill="none" />
      </g>

      {/* Child 2 (middle) */}
      <g opacity="0.88" fill={strokeColor} fillOpacity="0.76" stroke={strokeColor} strokeWidth="0.7">
        <circle cx="101" cy="176" r="3.2" />
        <path d="M97 180L105 180L106 197L96 197Z" />
        <path d="M99 197V206M103 197V206" fill="none" />
      </g>

      {/* Child 1 (Johannes, with feathered cap) */}
      <g opacity="0.94" fill={strokeColor} fillOpacity="0.82" stroke={strokeColor} strokeWidth="0.75">
        <circle cx="114" cy="166" r="3.4" />
        <path d="M111 162L117 161L119 156" fill="none" strokeWidth="0.8" />
        <path d="M110 170L118 170L119 188L109 188Z" />
        <path d="M112 188V197M116 188V197" fill="none" />
      </g>

      {/* The Pied Piper leading ahead on the bend of the forest path */}
      <g fill={strokeColor} fillOpacity="0.9" stroke={strokeColor} strokeWidth="0.85">
        {/* Hat & Feather */}
        <path d="M128 134L144 132L140 126L131 128Z" />
        <path d="M139 126C143 121 148 119 152 120" fill="none" strokeWidth="0.8" />
        {/* Head */}
        <circle cx="136" cy="138" r="4" />
        {/* Flute held forward */}
        <path d="M133 140L114 145" fill="none" strokeWidth="1.25" />
        {/* Cloaked coat */}
        <path d="M130 143L143 143L147 174L126 172Z" />
        {/* Striding legs */}
        <path d="M132 173L128 187M140 173L144 186" fill="none" strokeWidth="1.1" />
      </g>

      {/* Faint melodic trail wisps drifting back from the flute */}
      <path
        d="M112 142C102 138 92 142 84 136M108 148C98 151 90 147 82 152"
        stroke={strokeColor}
        strokeWidth="0.55"
        strokeOpacity="0.45"
        strokeDasharray="2 2"
      />
    </svg>
  );
}

/**
 * 2. Chapter I Plate: Hamelin Gate & Riverbank Road at Night (Woodcut Etching)
 */
export function HamelinGatePlateSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 340" fill="none" aria-hidden="true" className={className}>
      <rect x="8" y="8" width="264" height="324" stroke="#3c3023" strokeWidth="0.9" strokeOpacity="0.55" />
      <rect x="13" y="13" width="254" height="314" stroke="#3c3023" strokeWidth="0.45" strokeOpacity="0.35" />

      {/* Hatched night sky */}
      {Array.from({ length: 18 }, (_, i) => {
        const y = 26 + i * 7;
        return (
          <path
            key={y}
            d={`M22 ${y}H258`}
            stroke="#3c3023"
            strokeWidth="0.4"
            strokeOpacity={0.14 + (i % 3) * 0.04}
            strokeDasharray={i % 2 === 0 ? '8 3' : '12 4'}
          />
        );
      })}

      {/* Moon */}
      <circle cx="218" cy="54" r="14" fill="#e9dec6" stroke="#3c3023" strokeWidth="0.85" />
      <path d="M222 42C214 45 212 58 222 66" stroke="#3c3023" strokeWidth="0.6" strokeOpacity="0.4" />

      {/* Distant Hills & Riverbank */}
      <path d="M16 172C66 154 102 162 150 156C198 150 232 162 264 154" stroke="#2d241a" strokeWidth="1" />

      {/* Hamelin Medieval Gatehouse & Timber Roofs on Left */}
      <path
        d="M28 198V118L44 96L60 118V198M60 198V132H112V198M74 132V104L90 84L106 104V132"
        stroke="#2a2118"
        strokeWidth="1.15"
        fill="#3a2f22"
        fillOpacity="0.08"
      />
      {/* Arched Town Gate */}
      <path
        d="M74 198V164C74 154 81 148 90 148C99 148 106 154 106 164V198"
        stroke="#241c14"
        strokeWidth="1.2"
        fill="#241c14"
        fillOpacity="0.72"
      />
      {/* Brick & timber cross-lines */}
      <path d="M36 130H52M36 144H52M78 112H102M84 122H98" stroke="#2a2118" strokeWidth="0.7" strokeOpacity="0.55" />

      {/* River & Stone Wall on Right */}
      <path d="M16 200H264" stroke="#2d241a" strokeWidth="0.95" />
      {[218, 228, 240, 254, 268, 284].map((y, idx) => (
        <path
          key={y}
          d={`M${164 + idx * 6} ${y}Q210 ${y - 4} 258 ${y + 2}`}
          stroke="#3c3023"
          strokeWidth="0.55"
          strokeOpacity="0.38"
        />
      ))}

      {/* Winding Cobblestone Road leading away from Gate */}
      <path d="M74 198C62 232 48 268 38 318" stroke="#241c14" strokeWidth="1" />
      <path d="M106 198C118 232 134 268 156 318" stroke="#241c14" strokeWidth="1" />

      {/* Distant procession silhouettes leaving the town gate */}
      <g fill="#241c14">
        <circle cx="96" cy="212" r="2.6" />
        <path d="M93 215L99 215L100 227L92 227Z" />
        <circle cx="88" cy="220" r="2.2" />
        <path d="M85.5 222.5L90.5 222.5L91 232L85 232Z" />
        <circle cx="81" cy="228" r="2.1" />
        <path d="M78.5 230.5L83.5 230.5L84 239L78 239Z" />
      </g>

      {/* Foreground etched grass & reeds */}
      <path
        d="M28 316L32 292M35 316L41 298M172 316L176 288M180 316L184 295M190 316L188 292M234 316L228 286M242 316L244 294"
        stroke="#2d241a"
        strokeWidth="0.85"
        strokeOpacity="0.6"
      />
    </svg>
  );
}

/**
 * 3. Chapter II Plate: Dark Forest & Three Diverging Paths (Horizontal Woodcut)
 */
export function ForestForkPlateSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 150" fill="none" aria-hidden="true" className={className}>
      <rect x="4" y="4" width="352" height="142" stroke="#3c3023" strokeWidth="0.8" strokeOpacity="0.45" />
      {/* Mist sky lines */}
      {[20, 28, 36, 44].map((y) => (
        <path
          key={y}
          d={`M14 ${y}H346`}
          stroke="#4b3e30"
          strokeWidth="0.4"
          strokeOpacity="0.22"
          strokeDasharray="6 4"
        />
      ))}

      {/* Horizon & Hills */}
      <path d="M8 78C64 64 118 76 176 68C236 60 288 74 352 64" stroke="#2d241a" strokeWidth="0.9" />

      {/* Warm tiny cottage window on left path */}
      <path d="M46 68L56 58L66 68V78H46Z" stroke="#2d241a" strokeWidth="0.85" fill="#2d241a" fillOpacity="0.1" />
      <rect x="53" y="68" width="5" height="6" fill="#9c5a25" fillOpacity="0.45" />

      {/* Towering distant city spires on right ridge */}
      <path d="M290 66V44L296 32L302 44V66M304 66V38L310 24L316 38V66M318 66V48H328V66" stroke="#2d241a" strokeWidth="0.9" fill="#2d241a" fillOpacity="0.15" />

      {/* Three Diverging Paths from foreground center */}
      {/* Left path (Johannes) */}
      <path d="M168 142C146 116 96 96 58 78" stroke="#2d241a" strokeWidth="0.95" />
      <path d="M180 142C158 118 112 96 64 78" stroke="#2d241a" strokeWidth="0.7" strokeOpacity="0.65" />
      {/* Center straight path (Theo & Piper) */}
      <path d="M180 142C182 114 180 94 176 68" stroke="#2d241a" strokeWidth="0.9" />
      {/* Right steep path (Finn) */}
      <path d="M192 142C216 116 266 94 304 68" stroke="#2d241a" strokeWidth="0.95" />
      <path d="M204 142C228 118 274 96 312 68" stroke="#2d241a" strokeWidth="0.7" strokeOpacity="0.65" />

      {/* Forest trees along margins */}
      {[22, 34, 126, 232, 336, 346].map((x, idx) => (
        <path
          key={x}
          d={`M${x} 142V${48 + (idx % 3) * 12}M${x} ${70 + (idx % 2) * 8}L${x - 8} ${60 + (idx % 2) * 8}M${x} ${82 + (idx % 2) * 8}L${x + 8} ${72 + (idx % 2) * 8}`}
          stroke="#2a2118"
          strokeWidth="0.9"
          strokeOpacity="0.65"
        />
      ))}

      {/* Three small figure silhouettes on the three forks */}
      <g fill="#241c14">
        <circle cx="98" cy="95" r="2.2" />
        <path d="M96 97.5L100 97.5L100.5 106L95.5 106Z" />
        <circle cx="179" cy="86" r="2.2" />
        <path d="M177 88.5L181 88.5L181.5 97L176.5 97Z" />
        <circle cx="268" cy="88" r="2.2" />
        <path d="M266 90.5L270 90.5L270.5 99L265.5 99Z" />
      </g>
    </svg>
  );
}

/**
 * 4. Chapter III Vignette: Flute resting by a Milestone at a Crossroads
 */
export function CrossroadsFluteVignette({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 72" fill="none" aria-hidden="true" className={className}>
      {/* Ground line */}
      <path d="M16 56C64 52 156 52 204 56" stroke="#3c3023" strokeWidth="0.75" strokeOpacity="0.55" />
      {/* Milestone stone */}
      <path
        d="M98 54V26C98 18 103 14 110 14C117 14 122 18 122 26V54"
        stroke="#3c3023"
        strokeWidth="0.95"
        fill="#3c3023"
        fillOpacity="0.08"
      />
      <path d="M104 28H116M106 34H114" stroke="#3c3023" strokeWidth="0.6" strokeOpacity="0.5" />
      {/* Resting Wooden Flute tilted across base */}
      <path
        d="M42 52L176 41L177 45L43 56Z"
        stroke="#241c14"
        strokeWidth="0.95"
        fill="#241c14"
        fillOpacity="0.14"
      />
      {[84, 96, 108, 122, 134, 146].map((x, idx) => (
        <circle key={x} cx={x} cy={50.2 - idx * 0.7} r="1.2" fill="#241c14" />
      ))}
      {/* Grass hatching */}
      <path d="M62 56L59 46M67 56L69 48M156 56L159 46M162 56L160 49" stroke="#3c3023" strokeWidth="0.7" strokeOpacity="0.5" />
    </svg>
  );
}

/**
 * 5. Chapter IV Bespoke Character Woodcut Portraits (used when user hasn't uploaded custom portrait)
 */
export function CharacterWoodcutPortrait({
  characterKey,
  className = '',
}: {
  characterKey: CharacterIllustrationKey;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 210 280" fill="none" aria-hidden="true" className={className}>
      {/* Classical paper plate matting & arched frame */}
      <rect x="6" y="6" width="198" height="268" stroke="#4a3c2d" strokeWidth="0.8" strokeOpacity="0.45" />
      <path
        d="M20 260V104C20 55 58 20 105 20C152 20 190 55 190 104V260H20Z"
        stroke="#3c3023"
        strokeWidth="0.95"
        strokeOpacity="0.65"
        fill="#dfd2b6"
        fillOpacity="0.42"
      />

      {/* Fine background cross-hatching */}
      {Array.from({ length: 22 }, (_, i) => {
        const y = 34 + i * 9;
        return (
          <path
            key={y}
            d={`M28 ${y}H182`}
            stroke="#3c3023"
            strokeWidth="0.38"
            strokeOpacity="0.18"
            strokeDasharray={i % 3 === 0 ? '9 3' : '5 2'}
          />
        );
      })}

      {characterKey === 'piper' && (
        <g>
          {/* Swirling forest mist behind Piper */}
          <path d="M36 168C64 156 144 156 176 166" stroke="#3c3023" strokeWidth="0.6" strokeOpacity="0.4" />
          {/* Tall Hat with Feather */}
          <path d="M74 88L132 82L122 66L86 70Z" fill="#241c14" fillOpacity="0.86" />
          <path d="M120 68C136 52 152 48 162 52" stroke="#241c14" strokeWidth="1.2" />
          {/* Face profile & shadow */}
          <circle cx="104" cy="99" r="14" fill="#241c14" fillOpacity="0.88" />
          {/* Long Wooden Flute */}
          <path d="M92 104L36 122" stroke="#241c14" strokeWidth="3.2" />
          <path d="M92 104L36 122" stroke="#e4d6ba" strokeWidth="0.6" strokeOpacity="0.6" />
          {/* Flowing Cloak */}
          <path
            d="M84 114C68 154 58 204 54 256H152C146 206 136 154 122 114Z"
            fill="#241c14"
            fillOpacity="0.84"
          />
          {/* Cloak fold etching lines */}
          <path d="M94 128L82 246M110 128L114 248M122 134L134 246" stroke="#e4d6ba" strokeWidth="0.7" strokeOpacity="0.28" />
        </g>
      )}

      {characterKey === 'johannes' && (
        <g>
          {/* Warm distant cobbler cottage lantern glow on left */}
          <circle cx="52" cy="144" r="14" fill="#a86428" fillOpacity="0.18" />
          <path d="M44 152H60V172H44Z" stroke="#3c3023" strokeWidth="0.8" />
          {/* Johannes turning back in felt cap with 2 goose feathers */}
          <path d="M88 94C88 80 122 80 122 94Z" fill="#241c14" fillOpacity="0.86" />
          {/* Two distinctive goose feathers */}
          <path d="M112 84C118 66 126 54 134 48M106 83C110 68 114 58 120 50" stroke="#241c14" strokeWidth="1.4" />
          <circle cx="105" cy="105" r="13" fill="#241c14" fillOpacity="0.85" />
          {/* Simple tunic & shoulder satchel */}
          <path d="M84 120L126 120L132 214L78 214Z" fill="#241c14" fillOpacity="0.82" />
          <path d="M90 120L122 178" stroke="#e4d6ba" strokeWidth="1.2" strokeOpacity="0.45" />
          <path d="M94 214V256M116 214V256" stroke="#241c14" strokeWidth="4" />
        </g>
      )}

      {characterKey === 'finn' && (
        <g>
          {/* Towering distant city spires rising behind */}
          <path
            d="M34 216V150L48 134L62 150V216M138 216V118L154 90L170 118V216"
            stroke="#3c3023"
            strokeWidth="0.8"
            fill="#3c3023"
            fillOpacity="0.16"
          />
          {/* Finn standing tall gazing upward */}
          <circle cx="106" cy="100" r="12.5" fill="#241c14" fillOpacity="0.88" />
          {/* Structured high-collared coat */}
          <path d="M86 116L126 116L134 226L78 226Z" fill="#241c14" fillOpacity="0.86" />
          <path d="M106 116V226M92 134H120" stroke="#e4d6ba" strokeWidth="0.65" strokeOpacity="0.3" />
          <path d="M95 226V258M117 226V258" stroke="#241c14" strokeWidth="4" />
        </g>
      )}

      {characterKey === 'theo' && (
        <g>
          {/* Open misty horizon line */}
          <path d="M24 196H186" stroke="#3c3023" strokeWidth="0.8" strokeOpacity="0.55" />
          {/* Small boy silhouette standing quietly facing the long road */}
          <circle cx="105" cy="122" r="11.5" fill="#241c14" fillOpacity="0.85" />
          <path d="M88 136L122 136L126 212L84 212Z" fill="#241c14" fillOpacity="0.82" />
          <path d="M96 212V254M114 212V254" stroke="#241c14" strokeWidth="3.6" />
          {/* Flute resting gently across his hands / foreground */}
          <path d="M74 176L138 168" stroke="#e4d6ba" strokeWidth="2.2" />
          <path d="M74 176L138 168" stroke="#241c14" strokeWidth="1.2" />
        </g>
      )}
    </svg>
  );
}

/**
 * 6. Chapter V Timeline 6 Bespoke Classical Woodcut Illustrations
 */
export function TimelineWoodcutIllustration({
  illustrationKey = 'seed',
  className = '',
}: {
  illustrationKey?: TimelineIllustrationKey;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 180 120" fill="none" aria-hidden="true" className={className}>
      <rect x="3" y="3" width="174" height="114" stroke="#4a3c2d" strokeWidth="0.85" strokeOpacity="0.5" fill="#dfd2b6" fillOpacity="0.35" />
      <rect x="7" y="7" width="166" height="106" stroke="#4a3c2d" strokeWidth="0.4" strokeOpacity="0.3" />

      {illustrationKey === 'seed' && (
        <g>
          {/* Open book with sprouting vine */}
          <path d="M36 92C58 84 78 86 90 92C102 86 122 84 144 92V46C122 38 102 42 90 48C78 42 58 38 36 46Z" stroke="#2d241a" strokeWidth="1" fill="#efe6d2" fillOpacity="0.65" />
          <path d="M90 48V92" stroke="#2d241a" strokeWidth="0.85" />
          <path d="M48 60H78M48 70H76M102 60H132M102 70H128" stroke="#4b3e30" strokeWidth="0.6" strokeOpacity="0.55" />
          {/* Sprouting stem rising from book crease */}
          <path d="M90 48C90 34 94 26 98 18M90 36C82 32 76 28 74 22M92 30C100 28 106 24 108 19" stroke="#2d241a" strokeWidth="1" />
          <circle cx="74" cy="22" r="2.2" fill="#2d241a" fillOpacity="0.7" />
          <circle cx="108" cy="19" r="2" fill="#2d241a" fillOpacity="0.7" />
        </g>
      )}

      {illustrationKey === 'script' && (
        <g>
          {/* Manuscript sheet, inkwell & quill */}
          <rect x="34" y="24" width="76" height="74" stroke="#2d241a" strokeWidth="0.95" fill="#efe6d2" fillOpacity="0.7" />
          <path d="M46 38H96M46 48H92M46 58H88M46 68H94M46 78H82" stroke="#3c3023" strokeWidth="0.65" strokeOpacity="0.6" />
          {/* Inkwell */}
          <path d="M126 78H146L143 96H129Z" stroke="#241c14" strokeWidth="0.95" fill="#241c14" fillOpacity="0.22" />
          <rect x="131" y="72" width="10" height="6" stroke="#241c14" strokeWidth="0.85" />
          {/* Quill Feather */}
          <path d="M136 74C140 52 148 34 160 20C150 28 140 42 132 58Z" stroke="#241c14" strokeWidth="0.9" fill="#241c14" fillOpacity="0.16" />
        </g>
      )}

      {illustrationKey === 'visual' && (
        <g>
          {/* Drafting frame with Hamelin tower sketch & charcoal study */}
          <rect x="32" y="20" width="96" height="76" stroke="#2d241a" strokeWidth="0.95" fill="#efe6d2" fillOpacity="0.6" />
          <path d="M44 82V52L56 38L68 52V82M82 82C84 62 94 56 106 58" stroke="#241c14" strokeWidth="0.9" />
          <circle cx="96" cy="48" r="7" stroke="#241c14" strokeWidth="0.8" />
          {/* Fine brush / charcoal stick leaning on right */}
          <path d="M144 96L154 24" stroke="#241c14" strokeWidth="1.8" />
          <path d="M153 28L156 18L158 28Z" fill="#241c14" />
        </g>
      )}

      {illustrationKey === 'storyboard' && (
        <g>
          {/* 3 sequential miniature storyboard panels */}
          {[22, 68, 114].map((x, idx) => (
            <g key={x}>
              <rect x={x} y="28" width="40" height="58" stroke="#2d241a" strokeWidth="0.9" fill="#efe6d2" fillOpacity="0.65" />
              <path d={`M${x + 4} 68H${x + 36}`} stroke="#3c3023" strokeWidth="0.6" />
              {idx === 0 && (
                <g fill="#241c14">
                  <circle cx={x + 14} cy="56" r="2.2" />
                  <path d={`M${x + 12} 59H${x + 16}V68H${x + 12}Z`} />
                  <circle cx={x + 24} cy="58" r="2" />
                  <path d={`M${x + 22} 60H${x + 26}V68H${x + 22}Z`} />
                </g>
              )}
              {idx === 1 && (
                <g fill="#241c14">
                  <circle cx={x + 20} cy="53" r="2.6" />
                  <path d={`M${x + 17} 56H${x + 23}V68H${x + 17}Z`} />
                </g>
              )}
              {idx === 2 && (
                <path d={`M${x + 8} 68L${x + 20} 48L${x + 32} 68`} stroke="#241c14" strokeWidth="0.9" />
              )}
            </g>
          ))}
        </g>
      )}

      {illustrationKey === 'animation' && (
        <g>
          {/* Shadow-puppet theatre / walking sequence silhouettes */}
          <path d="M22 92H158" stroke="#2d241a" strokeWidth="1" />
          <path d="M28 24H152V92H28Z" stroke="#3c3023" strokeWidth="0.7" strokeOpacity="0.5" />
          {/* Three sequential walking stride figures */}
          {[52, 90, 128].map((cx, i) => (
            <g key={cx} fill="#241c14" fillOpacity={0.45 + i * 0.22} stroke="#241c14" strokeWidth="0.8">
              <circle cx={cx} cy="48" r="4" />
              <path d={`M${cx - 4} 53L${cx + 4} 53L${cx + 5} 72L${cx - 5} 72Z`} />
              <path
                d={`M${cx - 2} 72L${cx - 5 + i * 2} 90M${cx + 2} 72L${cx + 5 - i} 90`}
                fill="none"
                strokeWidth="1.2"
              />
            </g>
          ))}
        </g>
      )}

      {illustrationKey === 'post' && (
        <g>
          {/* Musical score lines + flute + wave resonance */}
          {[36, 44, 52, 60, 68].map((y) => (
            <path key={y} d={`M24 ${y}H156`} stroke="#3c3023" strokeWidth="0.55" strokeOpacity="0.45" />
          ))}
          <circle cx="52" cy="52" r="3" fill="#241c14" />
          <path d="M55 52V34" stroke="#241c14" strokeWidth="1" />
          <circle cx="76" cy="44" r="3" fill="#241c14" />
          <path d="M79 44V26" stroke="#241c14" strokeWidth="1" />
          <circle cx="102" cy="60" r="3" fill="#241c14" />
          <path d="M105 60V42" stroke="#241c14" strokeWidth="1" />
          {/* Wooden flute below score */}
          <path d="M36 88L144 82L144 86L36 92Z" stroke="#241c14" strokeWidth="0.95" fill="#241c14" fillOpacity="0.18" />
        </g>
      )}
    </svg>
  );
}

/**
 * 7. Chapter V Opening Atelier Etching (on Left page of Timeline Spread 1)
 */
export function WorkshopAtelierPlateSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 160" fill="none" aria-hidden="true" className={className}>
      <rect x="8" y="8" width="224" height="144" stroke="#4a3c2d" strokeWidth="0.8" strokeOpacity="0.45" />
      {/* Desk surface */}
      <path d="M18 126H222" stroke="#2d241a" strokeWidth="1" />
      {/* Candle on left */}
      <rect x="38" y="84" width="10" height="42" stroke="#2d241a" strokeWidth="0.85" fill="#efe6d2" fillOpacity="0.7" />
      <path d="M43 84V78" stroke="#2d241a" strokeWidth="0.8" />
      <path d="M43 66C46 71 46 76 43 78C40 76 40 71 43 66Z" fill="#a86428" fillOpacity="0.55" stroke="#3c3023" strokeWidth="0.6" />
      {/* Open folio & standing shadow cut-out stage on desk */}
      <rect x="78" y="38" width="112" height="72" stroke="#2d241a" strokeWidth="1" fill="#dfd2b6" fillOpacity="0.45" />
      <path d="M88 100C106 86 138 86 180 96" stroke="#2d241a" strokeWidth="0.75" />
      <g fill="#241c14" fillOpacity="0.85">
        <circle cx="114" cy="76" r="3" />
        <path d="M111 80H117L118 95H110Z" />
        <circle cx="136" cy="72" r="3.4" />
        <path d="M132 76H140L142 94H130Z" />
      </g>
    </svg>
  );
}

/**
 * 8. Classical Wax Seal Motif for the Last-Page Animation Bookmark Link
 */
export function WaxSealEmblem({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <path
        d="M22 3C26 3.5 29.5 2.5 33 5.5C36.5 8.5 39.5 11.5 40 16C40.5 20.5 41.5 24 39.5 28.5C37.5 33 35 37 30.5 39C26 41 21 41.5 16.5 40C12 38.5 7 36 5 31.5C3 27 2.5 22 4 17C5.5 12 7.5 7.5 12 5C16.5 2.5 18 2.5 22 3Z"
        fill="#6b251c"
        stroke="#491610"
        strokeWidth="1"
      />
      <circle cx="22" cy="22" r="13.5" stroke="#d8b97e" strokeWidth="0.75" strokeOpacity="0.6" />
      {/* Tiny play triangle / flute seal inside wax */}
      <path d="M18.5 15.5L29 22L18.5 28.5Z" fill="#e8d6b3" fillOpacity="0.9" />
    </svg>
  );
}

interface ArchivalPlateImageProps {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  emptyCaption?: string;
  variant?: 'portrait' | 'still';
  fallbackIllustration?: React.ReactNode;
}

/**
 * Renders registered image if present; otherwise renders provided bespoke SVG etching
 * or a quiet, unpretentious empty plate frame (for user-supplied still cuts).
 */
export function ArchivalPlateImage({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  emptyCaption = '도판 자리',
  variant = 'still',
  fallbackIllustration,
}: ArchivalPlateImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    if (fallbackIllustration) {
      return <div className={`overflow-hidden ${className}`}>{fallbackIllustration}</div>;
    }

    return (
      <div
        className={`flex flex-col items-center justify-center text-center p-5 bg-[#dfd3b8]/55 border border-[#5b4b39]/25 ${className}`}
      >
        <div className="w-full h-full border border-dashed border-[#5b4b39]/28 flex flex-col items-center justify-center p-4">
          {variant === 'portrait' ? (
            <svg
              viewBox="0 0 64 80"
              fill="none"
              aria-hidden="true"
              className="w-10 h-12 text-[#6b5a47]/45 mb-2"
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
