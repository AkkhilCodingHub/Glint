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
        audioRef.current.play().catch(e => console.log("Audio play blocked", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrack]);

  const handleNext = () => {
    if (tracks.length === 0) return;
    setCurrentIndex(prev => (prev + 1) % tracks.length);
  };

  const handlePrev = () => {
    if (tracks.length === 0) return;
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
            onClick={() => setIsPlaying(!isPlaying)}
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
          onEnded={handleNext}
          preload="auto"
        />
      )}
    </div>
  );
}
