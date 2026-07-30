'use client';

import { useEffect, useRef, useCallback } from 'react';
import { useAppStore } from '@/store/useAppStore';

export function useAudio(src: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const contextRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const dataArrayRef = useRef<Uint8Array <ArrayBuffer> | null>(null);

  const {
    audioVolume,
    audioPlaying,
    setAudioPlaying,
    setAudioDuration,
    setAudioCurrentTime,
  } = useAppStore();

  // Initialize
  useEffect(() => {
    if (!src || typeof window === 'undefined') return;
    const audio = new Audio(src);
    audio.loop = true;
    audio.preload = 'metadata';
    audio.crossOrigin = 'anonymous';
    audioRef.current = audio;

    const onLoaded = () => setAudioDuration(audio.duration);
    const onTimeUpdate = () => setAudioCurrentTime(audio.currentTime);
    const onEnded = () => setAudioPlaying(false);

    audio.addEventListener('loadedmetadata', onLoaded);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.removeEventListener('loadedmetadata', onLoaded);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('ended', onEnded);
      audio.pause();
      audio.src = '';
      contextRef.current?.close();
    };
  }, [src, setAudioDuration, setAudioPlaying, setAudioCurrentTime]);

  // Volume sync
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = audioVolume;
  }, [audioVolume]);

  // Play / pause sync
  useEffect(() => {
    if (!audioRef.current) return;
    if (audioPlaying) {
      audioRef.current.play().catch(() => {});
      initAnalyser();
    } else {
      audioRef.current.pause();
    }
  }, [audioPlaying]);

  const initAnalyser = useCallback(() => {
    if (analyserRef.current || !audioRef.current) return;
    try {
      const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      contextRef.current = ctx;
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyserRef.current = analyser;
      const bufferLength = analyser.frequencyBinCount;
      dataArrayRef.current = new Uint8Array(bufferLength);
      const source = ctx.createMediaElementSource(audioRef.current);
      sourceRef.current = source;
      source.connect(analyser);
      analyser.connect(ctx.destination);
    } catch {
      // AudioContext not available
    }
  }, []);

  const play = useCallback(() => {
    setAudioPlaying(true);
  }, [setAudioPlaying]);

  const pause = useCallback(() => {
    setAudioPlaying(false);
  }, [setAudioPlaying]);

  const toggle = useCallback(() => {
    setAudioPlaying(!audioPlaying);
  }, [audioPlaying, setAudioPlaying]);

  const seek = useCallback((time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  }, []);

 const getFrequencyData = useCallback((): Uint8Array<ArrayBuffer> | null => {
  if (!analyserRef.current || !dataArrayRef.current) return null;
  analyserRef.current.getByteFrequencyData(dataArrayRef.current);
  return dataArrayRef.current;
}, []);

const getWaveformData = useCallback((): Uint8Array<ArrayBuffer> | null => {
  if (!analyserRef.current || !dataArrayRef.current) return null;
  analyserRef.current.getByteTimeDomainData(dataArrayRef.current);
  return dataArrayRef.current;
}, []);

  return {
    audioRef,
    analyserRef,
    play,
    pause,
    toggle,
    seek,
    getFrequencyData,
    getWaveformData,
  };
}
