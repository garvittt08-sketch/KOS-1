'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

export interface MousePosition {
  x: number;
  y: number;
  /** Normalized -1 to 1 based on viewport center */
  nx: number;
  ny: number;
  /** Velocity */
  vx: number;
  vy: number;
}

export function useMouse() {
  const [mouse, setMouse] = useState<MousePosition>({ x: 0, y: 0, nx: 0, ny: 0, vx: 0, vy: 0 });
  const prev = useRef({ x: 0, y: 0 });
  const raf = useRef<number>(0);

  const handleMove = useCallback((e: MouseEvent) => {
    const x = e.clientX;
    const y = e.clientY;
    const nx = (x / window.innerWidth)  * 2 - 1;
    const ny = (y / window.innerHeight) * 2 - 1;
    const vx = x - prev.current.x;
    const vy = y - prev.current.y;
    prev.current = { x, y };

    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      setMouse({ x, y, nx, ny, vx, vy });
    });
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMove);
      cancelAnimationFrame(raf.current);
    };
  }, [handleMove]);

  return mouse;
}
