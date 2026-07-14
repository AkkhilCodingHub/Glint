"use client";

import { useEffect, useState } from 'react';
import styles from '../admin.module.css';

interface Track {
  id: string;
  name: string;
  src: string;
}

export default function AdminSettings() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [musicStatus, setMusicStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [catalogStatus, setCatalogStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  // Form State
  const [trackName, setTrackName] = useState('');
  const [sourceType, setSourceType] = useState<'file' | 'link'>('file');
  const [trackLink, setTrackLink] = useState('');
  const [trackFileBase64, setTrackFileBase64] = useState('');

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

  useEffect(() => {
    let active = true;
    async function loadPlaylist() {
      try {
        const res = await fetch('/api/music');
        if (res.ok && active) {
          const data = await res.json();
          setTracks(data);
        }
      } catch (err) {
        console.error('Failed to load playlist:', err);
      }
    }
    loadPlaylist();
    return () => {
      active = false;
    };
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.mp3')) {
      alert('Please upload a valid .mp3 audio file.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setTrackFileBase64(reader.result as string);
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
      const res = await fetch('/api/music', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: trackName, src }),
      });

      if (res.ok) {
        setMusicStatus('success');
        setTrackName('');
        setTrackLink('');
        setTrackFileBase64('');
        // Reset file input element if visible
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

  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>Store Settings</h1>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', margin: '20px 0 40px' }}>
        
        {/* Playlist Viewer */}
        <div style={{ border: '1px solid #111', borderRadius: '6px', padding: '24px', backgroundColor: '#050505', display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '12px', letterSpacing: '1px' }}>🎵 CURRENT PLAYLIST</h2>
          <p style={{ fontSize: '13px', color: '#888', marginBottom: '20px', lineHeight: '1.5' }}>
            Browse and manage all audio files configured for playback in the storefront player.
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
                      Source: {isBase64 ? 'Database Upload (Base64)' : 'External Audio URL Link'}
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

        {/* Add Track Form */}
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
                  accept="audio/mp3" 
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

      {/* Database Reset Settings */}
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
