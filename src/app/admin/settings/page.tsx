"use client";

import { useEffect, useState } from 'react';
import styles from '../admin.module.css';

interface Track {
  id: string;
  name: string;
  src: string;
}

interface VideoTrack {
  id: string;
  title: string;
  description: string;
  category: string;
  src: string;
}

export default function AdminSettings() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [videos, setVideos] = useState<VideoTrack[]>([]);
  const [themeAssets, setThemeAssets] = useState<Record<string, string>>({});
  const [musicStatus, setMusicStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [videoStatus, setVideoStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [assetStatus, setAssetStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [catalogStatus, setCatalogStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [videoErrorMessage, setVideoErrorMessage] = useState('');
  const [assetErrorMessage, setAssetErrorMessage] = useState('');

  // Audio track states
  const [trackName, setTrackName] = useState('');
  const [sourceType, setSourceType] = useState<'file' | 'link'>('file');
  const [trackLink, setTrackLink] = useState('');
  const [trackFileBase64, setTrackFileBase64] = useState('');

  // Video track states
  const [videoTitle, setVideoTitle] = useState('');
  const [videoCategory, setVideoCategory] = useState('movie');
  const [videoDesc, setVideoDesc] = useState('');
  const [videoSourceType, setVideoSourceType] = useState<'link' | 'file'>('link');
  const [videoLink, setVideoLink] = useState('');
  const [videoFileBase64, setVideoFileBase64] = useState('');

  // Theme Asset states
  const [selectedAssetKey, setSelectedAssetKey] = useState('hero_image');
  const [assetSourceType, setAssetSourceType] = useState<'link' | 'file'>('link');
  const [assetLink, setAssetLink] = useState('');
  const [assetFileBase64, setAssetFileBase64] = useState('');

  const loadTracks = async () => {
    try {
      const res = await fetch('/api/music');
      if (res.ok) {
        const data = await res.json();
        setTracks(data);
      }
    } catch (err) {
      console.error('Failed to load playlist:', err);
    }
  };

  const loadVideos = async () => {
    try {
      const res = await fetch('/api/videos');
      if (res.ok) {
        const data = await res.json();
        setVideos(data);
      }
    } catch (err) {
      console.error('Failed to load videos:', err);
    }
  };

  const loadThemeAssets = async () => {
    try {
      const res = await fetch('/api/assets');
      if (res.ok) {
        const data = await res.json();
        setThemeAssets(data);
      }
    } catch (err) {
      console.error('Failed to load theme assets:', err);
    }
  };

  useEffect(() => {
    let active = true;
    async function loadData() {
      try {
        const [musicRes, videoRes, assetRes] = await Promise.all([
          fetch('/api/music'),
          fetch('/api/videos'),
          fetch('/api/assets')
        ]);
        if (musicRes.ok && active) {
          const musicData = await musicRes.json();
          setTracks(musicData);
        }
        if (videoRes.ok && active) {
          const videoData = await videoRes.json();
          setVideos(videoData);
        }
        if (assetRes.ok && active) {
          const assetData = await assetRes.json();
          setThemeAssets(assetData);
        }
      } catch (err) {
        console.error('Failed to load settings data:', err);
      }
    }
    loadData();
    return () => {
      active = false;
    };
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const isMp3OrAudio =
      file.name.toLowerCase().endsWith('.mp3') ||
      file.type.startsWith('audio/') ||
      !file.type;

    if (!isMp3OrAudio) {
      alert('Please upload a valid .mp3 audio file.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setTrackFileBase64(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleVideoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('video/')) {
      alert('Please upload a valid MP4 or WebM video file.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setVideoFileBase64(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleAddTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    const src = sourceType === 'file' ? trackFileBase64 : trackLink;

    if (!trackName.trim() || !src) {
      alert('Please specify the track name and source.');
      return;
    }

    setMusicStatus('loading');
    setErrorMessage('');

    try {
      const CHUNK_SIZE = 2_000_000;
      let ok = false;

      if (src.length <= 2_500_000) {
        const res = await fetch('/api/music', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: trackName, src }),
        });
        ok = res.ok;
      } else {
        const uploadId = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
        const total = Math.ceil(src.length / CHUNK_SIZE);
        ok = true;
        for (let index = 0; index < total; index++) {
          const chunk = src.slice(index * CHUNK_SIZE, (index + 1) * CHUNK_SIZE);
          const res = await fetch('/api/music', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              action: 'chunk',
              uploadId,
              index,
              total,
              name: trackName,
              chunk,
            }),
          });
          if (!res.ok) {
            ok = false;
            break;
          }
        }
      }

      if (ok) {
        setMusicStatus('success');
        setTrackName('');
        setTrackLink('');
        setTrackFileBase64('');
        const fileInput = document.getElementById('musicFileInput') as HTMLInputElement;
        if (fileInput) fileInput.value = '';

        loadTracks();
        window.dispatchEvent(new Event('glint_music_updated'));
      } else {
        setMusicStatus('error');
        setErrorMessage('Server failed to save the track.');
      }
    } catch (err) {
      console.error(err);
      setMusicStatus('error');
      setErrorMessage('Upload request failed.');
    }
  };

  const handleDeleteTrack = async (id: string) => {
    if (tracks.length <= 1) {
      alert('Cannot delete the last track. Keep at least one song in the playlist.');
      return;
    }

    if (!confirm('Are you sure you want to delete this track?')) {
      return;
    }

    try {
      const res = await fetch(`/api/music?id=${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        loadTracks();
        window.dispatchEvent(new Event('glint_music_updated'));
      } else {
        alert('Failed to delete the music track.');
      }
    } catch (err) {
      console.error(err);
      alert('Error connecting to Server.');
    }
  };

  const handleAddVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    const src = videoSourceType === 'file' ? videoFileBase64 : videoLink;

    if (!videoTitle.trim() || !src) {
      alert('Please specify the video title and source.');
      return;
    }

    setVideoStatus('loading');
    setVideoErrorMessage('');

    try {
      const res = await fetch('/api/videos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: videoTitle,
          description: videoDesc,
          category: videoCategory,
          src
        }),
      });

      if (res.ok) {
        setVideoStatus('success');
        setVideoTitle('');
        setVideoDesc('');
        setVideoLink('');
        setVideoFileBase64('');
        loadVideos();
      } else {
        setVideoStatus('error');
        setVideoErrorMessage('Server failed to save video.');
      }
    } catch (err) {
      console.error(err);
      setVideoStatus('error');
      setVideoErrorMessage('Upload request failed.');
    }
  };

  const handleDeleteVideo = async (id: string) => {
    if (!confirm('Are you sure you want to delete this video?')) {
      return;
    }

    try {
      const res = await fetch(`/api/videos?id=${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        loadVideos();
      } else {
        alert('Failed to delete the video.');
      }
    } catch (err) {
      console.error(err);
      alert('Error connecting to Server.');
    }
  };

  const handleResetCatalog = async () => {
    if (!confirm('WARNING: This will delete all current products and restore the original catalog from scratch. Are you sure?')) {
      return;
    }

    setCatalogStatus('loading');
    
    try {
      const res = await fetch('/api/products/reset', {
        method: 'POST',
      });

      if (res.ok) {
        setCatalogStatus('success');
        setTimeout(() => {
          window.location.reload();
        }, 1500);
      } else {
        setCatalogStatus('error');
      }
    } catch (err) {
      console.error(err);
      setCatalogStatus('error');
    }
  };

  const handleAssetFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please upload a valid image file (PNG, JPEG, WebP, SVG).');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setAssetFileBase64(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleUpdateAsset = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = assetSourceType === 'file' ? assetFileBase64 : assetLink;

    if (!selectedAssetKey || !data) {
      alert('Please select an asset key and provide an image source.');
      return;
    }

    setAssetStatus('loading');
    setAssetErrorMessage('');

    try {
      const res = await fetch('/api/assets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: selectedAssetKey, data }),
      });

      if (res.ok) {
        setAssetStatus('success');
        setAssetLink('');
        setAssetFileBase64('');
        const fileInput = document.getElementById('assetFileInput') as HTMLInputElement;
        if (fileInput) fileInput.value = '';
        loadThemeAssets();
      } else {
        setAssetStatus('error');
        setAssetErrorMessage('Server failed to update the theme asset.');
      }
    } catch (err) {
      console.error(err);
      setAssetStatus('error');
      setAssetErrorMessage('Upload request failed.');
    }
  };

  const THEME_ASSET_OPTIONS = [
    { key: 'hero_image', label: '🌟 Homepage Hero Widescreen Banner' },
    { key: 'main_page_1', label: '💎 Primary Collection 1 (Shop Glint)' },
    { key: 'main_page_2', label: '👕 Primary Collection 2 (Glint Apparel)' },
    { key: 'main_page_3', label: '✨ Primary Collection 3 (Glint Essentials)' },
    { key: 'main_page_4', label: '🔥 Secondary Collection 1 (Most Wanted)' },
    { key: 'main_page_5', label: '⚡ Secondary Collection 2 (Flash Sale)' },
    { key: 'bg_cuban', label: '👑 Members Club VIP Background' },
    { key: 'bg_about', label: '📖 About Story Page Hero Banner' },
  ];

  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>Store Settings & Database Media</h1>
      </header>

      {/* THEME ASSETS & STORE BANNERS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', margin: '20px 0 40px' }}>
        <div style={{ border: '1px solid #111', borderRadius: '6px', padding: '24px', backgroundColor: '#050505', display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '12px', letterSpacing: '1px' }}>🖼️ STORE BANNERS & ASSETS (MONGODB)</h2>
          <p style={{ fontSize: '13px', color: '#888', marginBottom: '20px', lineHeight: '1.5' }}>
            Live theme images and storefront hero banners saved in MongoDB.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '12px', flex: 1, maxHeight: '360px', overflowY: 'auto', paddingRight: '4px' }}>
            {THEME_ASSET_OPTIONS.map((item) => {
              const currentSrc = themeAssets[item.key] || '';
              return (
                <div 
                  key={item.key}
                  style={{
                    backgroundColor: '#111',
                    border: selectedAssetKey === item.key ? '1px solid #d4af37' : '1px solid #222',
                    borderRadius: '4px',
                    padding: '8px',
                    display: 'flex',
                    flexDirection: 'column',
                    cursor: 'pointer'
                  }}
                  onClick={() => setSelectedAssetKey(item.key)}
                >
                  <div style={{ height: '70px', width: '100%', position: 'relative', overflow: 'hidden', borderRadius: '2px', backgroundColor: '#000', marginBottom: '6px' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src={currentSrc || 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iNzAiPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiMxMTEiLz48L3N2Zz4='} 
                      alt={item.label}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                    />
                  </div>
                  <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {item.key}
                  </span>
                  <span style={{ fontSize: '9px', color: '#888' }}>
                    Click to edit
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ border: '1px solid #111', borderRadius: '6px', padding: '24px', backgroundColor: '#050505' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '12px', letterSpacing: '1px' }}>➕ UPDATE BANNER / ASSET</h2>
          <p style={{ fontSize: '13px', color: '#888', marginBottom: '20px', lineHeight: '1.5' }}>
            Upload or link a new image to save directly into MongoDB for the selected banner slot.
          </p>

          <form onSubmit={handleUpdateAsset} className={styles.modalForm}>
            <div className={styles.formGroup}>
              <label>SELECT BANNER SLOT</label>
              <select 
                value={selectedAssetKey}
                onChange={e => setSelectedAssetKey(e.target.value)}
              >
                {THEME_ASSET_OPTIONS.map(opt => (
                  <option key={opt.key} value={opt.key}>{opt.label}</option>
                ))}
              </select>
            </div>

            <div className={styles.formGroup}>
              <label>SOURCE TYPE</label>
              <select 
                value={assetSourceType}
                onChange={e => setAssetSourceType(e.target.value as 'link' | 'file')}
              >
                <option value="link">Direct Image URL (CDN / HTTPS)</option>
                <option value="file">Local Image File Upload (Base64)</option>
              </select>
            </div>

            {assetSourceType === 'link' ? (
              <div className={styles.formGroup}>
                <label>IMAGE URL</label>
                <input 
                  type="url" 
                  placeholder="https://images.unsplash.com/..." 
                  value={assetLink}
                  onChange={e => setAssetLink(e.target.value)}
                  required={assetSourceType === 'link'}
                />
              </div>
            ) : (
              <div className={styles.formGroup}>
                <label>UPLOAD IMAGE FILE</label>
                <input 
                  id="assetFileInput"
                  type="file" 
                  accept="image/*" 
                  onChange={handleAssetFileChange}
                  required={assetSourceType === 'file'}
                  style={{ border: 'none', padding: '8px 0', background: 'transparent' }}
                />
              </div>
            )}

            {(assetLink || assetFileBase64 || themeAssets[selectedAssetKey]) && (
              <div style={{ margin: '10px 0', padding: '10px', backgroundColor: '#111', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '60px', height: '40px', position: 'relative', overflow: 'hidden', borderRadius: '2px', backgroundColor: '#000' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={assetFileBase64 || assetLink || themeAssets[selectedAssetKey]} 
                    alt="Preview" 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  />
                </div>
                <div style={{ fontSize: '11px', color: '#aaa' }}>
                  Live Preview ({selectedAssetKey})
                </div>
              </div>
            )}

            <button type="submit" className={styles.submitBtn} disabled={assetStatus === 'loading'}>
              {assetStatus === 'loading' ? 'SAVING ASSET...' : 'SAVE ASSET TO DATABASE'}
            </button>
          </form>

          {assetStatus === 'success' && (
            <div style={{ fontSize: '12px', color: '#00ffa3', marginTop: '15px', fontWeight: 'bold' }}>
              ✅ Banner updated in database!
            </div>
          )}

          {assetStatus === 'error' && (
            <div style={{ fontSize: '12px', color: '#ff4444', marginTop: '15px', fontWeight: 'bold' }}>
              ❌ Error: {assetErrorMessage}
            </div>
          )}
        </div>
      </div>

      {/* VIDEO MANAGEMENT */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', margin: '20px 0 40px' }}>
        <div style={{ border: '1px solid #111', borderRadius: '6px', padding: '24px', backgroundColor: '#050505', display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '12px', letterSpacing: '1px' }}>🎬 BRAND VIDEOS (MONGODB)</h2>
          <p style={{ fontSize: '13px', color: '#888', marginBottom: '20px', lineHeight: '1.5' }}>
            Videos configured in database for &quot;The Movie So Far&quot; and storefront brand features.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1, maxHeight: '360px', overflowY: 'auto', paddingRight: '4px' }}>
            {videos.map((vid, idx) => (
              <div 
                key={vid.id} 
                style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  padding: '12px 16px', 
                  backgroundColor: '#111', 
                  border: '1px solid #222', 
                  borderRadius: '4px' 
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', overflow: 'hidden' }}>
                  <span style={{ fontSize: '13px', fontWeight: 'bold', color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '200px' }}>
                    {idx + 1}. {vid.title}
                  </span>
                  <span style={{ fontSize: '10px', color: '#d4af37' }}>
                    Category: {vid.category.toUpperCase()}
                  </span>
                </div>
                <button 
                  onClick={() => handleDeleteVideo(vid.id)}
                  className={styles.deleteBtn}
                  style={{ padding: '4px 10px', fontSize: '10px', cursor: 'pointer' }}
                >
                  Delete
                </button>
              </div>
            ))}
            {videos.length === 0 && (
              <div style={{ color: '#555', fontStyle: 'italic', fontSize: '12px', padding: '40px 0', textAlign: 'center' }}>
                Loading videos...
              </div>
            )}
          </div>
        </div>

        <div style={{ border: '1px solid #111', borderRadius: '6px', padding: '24px', backgroundColor: '#050505' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '12px', letterSpacing: '1px' }}>➕ ADD NEW VIDEO</h2>
          <p style={{ fontSize: '13px', color: '#888', marginBottom: '20px', lineHeight: '1.5' }}>
            Add video streams to MongoDB. Supports direct MP4/WebM URL streaming or local file uploads.
          </p>

          <form onSubmit={handleAddVideo} className={styles.modalForm}>
            <div className={styles.formGroup}>
              <label>VIDEO TITLE</label>
              <input 
                type="text" 
                placeholder="e.g. GLINT VISION 2.0" 
                value={videoTitle}
                onChange={e => setVideoTitle(e.target.value)}
                required 
              />
            </div>

            <div className={styles.formGroup}>
              <label>CATEGORY</label>
              <select 
                value={videoCategory}
                onChange={e => setVideoCategory(e.target.value)}
              >
                <option value="movie">Movie / Brand Feature</option>
                <option value="hero">Hero Background Video</option>
                <option value="promo">Promotional Clip</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label>DESCRIPTION</label>
              <input 
                type="text" 
                placeholder="Short video description..." 
                value={videoDesc}
                onChange={e => setVideoDesc(e.target.value)}
              />
            </div>

            <div className={styles.formGroup}>
              <label>SOURCE TYPE</label>
              <select 
                value={videoSourceType}
                onChange={e => setVideoSourceType(e.target.value as 'link' | 'file')}
              >
                <option value="link">Direct Video Link URL (.mp4 / .webm)</option>
                <option value="file">Local Video File Upload (Base64)</option>
              </select>
            </div>

            {videoSourceType === 'link' ? (
              <div className={styles.formGroup}>
                <label>VIDEO URL</label>
                <input 
                  type="url" 
                  placeholder="https://example.com/video.mp4" 
                  value={videoLink}
                  onChange={e => setVideoLink(e.target.value)}
                  required={videoSourceType === 'link'}
                />
              </div>
            ) : (
              <div className={styles.formGroup}>
                <label>UPLOAD VIDEO FILE</label>
                <input 
                  type="file" 
                  accept="video/mp4,video/webm" 
                  onChange={handleVideoFileChange}
                  required={videoSourceType === 'file'}
                  style={{ border: 'none', padding: '8px 0', background: 'transparent' }}
                />
              </div>
            )}

            <button type="submit" className={styles.submitBtn} disabled={videoStatus === 'loading'}>
              {videoStatus === 'loading' ? 'SAVING VIDEO...' : 'SAVE VIDEO TO DATABASE'}
            </button>
          </form>

          {videoStatus === 'success' && (
            <div style={{ fontSize: '12px', color: '#00ffa3', marginTop: '15px', fontWeight: 'bold' }}>
              ✅ Video added successfully!
            </div>
          )}

          {videoStatus === 'error' && (
            <div style={{ fontSize: '12px', color: '#ff4444', marginTop: '15px', fontWeight: 'bold' }}>
              ❌ Error: {videoErrorMessage}
            </div>
          )}
        </div>
      </div>

      {/* AUDIO TRACKS MANAGEMENT */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', margin: '20px 0 40px' }}>
        
        <div style={{ border: '1px solid #111', borderRadius: '6px', padding: '24px', backgroundColor: '#050505', display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '12px', letterSpacing: '1px' }}>🎵 CURRENT PLAYLIST (MONGODB)</h2>
          <p style={{ fontSize: '13px', color: '#888', marginBottom: '20px', lineHeight: '1.5' }}>
            Browse and manage all audio tracks loaded dynamically from MongoDB.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1, maxHeight: '360px', overflowY: 'auto', paddingRight: '4px' }}>
            {tracks.map((track, idx) => {
              const isBase64 = track.src ? track.src.startsWith('data:') : false;
              return (
                <div 
                  key={track.id} 
                  style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center', 
                    padding: '12px 16px', 
                    backgroundColor: '#111', 
                    border: '1px solid #222', 
                    borderRadius: '4px' 
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', overflow: 'hidden' }}>
                    <span style={{ fontSize: '13px', fontWeight: 'bold', color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '200px' }}>
                      {idx + 1}. {track.name}
                    </span>
                    <span style={{ fontSize: '10px', color: '#666' }}>
                      Source: {isBase64 ? 'Database Upload (Base64)' : 'External Audio URL / Stream'}
                    </span>
                  </div>
                  <button 
                    onClick={() => handleDeleteTrack(track.id)}
                    className={styles.deleteBtn}
                    style={{ padding: '4px 10px', fontSize: '10px', cursor: 'pointer' }}
                  >
                    Delete
                  </button>
                </div>
              );
            })}
            {tracks.length === 0 && (
              <div style={{ color: '#555', fontStyle: 'italic', fontSize: '12px', padding: '40px 0', textAlign: 'center' }}>
                Loading tracks...
              </div>
            )}
          </div>
        </div>

        <div style={{ border: '1px solid #111', borderRadius: '6px', padding: '24px', backgroundColor: '#050505' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '12px', letterSpacing: '1px' }}>➕ ADD NEW AUDIO TRACK</h2>
          <p style={{ fontSize: '13px', color: '#888', marginBottom: '20px', lineHeight: '1.5' }}>
            Inject new background audio to the playlist. Supports local MP3 file uploads or direct streaming URL links.
          </p>

          <form onSubmit={handleAddTrack} className={styles.modalForm}>
            <div className={styles.formGroup}>
              <label>TRACK NAME</label>
              <input 
                type="text" 
                placeholder="e.g. Glint Autumn Beats" 
                value={trackName}
                onChange={e => setTrackName(e.target.value)}
                required 
              />
            </div>

            <div className={styles.formGroup}>
              <label>SOURCE TYPE</label>
              <select 
                value={sourceType}
                onChange={e => setSourceType(e.target.value as 'file' | 'link')}
              >
                <option value="file">Local MP3 File Upload (Base64)</option>
                <option value="link">Direct Audio Link URL (.mp3)</option>
              </select>
            </div>

            {sourceType === 'file' ? (
              <div className={styles.formGroup}>
                <label>UPLOAD MP3 FILE</label>
                <input 
                  id="musicFileInput"
                  type="file" 
                  accept=".mp3,audio/mpeg,audio/mp3,audio/*" 
                  onChange={handleFileChange}
                  required={sourceType === 'file'}
                  style={{ border: 'none', padding: '8px 0', background: 'transparent' }}
                />
              </div>
            ) : (
              <div className={styles.formGroup}>
                <label>AUDIO LINK URL</label>
                <input 
                  type="url" 
                  placeholder="https://example.com/song.mp3" 
                  value={trackLink}
                  onChange={e => setTrackLink(e.target.value)}
                  required={sourceType === 'link'}
                />
              </div>
            )}

            <button type="submit" className={styles.submitBtn} disabled={musicStatus === 'loading'}>
              {musicStatus === 'loading' ? 'ADDING TRACK...' : 'SAVE TRACK TO PLAYLIST'}
            </button>
          </form>

          {musicStatus === 'success' && (
            <div style={{ fontSize: '12px', color: '#00ffa3', marginTop: '15px', fontWeight: 'bold' }}>
              ✅ Track added to playlist successfully!
            </div>
          )}

          {musicStatus === 'error' && (
            <div style={{ fontSize: '12px', color: '#ff4444', marginTop: '15px', fontWeight: 'bold' }}>
              ❌ Error: {errorMessage}
            </div>
          )}
        </div>
      </div>

      {/* DATABASE CATALOG RESET */}
      <section style={{ maxWidth: '600px', margin: '20px 0' }}>
        <div style={{ border: '1px solid #111', borderRadius: '6px', padding: '24px', backgroundColor: '#050505' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '12px', letterSpacing: '1px' }}>🗄️ CATALOG DATABASE RESET</h2>
          <p style={{ fontSize: '13px', color: '#888', marginBottom: '20px', lineHeight: '1.5' }}>
            Clears all customized additions, category structures, and deletions, and restores the seeded demo catalog items directly to MongoDB.
          </p>

          <button 
            className={styles.deleteBtn}
            onClick={handleResetCatalog}
            disabled={catalogStatus === 'loading'}
            style={{ 
              borderColor: '#ff4444', 
              color: '#ff4444', 
              padding: '12px 24px', 
              fontSize: '12px', 
              fontWeight: 'bold',
              letterSpacing: '1px',
              cursor: catalogStatus === 'loading' ? 'not-allowed' : 'pointer'
            }}
          >
            {catalogStatus === 'loading' ? 'RESETTING CATALOG...' : 'RESET TO SEEDED CATALOG'}
          </button>

          {catalogStatus === 'success' && (
            <div style={{ fontSize: '12px', color: '#00ffa3', marginTop: '15px', fontWeight: 'bold' }}>
              ✅ Catalog reset successful! Reloading store records...
            </div>
          )}

          {catalogStatus === 'error' && (
            <div style={{ fontSize: '12px', color: '#ff4444', marginTop: '15px', fontWeight: 'bold' }}>
              ❌ Failed to reset catalog. Verify MongoDB connection settings in .env.
            </div>
          )}
        </div>
      </section>
    </>
  );
}
