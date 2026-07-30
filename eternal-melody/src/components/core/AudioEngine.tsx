'use client';

import { useEffect, useRef } from 'react';
import { useAppStore } from '@/store/useAppStore';

/**
 * AudioEngine — invisible component that manages the single HTMLAudioElement
 * for the site. Mount once at the top level.
 *
 * Audio source: /audio/her-song.mp3  (extracted from her-song.mp4)
 */
export default function AudioEngine() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef  = useRef<ReturnType<typeof setInterval> | null>(null);

  const {
    audioEnabled,
    audioPlaying,
    audioVolume,
    setAudioPlaying,
    setAudioDuration,
    setAudioCurrentTime,
  } = useAppStore();

  /* ── Create audio element once ─────────────────────────── */
  useEffect(() => {
    const audio = new Audio('/audio/her-song.mp3');
    audio.loop    = true;
    audio.preload = 'metadata';
    audio.volume  = audioVolume;
    audioRef.current = audio;

    const onMeta    = () => setAudioDuration(audio.duration);
    const onTime    = () => setAudioCurrentTime(audio.currentTime);
    const onEnded   = () => setAudioPlaying(false);

    audio.addEventListener('loadedmetadata', onMeta);
    audio.addEventListener('timeupdate',     onTime);
    audio.addEventListener('ended',          onEnded);

    // Seek event from MusicControls
    const onSeek = (e: Event) => {
      const time = (e as CustomEvent<number>).detail;
      audio.currentTime = time;
    };
    window.addEventListener('audio-seek', onSeek);

    return () => {
      audio.removeEventListener('loadedmetadata', onMeta);
      audio.removeEventListener('timeupdate',     onTime);
      audio.removeEventListener('ended',          onEnded);
      window.removeEventListener('audio-seek',    onSeek);
      audio.pause();
      audio.src = '';
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ── Volume sync ──────────────────────────────────────── */
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = audioVolume;
  }, [audioVolume]);

  /* ── Play / Pause ─────────────────────────────────────── */
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !audioEnabled) return;

    if (audioPlaying) {
      // Fade in
      audio.volume = 0;
      audio.play().catch(() => setAudioPlaying(false));

      let vol = 0;
      if (fadeRef.current) clearInterval(fadeRef.current);
      fadeRef.current = setInterval(() => {
        vol = Math.min(audioVolume, vol + 0.02);
        if (audio) audio.volume = vol;
        if (vol >= audioVolume && fadeRef.current) {
          clearInterval(fadeRef.current);
          fadeRef.current = null;
        }
      }, 40);
    } else {
      // Fade out
      if (fadeRef.current) clearInterval(fadeRef.current);
      let vol = audio.volume;
      fadeRef.current = setInterval(() => {
        vol = Math.max(0, vol - 0.03);
        if (audio) audio.volume = vol;
        if (vol <= 0 && fadeRef.current) {
          clearInterval(fadeRef.current);
          fadeRef.current = null;
          audio.pause();
        }
      }, 40);
    }
  }, [audioPlaying, audioEnabled, audioVolume, setAudioPlaying]);

  // Invisible — renders nothing
  return null;
}
