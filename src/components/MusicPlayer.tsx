"use client";

import { useState, useRef, useEffect } from 'react';
import styles from './MusicPlayer.module.css';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Audio play blocked", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  return (
    <div className={styles.playerContainer}>
      <button 
        className={`${styles.musicBtn} ${isPlaying ? styles.playing : ''}`} 
        onClick={() => setIsPlaying(!isPlaying)}
        title={isPlaying ? "Pause Music" : "Play Music"}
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

      <div className={styles.songInfo}>
        Now Playing: GLINT VIBES (Local)
      </div>

      <audio
        ref={audioRef}
        src="/music/background.mp3"
        loop
        preload="auto"
      />
    </div>
  );
}
