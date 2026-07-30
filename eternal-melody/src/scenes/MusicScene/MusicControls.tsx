'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { formatTime } from '@/lib/utils';

export default function MusicControls() {
  const {
    audioPlaying,
    setAudioPlaying,
    audioVolume,
    setAudioVolume,
    audioDuration,
    audioCurrentTime,
  } = useAppStore();

  const [isDraggingSeek, setIsDraggingSeek] = useState(false);
  const [seekValue, setSeekValue] = useState(0);
  const seekRef = useRef<HTMLDivElement>(null);

  const progress = audioDuration > 0 ? (audioCurrentTime / audioDuration) * 100 : 0;
  const displayProgress = isDraggingSeek ? seekValue : progress;

  /* ── Seek interaction ─────────────────────────────── */
  const handleSeekClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!seekRef.current) return;
    const rect = seekRef.current.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    // Dispatch seek to audio
    window.dispatchEvent(new CustomEvent('audio-seek', { detail: p * audioDuration }));
  };

  /* ── Volume wheel ─────────────────────────────────── */
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAudioVolume(parseFloat(e.target.value));
  };

  return (
    <div className="flex flex-col gap-5 w-full">

      {/* ── Seek bar ──────────────────────────────────── */}
      <div className="flex flex-col gap-1.5">
        <div
          ref={seekRef}
          className="relative w-full h-1 rounded-full cursor-pointer group"
          style={{ background: 'rgba(255,255,255,0.1)' }}
          onClick={handleSeekClick}
        >
          {/* Filled track */}
          <motion.div
            className="absolute left-0 top-0 h-full rounded-full"
            style={{
              width: `${displayProgress}%`,
              background: 'linear-gradient(90deg, #7c3aed, #ec4899)',
              boxShadow: '0 0 8px rgba(236,72,153,0.6)',
            }}
          />
          {/* Thumb */}
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ left: `calc(${displayProgress}% - 6px)` }}
          />
          {/* Waveform preview dots */}
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="absolute top-1/2 -translate-y-1/2 w-px rounded-full"
              style={{
                left: `${(i / 29) * 100}%`,
                height: 2 + Math.sin(i * 0.8) * 4 + 4,
                background:
                  (i / 29) * 100 <= displayProgress
                    ? 'rgba(255,255,255,0.3)'
                    : 'rgba(255,255,255,0.08)',
                transform: 'translateY(-50%)',
              }}
            />
          ))}
        </div>

        {/* Time display */}
        <div className="flex justify-between text-white/30 text-xs font-mono">
          <span>{formatTime(audioCurrentTime)}</span>
          <span>{audioDuration > 0 ? formatTime(audioDuration) : '--:--'}</span>
        </div>
      </div>

      {/* ── Playback controls ─────────────────────────── */}
      <div className="flex items-center justify-center gap-6">
        {/* Rewind */}
        <ControlButton
          onClick={() =>
            window.dispatchEvent(new CustomEvent('audio-seek', { detail: Math.max(0, audioCurrentTime - 10) }))
          }
          aria-label="Rewind 10 seconds"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="white" opacity="0.7">
            <path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/>
            <text x="9" y="15" fontSize="8" fill="white" fontFamily="monospace">10</text>
          </svg>
        </ControlButton>

        {/* Play / Pause (large) */}
        <motion.button
          className="relative flex items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
          style={{
            width: 64,
            height: 64,
            background: 'linear-gradient(135deg, #7c3aed, #ec4899)',
            boxShadow: audioPlaying
              ? '0 0 30px rgba(236,72,153,0.7), 0 0 60px rgba(124,58,237,0.3)'
              : '0 8px 30px rgba(0,0,0,0.5)',
          }}
          onClick={() => setAudioPlaying(!audioPlaying)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          aria-label={audioPlaying ? 'Pause' : 'Play'}
        >
          {/* Ripple on play */}
          {audioPlaying && (
            <motion.div
              className="absolute inset-0 rounded-full border border-pink-400/40"
              animate={{ scale: [1, 1.6, 1], opacity: [0.4, 0, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          )}

          {audioPlaying ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
              <rect x="6" y="4"  width="4" height="16" rx="2" />
              <rect x="14" y="4" width="4" height="16" rx="2" />
            </svg>
          ) : (
            <svg width="20" height="22" viewBox="0 0 24 24" fill="white"
              style={{ marginLeft: 3 }}>
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </motion.button>

        {/* Forward */}
        <ControlButton
          onClick={() =>
            window.dispatchEvent(new CustomEvent('audio-seek', { detail: Math.min(audioDuration, audioCurrentTime + 10) }))
          }
          aria-label="Forward 10 seconds"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="white" opacity="0.7">
            <path d="M12 5V1l5 5-5 5V7c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6h2c0 4.42-3.58 8-8 8s-8-3.58-8-8 3.58-8 8-8z"/>
            <text x="9" y="15" fontSize="8" fill="white" fontFamily="monospace">10</text>
          </svg>
        </ControlButton>
      </div>

      {/* ── Volume ────────────────────────────────────── */}
      <div className="flex items-center gap-3">
        <motion.button
          onClick={() => setAudioVolume(audioVolume === 0 ? 0.7 : 0)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Toggle mute"
          className="text-white/50 hover:text-white/80 transition-colors flex-shrink-0"
        >
          {audioVolume === 0 ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
            </svg>
          ) : audioVolume < 0.5 ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z"/>
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
            </svg>
          )}
        </motion.button>

        {/* Volume track */}
        <div className="relative flex-1 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.1)' }}>
          <div
            className="absolute left-0 top-0 h-full rounded-full"
            style={{
              width: `${audioVolume * 100}%`,
              background: 'linear-gradient(90deg, #7c3aed, #a78bfa)',
            }}
          />
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={audioVolume}
            onChange={handleVolumeChange}
            className="absolute inset-0 w-full opacity-0 cursor-pointer"
            aria-label="Volume"
          />
        </div>

        <span className="text-white/30 text-xs font-mono w-8 text-right">
          {Math.round(audioVolume * 100)}
        </span>
      </div>
    </div>
  );
}

function ControlButton({
  children,
  onClick,
  'aria-label': ariaLabel,
}: {
  children: React.ReactNode;
  onClick: () => void;
  'aria-label'?: string;
}) {
  return (
    <motion.button
      className="w-10 h-10 rounded-full flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
      style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}
      onClick={onClick}
      whileHover={{ scale: 1.1, background: 'rgba(255,255,255,0.1)' }}
      whileTap={{ scale: 0.9 }}
      aria-label={ariaLabel}
    >
      {children}
    </motion.button>
  );
}
