'use client';

import dynamic from 'next/dynamic';
import { useAppStore } from '@/store/useAppStore';
import LoadingScreen from '@/components/core/LoadingScreen';
import AudioEngine from '@/components/core/AudioEngine';
import SmoothScroll from '@/components/core/SmoothScroll';
import ScrollProgressBar from '@/components/core/ScrollProgressBar';

// Dynamic imports — code split every scene for performance
const CustomCursor  = dynamic(() => import('@/components/core/CustomCursor'),  { ssr: false });
const Navigation    = dynamic(() => import('@/components/core/Navigation'),    { ssr: false });
const HeroScene     = dynamic(() => import('@/scenes/HeroScene'),              { ssr: false });
const MusicScene    = dynamic(() => import('@/scenes/MusicScene'),             { ssr: false });
const PhotoScene    = dynamic(() => import('@/scenes/PhotoScene'),             { ssr: false });
const VideoScene    = dynamic(() => import('@/scenes/VideoScene'),             { ssr: false });
const StoryScene    = dynamic(() => import('@/scenes/StoryScene'),             { ssr: false });
const SurpriseScene = dynamic(() => import('@/scenes/SurpriseScene'),          { ssr: false });
const FinaleScene   = dynamic(() => import('@/scenes/FinaleScene'),            { ssr: false });

export default function Home() {
  const { isLoading, journeyStarted } = useAppStore();

  return (
    <>
      {/* ── Global systems (always mounted) ──────────── */}
      <LoadingScreen />
      <AudioEngine />

      {/* ── Only render the experience after loading ── */}
      {!isLoading && (
        <SmoothScroll>
          {/* Cursor */}
          <CustomCursor />

          {/* Navigation + scroll progress */}
          <Navigation />
          <ScrollProgressBar />

          {/* ── All scenes stacked vertically ─────────── */}
          <main id="main" role="main" aria-label="Eternal Melody — A Cinematic Love Story">
            {/* Scene 1 — always rendered first */}
            <HeroScene />

            {/* Remaining scenes — only after journey started */}
            {journeyStarted && (
              <>
                <MusicScene />
                <PhotoScene />
                <VideoScene />
                <StoryScene />
                <SurpriseScene />
                <FinaleScene />
              </>
            )}
          </main>
        </SmoothScroll>
      )}
    </>
  );
}
