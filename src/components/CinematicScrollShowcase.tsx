'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  MotionValue,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Language } from '@/data/catalogue';

interface CinematicScrollShowcaseProps {
  lang: Language;
  videoSrc?: string;
  fallbackPoster?: string;
  onCommissionClick?: () => void;
}

const SHOWCASE_COPY: Record<
  Language,
  {
    topTag: string;
    pullLeft: string;
    pullRight: string;
    midTagline: string;
    midSub: string;
    manifesto: string;
    cta: string;
    scrollHint: string;
  }
> = {
  en: {
    topTag: 'ATELIER FILM · 2200K IGNITION STUDY',
    pullLeft: 'ROCK',
    pullRight: 'CRYSTAL',
    midTagline: 'HAND-CUT QUARTZ · VIOLET AMETHYST · ORMOLU BRONZE',
    midSub: '517 King’s Road · Lineage of Philip Turner',
    manifesto:
      'Born in the earth millions of years ago — hand-carved, pinned in gilt bronze, and wired in Chelsea to hold warm candlelight for generations.',
    cta: 'Commission a Bespoke Chandelier',
    scrollHint: 'Scroll to Scrub',
  },
  ar: {
    topTag: 'فيلم المعرض · إشراقة الكريستال الصخري',
    pullLeft: 'الكريستال',
    pullRight: 'الصخري',
    midTagline: 'كوارتز طبيعي · جمشت بنفسجي · برونز فرنسي مذهّب',
    midSub: '517 كينغز رود، تشيلسي · إرث فيليب تيرنر',
    manifesto:
      'تشكّلت هذه البلورات في أعماق الأرض منذ ملايين السنين — لننحتها يدوياً ونصوغها بالبرونز المذهّب في تشيلسي لتشعّ دفئاً وفخامة لأجيال متعاقبة.',
    cta: 'اطلب تصميم ثرية خاصة',
    scrollHint: 'مرّر للتحكم بالفيلم',
  },
  tr: {
    topTag: 'ATÖLYE FİLMİ · 2200K IŞIK ETÜDÜ',
    pullLeft: 'KAYA',
    pullRight: 'KRİSTALİ',
    midTagline: 'DOĞAL KUVARS · MOR AMETİST · ALTIN VERMEYLİ BRONZ',
    midSub: '517 King’s Road, Chelsea · Philip Turner Ekolü',
    manifesto:
      'Milyonlarca yıl önce doğada kristalleşen kuvars — Chelsea atölyemizde elde oyulup altın bronzla birleşerek nesiller boyu sürecek bir mirasa dönüşüyor.',
    cta: 'Özel Avize Siparişi Verin',
    scrollHint: 'Filmi Kaydırın',
  },
};

// Exact object-cover center crop math for HTML5 Canvas
function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number
) {
  const iw = img.naturalWidth || 1280;
  const ih = img.naturalHeight || 720;
  const scale = Math.max(canvasWidth / iw, canvasHeight / ih);
  const sw = iw * scale;
  const sh = ih * scale;
  const dx = (canvasWidth - sw) / 2;
  const dy = (canvasHeight - sh) / 2;
  ctx.drawImage(img, dx, dy, sw, sh);
}

function IlluminatedWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  const y = useTransform(progress, range, [12, 0]);
  const filter = useTransform(progress, range, ['blur(4px)', 'blur(0px)']);

  return (
    <motion.span
      style={{ opacity, y, filter }}
      className="inline-block me-[0.28em] text-[#F5EFE6] will-change-transform"
    >
      {word}
    </motion.span>
  );
}

const TOTAL_FRAMES = 160;

