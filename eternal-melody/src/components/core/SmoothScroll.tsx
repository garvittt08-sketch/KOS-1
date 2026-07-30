'use client';

import { ReactNode } from 'react';
import { useLenis } from '@/hooks/useLenis';

export default function SmoothScroll({ children }: { children: ReactNode }) {
  useLenis(); // initializes Lenis and hooks into the store
  return <>{children}</>;
}
