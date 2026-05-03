"use client";

import { useState, useRef, useEffect } from 'react';
import styles from './MusicPlayer.module.css';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const toggleMusic = () => {
    if (!hasStarted) {
      setHasStarted(true);
      setIsPlaying(true);
      return;
    }

    const command = isPlaying ? 'pauseVideo' : 'playVideo';
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: 'command', func: command, args: [] }),
      '*'
    );
    setIsPlaying(!isPlaying);
  };

  return (
    <div className={styles.playerContainer}>
      <button 
        className={`${styles.musicBtn} ${isPlaying ? styles.playing : ''}`} 
        onClick={toggleMusic}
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
        Now Playing: GLINT VIBES
      </div>

      {hasStarted && (
        <iframe
          ref={iframeRef}
          className={styles.iframeHidden}
          src={`https://www.youtube.com/embed/N6xMg5CzJLI?enablejsapi=1&autoplay=1&loop=1&playlist=N6xMg5CzJLI&controls=0&modestbranding=1`}
          allow="autoplay; encrypted-media"
        ></iframe>
      )}
    </div>
  );
}