export default function CinematicScrollShowcase({
  lang,
  videoSrc = '/videos/ai-chandelier.mp4',
  fallbackPoster = '/images/chandelier-rock-crystal.jpg',
  onCommissionClick,
}: CinematicScrollShowcaseProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fallbackVideoRef = useRef<HTMLVideoElement | null>(null);

  const framesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(TOTAL_FRAMES).fill(null)
  );
  const lastDrawnIndexRef = useRef<number>(-1);
  const latestProgressRef = useRef<number>(0);
  const pendingVideoTimeRef = useRef<number | null>(null);

  const [resolvedSrc, setResolvedSrc] = useState<string | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);

  const copy = SHOWCASE_COPY[lang];
  const isRtl = lang === 'ar';

  const paintFrameAtProgress = useCallback((progress: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return false;

    const targetIndex = Math.min(
      TOTAL_FRAMES - 1,
      Math.max(0, Math.round(progress * (TOTAL_FRAMES - 1)))
    );

    // Find exact frame or closest decoded neighbor while warming up
    let frameImg = framesRef.current[targetIndex];
    if (!frameImg) {
      for (let offset = 1; offset < 12; offset++) {
        frameImg =
          framesRef.current[targetIndex - offset] ||
          framesRef.current[targetIndex + offset] ||
          null;
        if (frameImg) break;
      }
    }

    if (!frameImg) return false;

    if (lastDrawnIndexRef.current !== targetIndex) {
      const ctx = canvas.getContext('2d', { alpha: false });
      if (ctx) {
        drawImageCover(ctx, frameImg, canvas.width, canvas.height);
        lastDrawnIndexRef.current = targetIndex;
      }
    }
    return true;
  }, []);

  // Keep visible canvas crisp & responsive on window resize
  useEffect(() => {
    const syncCanvasSize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);
        lastDrawnIndexRef.current = -1;
        paintFrameAtProgress(latestProgressRef.current);
      }
    };

    syncCanvasSize();
    window.addEventListener('resize', syncCanvasSize);
    return () => window.removeEventListener('resize', syncCanvasSize);
  }, [paintFrameAtProgress]);

  // 1. Locate ai-chandelier.mp4 or aiweb.mp4 and preload Blob
  useEffect(() => {
    let active = true;
    let videoBlobUrl: string | null = null;
    const candidates = [videoSrc, '/videos/aiweb.mp4'];

    async function loadVideoBlob() {
      for (const candidate of candidates) {
        try {
          const res = await fetch(candidate);
          if (res.ok) {
            const blob = await res.blob();
            if (!active) return;
            videoBlobUrl = URL.createObjectURL(blob);
            setResolvedSrc(videoBlobUrl);
            return;
          }
        } catch {
          // Try next candidate
        }
      }
    }

    loadVideoBlob();

    return () => {
      active = false;
      if (videoBlobUrl) URL.revokeObjectURL(videoBlobUrl);
    };
  }, [videoSrc]);

  // 2. Decode forward ONCE into compressed JPEG frames for instant bidirectional scrubbing
  useEffect(() => {
    if (!resolvedSrc) return;

    let cancelled = false;
    const createdFrameUrls: string[] = [];

    const extractor = document.createElement('video');
    extractor.src = resolvedSrc;
    extractor.muted = true;
    extractor.playsInline = true;
    extractor.preload = 'auto';

    const offscreen = document.createElement('canvas');
    const isMobile = window.innerWidth < 768;
    const targetWidth = isMobile ? 854 : 1280;

    const extractAllFramesForward = async () => {
      await new Promise<void>((resolve, reject) => {
        extractor.onloadedmetadata = () => resolve();
        extractor.onerror = () => reject(new Error('Decode error'));
      });

      if (cancelled || !extractor.duration) return;

      const aspect =
        (extractor.videoHeight || 720) / (extractor.videoWidth || 1280);
      offscreen.width = targetWidth;
      offscreen.height = Math.round(targetWidth * aspect);
      const offCtx = offscreen.getContext('2d', { alpha: false });
      if (!offCtx) return;

      // Prime Safari hardware decoder
      try {
        await extractor.play();
        extractor.pause();
      } catch {
        // Safe to continue
      }

      const duration = Math.max(extractor.duration - 0.04, 0.1);

      for (let i = 0; i < TOTAL_FRAMES; i++) {
        if (cancelled) break;

        const time = (i / (TOTAL_FRAMES - 1)) * duration;
        extractor.currentTime = time;

        await new Promise<void>((resolve) => {
          const onSeeked = () => {
            extractor.removeEventListener('seeked', onSeeked);
            resolve();
          };
          extractor.addEventListener('seeked', onSeeked);
        });

        if (cancelled) break;

        offCtx.drawImage(extractor, 0, 0, offscreen.width, offscreen.height);

        const blob = await new Promise<Blob | null>((resolve) =>
          offscreen.toBlob(resolve, 'image/jpeg', 0.84)
        );

        if (blob && !cancelled) {
          const frameUrl = URL.createObjectURL(blob);
          createdFrameUrls.push(frameUrl);
          const img = new Image();
          img.src = frameUrl;
          try {
            await img.decode();
          } catch {
            // Continue even if decode promise skips
          }
          framesRef.current[i] = img;

          if (i === 0) {
            setCanvasReady(true);
            paintFrameAtProgress(latestProgressRef.current);
          } else if (i % 8 === 0) {
            paintFrameAtProgress(latestProgressRef.current);
          }
        }
      }

      if (!cancelled) {
        paintFrameAtProgress(latestProgressRef.current);
      }
    };

    extractAllFramesForward().catch(() => {
      // Falls back cleanly to seek-locked video element
    });

    return () => {
      cancelled = true;
      framesRef.current = new Array(TOTAL_FRAMES).fill(null);
      createdFrameUrls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [resolvedSrc, paintFrameAtProgress]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    mass: 0.18,
  });

  // 3. Bidirectional 60fps Canvas Draw (with non-blocking video fallback during initial 1.5s warmup)
  useEffect(() => {
    const vid = fallbackVideoRef.current;

    const flushPendingVideoSeek = () => {
      if (!vid || vid.seeking || pendingVideoTimeRef.current === null) return;
      const nextTime = pendingVideoTimeRef.current;
      pendingVideoTimeRef.current = null;
      vid.currentTime = nextTime;
    };

    vid?.addEventListener('seeked', flushPendingVideoSeek);

    const unsubscribe = smoothProgress.on('change', (latest) => {
      latestProgressRef.current = latest;

      // Instant 0.1ms bidirectional Canvas paint
      const paintedOnCanvas = paintFrameAtProgress(latest);

      // Only seek fallback video if that exact region isn't cached yet
      if (!paintedOnCanvas && vid && vid.duration && !Number.isNaN(vid.duration)) {
        const targetTime = Math.min(
          Math.max(latest * vid.duration, 0.01),
          vid.duration - 0.03
        );
        if (!vid.seeking) {
          vid.currentTime = targetTime;
        } else {
          pendingVideoTimeRef.current = targetTime;
        }
      }
    });

    return () => {
      unsubscribe();
      vid?.removeEventListener('seeked', flushPendingVideoSeek);
    };
  }, [smoothProgress, paintFrameAtProgress]);

  const stageScale = useTransform(smoothProgress, [0, 0.22, 1], [0.92, 1, 1.04]);
  const stageRadius = useTransform(smoothProgress, [0, 0.22], [28, 0]);

  const leftWordX = useTransform(smoothProgress, [0, 0.3], ['0%', '-58%']);
  const rightWordX = useTransform(smoothProgress, [0, 0.3], ['0%', '58%']);
  const beat1Opacity = useTransform(smoothProgress, [0, 0.2, 0.31], [1, 0.9, 0]);
  const beat1Scale = useTransform(smoothProgress, [0, 0.3], [1, 1.16]);

  const beat2Opacity = useTransform(
    smoothProgress,
    [0.27, 0.36, 0.54, 0.63],
    [0, 1, 1, 0]
  );
  const beat2Tracking = useTransform(
    smoothProgress,
    [0.27, 0.62],
    ['0.08em', '0.42em']
  );
  const beat2Y = useTransform(smoothProgress, [0.27, 0.62], [24, 0]);

  const endBackdropOpacity = useTransform(smoothProgress, [0.58, 0.74, 1], [0, 0.58, 0.72]);
  const beat3Opacity = useTransform(smoothProgress, [0.6, 0.68], [0, 1]);
  const ctaOpacity = useTransform(smoothProgress, [0.84, 0.93], [0, 1]);
  const ctaY = useTransform(smoothProgress, [0.84, 0.93], [16, 0]);

  const words = copy.manifesto.split(' ');
  const progressBarHeight = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      ref={containerRef}
      dir={isRtl ? 'rtl' : 'ltr'}
      className="relative h-[420vh] bg-[#080706] border-b border-[#241F1A]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        <motion.div
          style={{ scale: stageScale, borderRadius: stageRadius }}
          className="relative w-full h-full overflow-hidden bg-black border border-[#C8A972]/20 shadow-[0_30px_100px_rgba(0,0,0,0.95)]"
        >
          {!videoReady && !canvasReady && (
            <img
              src={fallbackPoster}
              alt="Hand-carved rock crystal"
              className="absolute inset-0 w-full h-full object-cover opacity-55"
            />
          )}

          {/* Warmup Fallback Video (Hidden automatically once Canvas frames take over) */}
          {resolvedSrc && (
            <video
              ref={fallbackVideoRef}
              src={resolvedSrc}
              muted
              playsInline
              preload="auto"
              onLoadedData={() => setVideoReady(true)}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                videoReady && !canvasReady ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            />
          )}

          {/* High-Speed Bidirectional Frame Canvas */}
          <canvas
            ref={canvasRef}
            className={`absolute inset-0 w-full h-full transition-opacity duration-300 ${
              canvasReady ? 'opacity-100' : 'opacity-0'
            }`}
          />

          <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#12100E] to-transparent opacity-80" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#12100E] to-transparent opacity-90" />

          <motion.div
            style={{ opacity: endBackdropOpacity }}
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(12,10,8,0.45)_0%,rgba(12,10,8,0.88)_100%)]"
          />
        </motion.div>

        <div className="pointer-events-none absolute top-24 inset-x-0 z-20 text-center px-6">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#12100E]/75 backdrop-blur-md border border-[#C8A972]/35 text-[10px] uppercase tracking-[0.28em] text-[#E5CBA0]">
            {copy.topTag}
          </span>
        </div>

        {/* BEAT 1: Split Curtain Pull */}
        <motion.div
          dir="ltr"
          style={{ opacity: beat1Opacity, scale: beat1Scale }}
          className="pointer-events-none absolute inset-0 z-20 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-10 px-6 select-none"
        >
          <motion.span
            style={{ x: leftWordX }}
            className="font-serif text-6xl sm:text-8xl lg:text-[8rem] tracking-[-0.02em] text-[#F5EFE6] drop-shadow-[0_10px_40px_rgba(0,0,0,0.95)]"
          >
            {copy.pullLeft}
          </motion.span>
          <span className="hidden sm:inline-block w-2.5 h-2.5 rounded-full bg-[#C8A972] shadow-[0_0_18px_#C8A972]" />
          <motion.span
            style={{ x: rightWordX }}
            className="font-serif italic text-6xl sm:text-8xl lg:text-[8rem] tracking-[-0.02em] text-[#E5CBA0] drop-shadow-[0_10px_40px_rgba(0,0,0,0.95)]"
          >
            {copy.pullRight}
          </motion.span>
        </motion.div>

        {/* BEAT 2: Lower-Third Kerning Pull */}
        <motion.div
          style={{ opacity: beat2Opacity, y: beat2Y }}
          className="pointer-events-none absolute bottom-14 inset-x-0 z-20 text-center px-6 select-none space-y-2"
        >
          <motion.p
            style={{ letterSpacing: isRtl ? '0.04em' : beat2Tracking }}
            className="text-xs sm:text-sm md:text-base uppercase text-[#F5EFE6] font-medium drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)]"
          >
            {copy.midTagline}
          </motion.p>
          <p className="font-serif italic text-base sm:text-lg text-[#E5CBA0]/90">
            {copy.midSub}
          </p>
        </motion.div>

        {/* BEAT 3: Word-by-Word Manifesto */}
        <motion.div
          style={{ opacity: beat3Opacity }}
          className="absolute inset-x-0 z-20 max-w-4xl mx-auto px-6 sm:px-12 text-center space-y-8 pointer-events-none"
        >
          <p className="font-serif text-3xl sm:text-5xl lg:text-[3.25rem] leading-[1.25] font-normal drop-shadow-[0_8px_30px_rgba(0,0,0,0.95)]">
            {words.map((word, i) => {
              const start = 0.61 + (i / words.length) * 0.25;
              const end = start + 0.07;
              return (
                <IlluminatedWord
                  key={i}
                  word={word}
                  progress={smoothProgress}
                  range={[start, Math.min(end, 0.92)]}
                />
              );
            })}
          </p>

          {onCommissionClick && (
            <motion.div style={{ opacity: ctaOpacity, y: ctaY }} className="pointer-events-auto">
              <button
                type="button"
                onClick={onCommissionClick}
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#C8A972] hover:bg-[#DFC089] text-[#12100E] font-semibold px-7 py-3.5 text-xs uppercase tracking-[0.2em] shadow-[0_14px_40px_rgba(0,0,0,0.75)] transition cursor-pointer"
              >
                <span>{copy.cta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </motion.div>

        <div className="pointer-events-none hidden sm:flex flex-col items-center gap-3 absolute right-8 top-1/2 -translate-y-1/2 z-20">
          <div className="w-[2px] h-28 bg-white/15 rounded-full overflow-hidden">
            <motion.div
              style={{ height: progressBarHeight }}
              className="w-full bg-[#C8A972]"
            />
          </div>
          <span className="[writing-mode:vertical-rl] text-[9px] uppercase tracking-[0.28em] text-[#C8A972]/80">
            {copy.scrollHint}
          </span>
        </div>
      </div>
    </section>
  );
}
