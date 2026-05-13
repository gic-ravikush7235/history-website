'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

const TOTAL_FRAMES = 1017;

function getFramePath(index: number): string {
  return `/frames/${String(index + 1).padStart(3, '0')}.jpg`;
}

export function ScrollVideo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const [framesLoaded, setFramesLoaded] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const currentFrameRef = useRef(-1);
  const lastDrawnFrame = useRef(-1);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, TOTAL_FRAMES - 1]);
  const bottomOverlayOpacity = useTransform(scrollYProgress, [0.6, 0.85], [0.3, 1]);
  const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  // Draw frame on canvas with optimized rendering
  const drawFrame = useCallback((index: number) => {
    if (index === lastDrawnFrame.current) return; // Skip if same frame

    const canvas = canvasRef.current;
    const img = framesRef.current[index];

    if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;

    const ctx = canvas.getContext('2d', { alpha: false }); // Opaque for performance
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const displayW = Math.floor(rect.width);
    const displayH = Math.floor(rect.height);

    // Only resize canvas if dimensions changed (avoid re-setting on every frame)
    if (canvas.width !== displayW || canvas.height !== displayH) {
      canvas.width = displayW;
      canvas.height = displayH;
    }

    const imgW = img.naturalWidth;
    const imgH = img.naturalHeight;
    const imgRatio = imgW / imgH;
    const canvasRatio = displayW / displayH;

    let drawW: number, drawH: number, drawX: number, drawY: number;

    if (canvasRatio > imgRatio) {
      drawW = displayW;
      drawH = displayW / imgRatio;
      drawX = 0;
      drawY = (displayH - drawH) / 2;
    } else {
      drawH = displayH;
      drawW = displayH * imgRatio;
      drawX = (displayW - drawW) / 2;
      drawY = 0;
    }

    ctx.drawImage(img, drawX, drawY, drawW, drawH);
    lastDrawnFrame.current = index;
  }, []);

  // Preload all frames progressively
  useEffect(() => {
    let loaded = 0;
    const images: HTMLImageElement[] = new Array(TOTAL_FRAMES);
    let cancelled = false;

    const loadFrame = (i: number) => {
      if (cancelled) return;
      const img = new Image();
      img.loading = 'eager';
      img.decoding = 'async';
      img.src = getFramePath(i);
      img.onload = () => {
        if (cancelled) return;
        loaded++;
        setFramesLoaded(loaded);
        if (loaded === TOTAL_FRAMES) {
          setIsReady(true);
        }
      };
      img.onerror = () => {
        if (cancelled) return;  
        loaded++;
        setFramesLoaded(loaded);
        if (loaded === TOTAL_FRAMES) {
          setIsReady(true);
        }
      };
      images[i] = img;
    };

    // Load all frames
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      loadFrame(i);
    }

    framesRef.current = images;

    return () => {
      cancelled = true;
      framesRef.current = [];
    };
  }, []);

  // Subscribe to frame changes via motion value event
  useMotionValueEvent(frameIndex, 'change', (latest) => {
    const newFrame = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(latest)));
    if (newFrame !== currentFrameRef.current) {
      currentFrameRef.current = newFrame;
      requestAnimationFrame(() => drawFrame(newFrame));
    }
  });

  // Draw first frame when ready
  useEffect(() => {
    if (isReady && currentFrameRef.current <= 0) {
      currentFrameRef.current = 0;
      drawFrame(0);
    }
  }, [isReady, drawFrame]);

  // Handle resize
  useEffect(() => {
    const handleResize = () => {
      lastDrawnFrame.current = -1; // Force redraw
      drawFrame(currentFrameRef.current);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [drawFrame]);

  const loadPercent = Math.round((framesLoaded / TOTAL_FRAMES) * 100);

  return (
    <div ref={containerRef} className="relative" style={{ height: '500vh' }}>
      {/* Sticky canvas container */}
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-black">
        {/* Loading overlay */}
        {!isReady && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black">
            <div className="mb-8">
              <span className="gradient-text font-serif text-5xl font-bold">AUREUM</span>
            </div>
            <div className="relative h-1 w-56 overflow-hidden rounded-full bg-white/10">
              <div
                className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-gold to-gold-light transition-all duration-300"
                style={{ width: `${loadPercent}%` }}
              />
            </div>
            <p className="mt-5 text-sm tracking-wider text-muted-foreground">
              Loading cinematic experience... {loadPercent}%
            </p>
          </div>
        )}

        {/* Canvas for frame rendering */}
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ${isReady ? 'opacity-100' : 'opacity-0'}`}
        />

        {/* Dark overlay gradients for cinematic feel */}
        <div className="pointer-events-none absolute inset-0 z-10">
          {/* Top gradient */}
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/60 to-transparent" />
          {/* Bottom gradient - gets stronger as scroll progresses */}
          <motion.div
            style={{ opacity: bottomOverlayOpacity }}
            className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black via-black/80 to-transparent"
          />
          {/* Side vignettes */}
          <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black/40 to-transparent" />
          <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black/40 to-transparent" />
        </div>

        {/* Scroll indicator at start */}
        <motion.div
          style={{ opacity: scrollIndicatorOpacity }}
          className="absolute bottom-10 left-1/2 z-20 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-3"
          >
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-gold/70">
              Scroll to Explore
            </span>
            <div className="flex h-10 w-6 items-start justify-center rounded-full border border-gold/30 p-1">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="h-2 w-1.5 rounded-full bg-gold"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* AUREUM brand text overlay - fades in during early scroll */}
        <motion.div
          style={{
            opacity: useTransform(scrollYProgress, [0.02, 0.08, 0.25, 0.4], [0, 1, 1, 0]),
            y: useTransform(scrollYProgress, [0.02, 0.4], [30, -30]),
          }}
          className="absolute inset-0 z-15 flex flex-col items-center justify-center"
        >
          <span className="gradient-text font-serif text-6xl font-bold tracking-wider md:text-8xl lg:text-9xl">
            AUREUM
          </span>
          <span className="mt-4 text-sm uppercase tracking-[0.5em] text-gold/60 md:text-base">
            Digital Luxury Experience
          </span>
        </motion.div>
      </div>
    </div>
  );
}
