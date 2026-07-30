'use client';

import { useEffect, useRef } from 'react';
import { useAppStore } from '@/store/useAppStore';

export function useLenis() {
  const lenisRef = useRef<unknown>(null);
  const setScrollProgress = useAppStore((s) => s.setScrollProgress);

  useEffect(() => {
    let lenis: {
      on: (event: string, cb: (e: { progress: number }) => void) => void;
      raf: (time: number) => void;
      destroy: () => void;
    };
    let rafId: number;

    const init = async () => {
      try {
        const LenisModule = await import('lenis');
        const LenisClass = LenisModule.default ?? LenisModule;
        lenis = new (LenisClass as new (opts: object) => typeof lenis)({
          lerp: 0.08,
          smoothWheel: true,
          wheelMultiplier: 1.2,
          touchMultiplier: 1.5,
          infinite: false,
        });

        lenisRef.current = lenis;

        lenis.on('scroll', (e: { progress: number }) => {
          setScrollProgress(e.progress);
        });

        const tick = (time: number) => {
          lenis.raf(time);
          rafId = requestAnimationFrame(tick);
        };
        rafId = requestAnimationFrame(tick);
      } catch {
        // Lenis not available — fallback to native scroll
      }
    };

    init();

    return () => {
      cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, [setScrollProgress]);

  return lenisRef;
}
