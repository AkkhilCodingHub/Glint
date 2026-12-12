"use client";

import { useEffect, useState, useRef } from 'react';
import styles from './movie.module.css';

interface VideoItem {
  id: string;
  title: string;
  description: string;
  category: string;
  thumbnail: string;
  duration: string;
  src: string;
}

export default function MoviePage() {
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [loading, setLoading] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    async function loadVideos() {
      try {
        const res = await fetch('/api/videos');
        if (res.ok) {
          const data: VideoItem[] = await res.json();
          setVideos(data);
          if (data.length > 0) {
            setSelectedVideo(data[0]);
          }
        }
      } catch (err) {
        console.error('Failed to load videos from database:', err);
      } finally {
        setLoading(false);
      }
    }
    loadVideos();
  }, []);

  const handleSelectVideo = (video: VideoItem) => {
    setSelectedVideo(video);
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(e => console.log('Autoplay blocked:', e));
    }
  };

  return (
    <div className={styles.page}>
      <div className="container">
        <header className={styles.header}>
          <span className={styles.tagline}>GLINT VISUAL ARCHIVE</span>
          <h1 className={styles.title}>THE MOVIE SO FAR</h1>
          <p className={styles.subtitle}>
            An intimate visual exploration into the craft, precision, and relentless ambition that define the Glint lifestyle.
          </p>
        </header>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#666' }}>
            Loading cinematic stream from database...
          </div>
        ) : selectedVideo ? (
          <div className={styles.videoSection}>
            <div className={styles.videoPlayerWrapper}>
              <video
                ref={videoRef}
                controls
                playsInline
                preload="metadata"
                poster={selectedVideo.thumbnail}
                className={styles.videoElement}
                src={selectedVideo.src}
              >
                Your browser does not support the video tag.
              </video>
            </div>

            <div className={styles.videoMeta}>
              <div className={styles.metaInfo}>
                <h2>{selectedVideo.title}</h2>
                <p>{selectedVideo.description}</p>
              </div>
              <span className={styles.badge}>{selectedVideo.category.toUpperCase()}</span>
            </div>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '40px', color: '#888' }}>
            No video features currently configured in database.
          </div>
        )}

        {videos.length > 1 && (
          <div className={styles.playlistSection}>
            <h2 className={styles.playlistTitle}>MORE FROM THE VAULT</h2>
            <div className={styles.videoGrid}>
              {videos.map((vid) => (
                <div
                  key={vid.id}
                  className={`${styles.videoCard} ${selectedVideo?.id === vid.id ? styles.videoCardActive : ''}`}
                  onClick={() => handleSelectVideo(vid)}
                >
                  <span className={styles.cardTitle}>{vid.title}</span>
                  <p className={styles.cardDesc}>{vid.description}</p>
                  <span className={styles.cardDuration}>{vid.duration || '0:30'}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
