'use client';

import {
  useRef, useState, useEffect, useCallback,
} from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { formatTime, clamp } from '@/lib/utils';
import VideoControls from './VideoControls';
import AmbientLighting from './AmbientLighting';

export default function CinematicPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const hideControlsTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { theatreMode, setTheatreMode, setAudioPlaying } = useAppStore();

  const [isPlaying, setIsPlaying]         = useState(false);
  const [currentTime, setCurrentTime]     = useState(0);
  const [duration, setDuration]           = useState(0);
  const [volume, setVolume]               = useState(0.8);
  const [isMuted, setIsMuted]             = useState(false);
  const [isFullscreen, setIsFullscreen]   = useState(false);
  const [showControls, setShowControls]   = useState(true);
  const [isBuffering, setIsBuffering]     = useState(false);
  const [playedOnce, setPlayedOnce]       = useState(false);

  /* ── Video event listeners ────────────────────────── */
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const onMeta    = () => setDuration(v.duration);
    const onTime    = () => setCurrentTime(v.currentTime);
    const onPlay    = () => { setIsPlaying(true);  setPlayedOnce(true); };
    const onPause   = () => setIsPlaying(false);
    const onWait    = () => setIsBuffering(true);
    const onPlaying = () => setIsBuffering(false);
    const onEnded   = () => { setIsPlaying(false); v.currentTime = 0; };

    v.addEventListener('loadedmetadata', onMeta);
    v.addEventListener('timeupdate',     onTime);
    v.addEventListener('play',           onPlay);
    v.addEventListener('pause',          onPause);
    v.addEventListener('waiting',        onWait);
    v.addEventListener('playing',        onPlaying);
    v.addEventListener('ended',          onEnded);
    v.volume = volume;

    return () => {
      v.removeEventListener('loadedmetadata', onMeta);
      v.removeEventListener('timeupdate',     onTime);
      v.removeEventListener('play',           onPlay);
      v.removeEventListener('pause',          onPause);
      v.removeEventListener('waiting',        onWait);
      v.removeEventListener('playing',        onPlaying);
      v.removeEventListener('ended',          onEnded);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ── Fullscreen change ────────────────────────────── */
  useEffect(() => {
    const onChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  /* ── Keyboard shortcuts ───────────────────────────── */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const v = videoRef.current;
      if (!v || !containerRef.current?.contains(document.activeElement)) return;
      switch (e.key) {
        case ' ': e.preventDefault(); togglePlay(); break;
        case 'ArrowLeft':  v.currentTime = Math.max(0, v.currentTime - 5);  break;
        case 'ArrowRight': v.currentTime = Math.min(duration, v.currentTime + 5); break;
        case 'm': toggleMute(); break;
        case 'f': toggleFullscreen(); break;
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [duration]);

  /* ── Auto-hide controls ───────────────────────────── */
  const resetHideTimer = useCallback(() => {
    setShowControls(true);
    if (hideControlsTimer.current) clearTimeout(hideControlsTimer.current);
    if (isPlaying) {
      hideControlsTimer.current = setTimeout(() => setShowControls(false), 3000);
    }
  }, [isPlaying]);

  useEffect(() => {
    resetHideTimer();
    return () => { if (hideControlsTimer.current) clearTimeout(hideControlsTimer.current); };
  }, [isPlaying, resetHideTimer]);

  /* ── Actions ──────────────────────────────────────── */
  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    // Pause background music when video plays
    if (v.paused) {
      v.play().catch(() => {});
      setAudioPlaying(false);
    } else {
      v.pause();
    }
  }, [setAudioPlaying]);

  const toggleMute = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  }, []);

  const handleVolumeChange = useCallback((val: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.volume = val;
    setVolume(val);
    if (val === 0) setIsMuted(true);
    else if (isMuted) { v.muted = false; setIsMuted(false); }
  }, [isMuted]);

  const handleSeek = useCallback((pct: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = clamp(pct, 0, 1) * duration;
  }, [duration]);

  const toggleFullscreen = useCallback(async () => {
    const el = containerRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch { /* ignore */ }
  }, []);

  const progress = duration > 0 ? currentTime / duration : 0;

  return (
    <div
      className={
        theatreMode
          ? 'fixed inset-0 z-[10000] flex items-center justify-center bg-black'
          : 'relative'
      }
    >
      <div
        ref={containerRef}
        tabIndex={0}
        className={[
          'relative rounded-2xl overflow-hidden outline-none group',
          'focus-visible:ring-2 focus-visible:ring-cyan-500',
          theatreMode ? 'w-screen h-screen' : 'w-full',
        ].join(' ')}
        style={
          !theatreMode
            ? {
                aspectRatio: '16/9',
                boxShadow:
                  '0 0 0 1px rgba(255,255,255,0.06), 0 40px 120px rgba(0,0,0,0.8)',
              }
            : undefined
        }
        onMouseMove={resetHideTimer}
        onClick={togglePlay}
      >
        {/* ── Ambient lighting behind player ──────────── */}
        {!theatreMode && (
          <div className="absolute -inset-8 pointer-events-none z-0">
            <AmbientLighting videoRef={videoRef} isPlaying={isPlaying} />
          </div>
        )}

        {/* ── Glass border ─────────────────────────────── */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none z-30"
          style={{
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08)',
          }}
        />

        {/* ── Video element ────────────────────────────── */}
        <video
          ref={videoRef}
          src="/video/her-song.mp4"
          className="absolute inset-0 w-full h-full object-cover"
          playsInline
          preload="metadata"
          aria-label="Her singing performance"
        />

        {/* ── Cinematic letter-box bars ─────────────────── */}
        {!theatreMode && (
          <>
            <div className="absolute top-0 left-0 right-0 h-6 bg-black z-10 pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 h-6 bg-black z-10 pointer-events-none" />
          </>
        )}

        {/* ── Big play button overlay (before first play) ─ */}
        <AnimatePresence>
          {!playedOnce && (
            <motion.div
              className="absolute inset-0 z-20 flex items-center justify-center"
              style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <motion.button
                className="relative flex items-center justify-center rounded-full focus:outline-none"
                style={{
                  width: 80,
                  height: 80,
                  background:
                    'linear-gradient(135deg, rgba(6,182,212,0.9), rgba(99,102,241,0.9))',
                  boxShadow:
                    '0 0 40px rgba(6,182,212,0.5), 0 0 80px rgba(99,102,241,0.3)',
                }}
                onClick={(e) => { e.stopPropagation(); togglePlay(); }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Play video"
              >
                {/* Pulse ring */}
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-cyan-400/50"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <svg width="24" height="26" viewBox="0 0 24 26" fill="white" style={{ marginLeft: 4 }}>
                  <path d="M0 0 L24 13 L0 26 Z" />
                </svg>
              </motion.button>

              {/* Hint text */}
              <motion.p
                className="absolute bottom-8 left-0 right-0 text-center text-white/50 text-sm font-body tracking-widest"
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                Click to watch her performance
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Buffering spinner ────────────────────────── */}
        <AnimatePresence>
          {isBuffering && playedOnce && (
            <motion.div
              className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="w-12 h-12 rounded-full border-2 border-white/20 border-t-cyan-400"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Gradient overlay (bottom controls area) ──── */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none z-20"
          style={{
            background:
              'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 60%, transparent 100%)',
          }}
          animate={{ opacity: showControls ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        />

        {/* ── Top bar (theatre / fullscreen toggle) ───── */}
        <motion.div
          className="absolute top-0 left-0 right-0 flex items-center justify-between px-5 pt-5 z-40"
          animate={{ opacity: showControls ? 1 : 0, y: showControls ? 0 : -10 }}
          transition={{ duration: 0.3 }}
        >
          {/* Cinematic tag */}
          <div className="flex items-center gap-2 glass rounded-full px-3 py-1">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-white/70 text-xs font-mono tracking-widest uppercase">
              Live Performance
            </span>
          </div>

          {/* Theatre mode toggle */}
          <motion.button
            className="glass rounded-full p-2 text-white/60 hover:text-white transition-colors"
            onClick={(e) => { e.stopPropagation(); setTheatreMode(!theatreMode); }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label={theatreMode ? 'Exit theatre mode' : 'Enter theatre mode'}
          >
            {theatreMode ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/>
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/>
              </svg>
            )}
          </motion.button>
        </motion.div>

        {/* ── Controls ─────────────────────────────────── */}
        <VideoControls
          isPlaying={isPlaying}
          currentTime={currentTime}
          duration={duration}
          volume={volume}
          isMuted={isMuted}
          isFullscreen={isFullscreen}
          progress={progress}
          visible={showControls}
          onTogglePlay={(e) => { e?.stopPropagation(); togglePlay(); }}
          onSeek={handleSeek}
          onVolumeChange={handleVolumeChange}
          onToggleMute={(e) => { e?.stopPropagation(); toggleMute(); }}
          onToggleFullscreen={(e) => { e?.stopPropagation(); toggleFullscreen(); }}
        />
      </div>
    </div>
  );
}
