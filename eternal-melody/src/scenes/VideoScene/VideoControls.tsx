'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { formatTime } from '@/lib/utils';

interface VideoControlsProps {
  isPlaying:         boolean;
  currentTime:       number;
  duration:          number;
  volume:            number;
  isMuted:           boolean;
  isFullscreen:      boolean;
  progress:          number;
  visible:           boolean;
  onTogglePlay:      (e?: React.MouseEvent) => void;
  onSeek:            (pct: number) => void;
  onVolumeChange:    (val: number) => void;
  onToggleMute:      (e?: React.MouseEvent) => void;
  onToggleFullscreen:(e?: React.MouseEvent) => void;
}

export default function VideoControls({
  isPlaying, currentTime, duration, volume, isMuted,
  isFullscreen, progress, visible,
  onTogglePlay, onSeek, onVolumeChange, onToggleMute, onToggleFullscreen,
}: VideoControlsProps) {
  const seekRef = useRef<HTMLDivElement>(null);
  const [seekHoverPct, setSeekHoverPct] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const getSeekPct = (e: React.MouseEvent) => {
    if (!seekRef.current) return 0;
    const rect = seekRef.current.getBoundingClientRect();
    return Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
  };

  const handleSeekMouseMove = (e: React.MouseEvent) => {
    setSeekHoverPct(getSeekPct(e));
    if (isDragging) onSeek(getSeekPct(e));
  };

  const handleSeekMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDragging(true);
    onSeek(getSeekPct(e));
  };

  const handleSeekMouseUp = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDragging(false);
    onSeek(getSeekPct(e));
  };

  return (
    <motion.div
      className="absolute bottom-0 left-0 right-0 z-40 px-4 pb-4 flex flex-col gap-2"
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 12 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      onClick={(e) => e.stopPropagation()}
    >
      {/* ── Seek bar ──────────────────────────────────── */}
      <div
        ref={seekRef}
        className="relative w-full group"
        style={{ height: 20, cursor: 'pointer', display: 'flex', alignItems: 'center' }}
        onMouseMove={handleSeekMouseMove}
        onMouseLeave={() => setSeekHoverPct(null)}
        onMouseDown={handleSeekMouseDown}
        onMouseUp={handleSeekMouseUp}
      >
        {/* Track */}
        <div
          className="absolute inset-x-0 rounded-full transition-all duration-150"
          style={{
            height: seekHoverPct !== null ? 5 : 3,
            background: 'rgba(255,255,255,0.15)',
            top: '50%',
            transform: 'translateY(-50%)',
          }}
        >
          {/* Buffered (visual only) */}
          <div
            className="absolute left-0 top-0 h-full rounded-full"
            style={{
              width: `${Math.min(100, progress * 100 + 15)}%`,
              background: 'rgba(255,255,255,0.15)',
            }}
          />

          {/* Played */}
          <div
            className="absolute left-0 top-0 h-full rounded-full"
            style={{
              width: `${progress * 100}%`,
              background: 'linear-gradient(90deg, #06b6d4, #6366f1)',
              boxShadow: '0 0 8px rgba(6,182,212,0.7)',
              transition: isDragging ? 'none' : 'width 0.1s linear',
            }}
          />

          {/* Hover preview */}
          {seekHoverPct !== null && (
            <div
              className="absolute top-0 h-full rounded-full pointer-events-none"
              style={{
                width: `${seekHoverPct * 100}%`,
                background: 'rgba(255,255,255,0.1)',
              }}
            />
          )}
        </div>

        {/* Thumb */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white shadow-md pointer-events-none"
          style={{ left: `calc(${progress * 100}% - 8px)` }}
          animate={{ scale: seekHoverPct !== null ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        />

        {/* Time tooltip on hover */}
        {seekHoverPct !== null && (
          <div
            className="absolute -top-8 pointer-events-none"
            style={{
              left: `clamp(16px, ${seekHoverPct * 100}%, calc(100% - 16px))`,
              transform: 'translateX(-50%)',
            }}
          >
            <div className="glass rounded px-2 py-0.5 text-white text-xs font-mono whitespace-nowrap">
              {formatTime(seekHoverPct * duration)}
            </div>
          </div>
        )}
      </div>

      {/* ── Control row ───────────────────────────────── */}
      <div className="flex items-center justify-between gap-4">

        {/* Left controls */}
        <div className="flex items-center gap-3">
          {/* Play / Pause */}
          <ControlBtn
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause' : 'Play'}
            primary
          >
            {isPlaying ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                <rect x="6"  y="4" width="4" height="16" rx="2"/>
                <rect x="14" y="4" width="4" height="16" rx="2"/>
              </svg>
            ) : (
              <svg width="14" height="16" viewBox="0 0 24 24" fill="white" style={{ marginLeft: 2 }}>
                <path d="M8 5v14l11-7z"/>
              </svg>
            )}
          </ControlBtn>

          {/* Skip back 10s */}
          <ControlBtn
            onClick={(e) => { e?.stopPropagation(); onSeek(Math.max(0, (currentTime - 10) / duration)); }}
            aria-label="Rewind 10 seconds"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="rgba(255,255,255,0.7)">
              <path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/>
            </svg>
          </ControlBtn>

          {/* Skip forward 10s */}
          <ControlBtn
            onClick={(e) => { e?.stopPropagation(); onSeek(Math.min(1, (currentTime + 10) / duration)); }}
            aria-label="Forward 10 seconds"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="rgba(255,255,255,0.7)">
              <path d="M12 5V1l5 5-5 5V7c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6h2c0 4.42-3.58 8-8 8s-8-3.58-8-8 3.58-8 8-8z"/>
            </svg>
          </ControlBtn>

          {/* Volume */}
          <div className="flex items-center gap-2">
            <ControlBtn onClick={onToggleMute} aria-label={isMuted ? 'Unmute' : 'Mute'}>
              {isMuted || volume === 0 ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="rgba(255,255,255,0.7)">
                  <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="rgba(255,255,255,0.7)">
                  <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>
                </svg>
              )}
            </ControlBtn>

            {/* Volume slider */}
            <div className="relative w-20 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.15)' }}>
              <div
                className="absolute left-0 top-0 h-full rounded-full"
                style={{
                  width: `${(isMuted ? 0 : volume) * 100}%`,
                  background: 'linear-gradient(90deg, #06b6d4, #6366f1)',
                }}
              />
              <input
                type="range" min={0} max={1} step={0.02}
                value={isMuted ? 0 : volume}
                onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                onClick={(e) => e.stopPropagation()}
                className="absolute inset-0 w-full opacity-0 cursor-pointer"
                aria-label="Video volume"
              />
            </div>
          </div>

          {/* Time display */}
          <span className="text-white/50 text-xs font-mono hidden sm:block">
            {formatTime(currentTime)} / {duration > 0 ? formatTime(duration) : '--:--'}
          </span>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          {/* Fullscreen */}
          <ControlBtn onClick={onToggleFullscreen} aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}>
            {isFullscreen ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="rgba(255,255,255,0.7)">
                <path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/>
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="rgba(255,255,255,0.7)">
                <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/>
              </svg>
            )}
          </ControlBtn>
        </div>
      </div>
    </motion.div>
  );
}

function ControlBtn({
  children,
  onClick,
  primary = false,
  'aria-label': ariaLabel,
}: {
  children: React.ReactNode;
  onClick?: (e?: React.MouseEvent) => void;
  primary?: boolean;
  'aria-label'?: string;
}) {
  return (
    <motion.button
      className="flex items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 flex-shrink-0"
      style={{
        width:  primary ? 40 : 32,
        height: primary ? 40 : 32,
        background: primary
          ? 'linear-gradient(135deg, #06b6d4, #6366f1)'
          : 'rgba(255,255,255,0.08)',
        border: primary ? 'none' : '1px solid rgba(255,255,255,0.1)',
        boxShadow: primary ? '0 0 16px rgba(6,182,212,0.4)' : 'none',
      }}
      onClick={onClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label={ariaLabel}
    >
      {children}
    </motion.button>
  );
}
