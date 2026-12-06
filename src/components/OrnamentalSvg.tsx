import React, { useEffect, useState } from 'react';

/**
 * Simple restrained woodcut printer's rule (used sparingly for chapter breaks)
 */
export function WoodcutRule({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-[#4b3e30]/25" />
      <svg viewBox="0 0 28 12" className="h-3 w-7 shrink-0 text-[#4b3e30]/55" fill="none">
        <path d="M1 6H9M19 6H27" stroke="currentColor" strokeWidth="0.9" />
        <path
          d="M14 2L17.5 6L14 10L10.5 6L14 2Z"
          stroke="currentColor"
          strokeWidth="0.9"
          fill="currentColor"
          fillOpacity="0.12"
        />
      </svg>
      <span className="h-px flex-1 bg-[#4b3e30]/25" />
    </div>
  );
}

/**
 * Small 19th-century woodcut-style flute vignette (for half-title / preface / colophon only)
 */
export function FluteEngravingVignette({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Slender wooden flute */}
      <path
        d="M16 18.5L164 15.5L164 20.5L16 21.5Z"
        stroke="#3c3126"
        strokeWidth="1"
        fill="#3c3126"
        fillOpacity="0.06"
      />
      {/* Mouthpiece & end rings */}
      <path d="M32 18V21.5M148 15.8V20.8M156 15.6V20.7" stroke="#3c3126" strokeWidth="0.9" />
      {/* Finger holes */}
      {[68, 80, 92, 106, 118, 130].map((cx) => (
        <circle key={cx} cx={cx} cy="18.3" r="1.45" stroke="#3c3126" strokeWidth="0.8" />
      ))}
      {/* Delicate engraving hatch lines beneath */}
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
 * Small woodcut book fleuron for closing pages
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

interface ArchivalPlateImageProps {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  emptyCaption?: string;
  variant?: 'portrait' | 'still';
}

/**
 * Displays registered image if present; if empty or missing, renders a clean,
 * quiet empty plate area as requested ("이미지가 없는 경우에는 임의의 장면이나 인물을
 * 새로 만들어 넣지 말고 이미지가 들어갈 자리를 비워 둬").
 */
export function ArchivalPlateImage({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  emptyCaption = '도판 자리',
  variant = 'still',
}: ArchivalPlateImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center text-center p-6 bg-[#e3d7be]/55 border border-[#5b4b39]/25 ${className}`}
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
