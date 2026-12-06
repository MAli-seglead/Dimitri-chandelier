'use client';

import React, { useState } from 'react';
import { Sparkles, Play } from 'lucide-react';

interface SmartImageProps {
  src: string;
  fallbackSrcs?: string[];
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SmartImage({
  src,
  fallbackSrcs = [],
  alt,
  className = '',
  fallbackLabel,
}: SmartImageProps) {
  const candidates = [src, ...fallbackSrcs];
  const [attemptIndex, setAttemptIndex] = useState(0);
  const [allFailed, setAllFailed] = useState(false);

  const handleError = () => {
    if (attemptIndex + 1 < candidates.length) {
      setAttemptIndex((prev) => prev + 1);
    } else {
      setAllFailed(true);
    }
  };

  if (allFailed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_35%,#252019_0%,#110f0d_75%)] text-[#C8A972] p-8 text-center select-none overflow-hidden ${className}`}
      >
        <div className="absolute inset-4 border border-[#C8A972]/15 rounded-xl pointer-events-none" />
        <svg
          viewBox="0 0 140 175"
          className="w-20 h-24 text-[#C8A972]/70 mb-4 drop-shadow-[0_0_18px_rgba(200,169,114,0.25)]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          <line x1="70" y1="8" x2="70" y2="38" />
          <circle cx="70" cy="43" r="4" />
          <path d="M42 62 C55 46, 85 46, 98 62" />
          <path d="M24 102 C45 68, 95 68, 116 102" />
          <path d="M18 118 C48 138, 92 138, 122 118" />
          <polygon points="70,126 63,146 70,162 77,146" fill="currentColor" fillOpacity="0.22" />
          <polygon points="38,118 34,130 38,140 42,130" fill="currentColor" fillOpacity="0.16" />
          <polygon points="102,118 98,130 102,140 106,130" fill="currentColor" fillOpacity="0.16" />
        </svg>
        <span className="font-serif italic text-base text-[#E6D3B3] max-w-[220px] leading-snug">
          {fallbackLabel || alt}
        </span>
        <span className="text-[9px] uppercase tracking-[0.28em] text-[#8E8273] mt-2">
          517 King’s Road Archive
        </span>
      </div>
    );
  }

  return (
    <img
      src={candidates[attemptIndex]}
      alt={alt}
      onError={handleError}
      className={className}
      loading="lazy"
    />
  );
}

interface SmartVideoProps {
  src: string;
  posterImage?: string;
  className?: string;
  caption?: string;
  onEnquire?: () => void;
}

export function SmartVideo({
  src,
  posterImage = '/images/chandelier-rock-crystal.jpg',
  className = '',
  caption,
  onEnquire,
}: SmartVideoProps) {
  const [videoReady, setVideoReady] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#141210] ${className}`}>
      {/* Rich Animated Fallback Cover (Hides Safari broken play slash until MP4 actually loads) */}
      {!videoReady && (
        <div
          onClick={onEnquire}
          className="absolute inset-0 z-10 flex flex-col items-center justify-end p-6 text-center cursor-pointer group"
        >
          <img
            src={posterImage}
            alt="Rock crystal detail"
            className="absolute inset-0 w-full h-full object-cover opacity-45 group-hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#12100E] via-[#12100E]/55 to-transparent" />

          <div className="relative z-10 my-auto w-14 h-14 rounded-full border border-[#C8A972]/70 bg-[#12100E]/70 backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition">
            <Play className="w-5 h-5 text-[#E5CBA0] ml-0.5" />
          </div>

          <div className="relative z-10 space-y-1.5 pb-2">
            <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.26em] text-[#C8A972]">
              <Sparkles className="w-3 h-3" />
              <span>King’s Road Window Film</span>
            </div>
            <p className="font-serif italic text-base text-[#F2ECE1] leading-snug line-clamp-2">
              {caption || 'Cobalt Blue, Amethyst & Rock Crystal Chandelier'}
            </p>
          </div>
        </div>
      )}

      <video
        src={src}
        autoPlay
        muted
        loop
        playsInline
        controls={videoReady}
        onLoadedData={() => setVideoReady(true)}
        className={`w-full h-full object-cover transition-opacity duration-700 ${
          videoReady ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />
    </div>
  );
}
