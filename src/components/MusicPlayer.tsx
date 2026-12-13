"use client";

import { useState, useRef, useEffect } from 'react';
import styles from './MusicPlayer.module.css';
import LiquidGlassSurface from './LiquidGlassSurface';

interface Track {
  id: string;
  name: string;
  src: string;
}

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [tracks, setTracks] = useState<Track[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const connectedAudioElRef = useRef<HTMLAudioElement | null>(null);

  const ensureAudioTuningChain = () => {
    const audioEl = audioRef.current;
    if (!audioEl || typeof window === 'undefined') return;

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) {
        audioEl.volume = 0.75;
        return;
      }

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;

      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      if (connectedAudioElRef.current === audioEl) return;

      const source = ctx.createMediaElementSource(audioEl);

      // Cut sub-bass rumble (<85Hz) that distorts mobile/laptop speakers
      const highpass = ctx.createBiquadFilter();
      highpass.type = 'highpass';
      highpass.frequency.value = 85;
      highpass.Q.value = 0.7;

      // Tame heavy bass (-6dB below 150Hz) so vocals & melody stay clear
      const lowShelf = ctx.createBiquadFilter();
      lowShelf.type = 'lowshelf';
      lowShelf.frequency.value = 150;
      lowShelf.gain.value = -6;

      // Boost vocal presence (+3.5dB around 2.6kHz)
      const presence = ctx.createBiquadFilter();
      presence.type = 'peaking';
      presence.frequency.value = 2600;
      presence.Q.value = 0.9;
      presence.gain.value = 3.5;

      // Gentle treble clarity (+1.5dB above 8.5kHz)
      const highShelf = ctx.createBiquadFilter();
      highShelf.type = 'highshelf';
      highShelf.frequency.value = 8500;
      highShelf.gain.value = 1.5;

      // Prevent clipping on loud bass peaks
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -16;
      compressor.knee.value = 12;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.004;
      compressor.release.value = 0.15;

      const masterGain = ctx.createGain();
      masterGain.gain.value = 0.78;

      source
        .connect(highpass)
        .connect(lowShelf)
        .connect(presence)
        .connect(highShelf)
        .connect(compressor)
        .connect(masterGain)
        .connect(ctx.destination);

      connectedAudioElRef.current = audioEl;
    } catch (err) {
      console.warn('Web Audio tuning fallback:', err);
      audioEl.volume = 0.75;
    }
  };

  useEffect(() => {
    let active = true;
    async function loadMusic() {
      try {
        const res = await fetch('/api/music');
        if (res.ok && active) {
          const data = await res.json();
          setTracks(data);
        }
      } catch (err) {
        console.error("Failed to load music from db:", err);
      }
    }
    loadMusic();

    const handleUpdate = () => {
      loadMusic();
    };

    window.addEventListener('glint_music_updated', handleUpdate);
    return () => {
      active = false;
      window.removeEventListener('glint_music_updated', handleUpdate);
    };
  }, []);

  const currentTrack = tracks[currentIndex];

  useEffect(() => {
    if (audioRef.current && currentTrack) {
      if (isPlaying) {
        ensureAudioTuningChain();
        audioRef.current.play().catch(e => console.log("Audio play blocked", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrack]);

  const handleNext = () => {
    if (tracks.length === 0) return;
    ensureAudioTuningChain();
    setCurrentIndex(prev => (prev + 1) % tracks.length);
  };

  const handlePrev = () => {
    if (tracks.length === 0) return;
    ensureAudioTuningChain();
    setCurrentIndex(prev => (prev - 1 + tracks.length) % tracks.length);
  };

  return (
    <div className={styles.playerContainer}>
      <LiquidGlassSurface
        cornerRadius={999}
        padding="6px 10px"
        displacementScale={48}
        blurAmount={0.09}
        saturation={145}
        elasticity={0.22}
        overLight={true}
        className={styles.glassPill}
      >
        <div className={styles.controlsRow}>
          {tracks.length > 1 && (
            <button
              className={styles.skipBtn}
              onClick={handlePrev}
              title="Previous Track"
              aria-label="Previous Track"
            >
              <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 6h2v12H6zm3.5 6L19 18V6z" />
              </svg>
            </button>
          )}

          <button
            className={`${styles.musicBtn} ${isPlaying ? styles.playing : ''}`}
            onClick={() => {
              ensureAudioTuningChain();
              setIsPlaying(!isPlaying);
            }}
            title={isPlaying ? "Pause Music" : "Play Music"}
            aria-label={isPlaying ? "Pause Music" : "Play Music"}
            disabled={tracks.length === 0}
          >
            {isPlaying ? (
              <div className={styles.bars}>
                <div className={styles.bar}></div>
                <div className={styles.bar}></div>
                <div className={styles.bar}></div>
              </div>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          {tracks.length > 1 && (
            <button
              className={styles.skipBtn}
              onClick={handleNext}
              title="Next Track"
              aria-label="Next Track"
            >
              <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 18l8.5-6L6 6zm9-12h2v12h-2z" />
              </svg>
            </button>
          )}
        </div>
      </LiquidGlassSurface>

      <div className={styles.songInfo}>
        {currentTrack
          ? `Now Playing: ${currentTrack.name} (${currentIndex + 1}/${tracks.length})`
          : "Loading playlist..."
        }
      </div>

      {currentTrack && (
        <audio
          ref={audioRef}
          src={currentTrack.src}
          crossOrigin="anonymous"
          onEnded={handleNext}
          preload="auto"
        />
      )}
    </div>
  );
}
