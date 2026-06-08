// MusicPlayer.jsx — Floating glass music + ambient sound controller
//
// Handles two audio tracks:
//   1. Nasheeds MP3  (local file via audioRef from App.jsx)
//   2. Ambient sound (wind + birds via AmbientSound Web Audio API)
//
// Robust error handling:
//   - If MP3 file is missing → shows "File tidak ditemukan" with instructions
//   - Ambient sound works even without any MP3 file
//   - Both tracks have independent on/off toggles

import { useState, useEffect, useRef } from 'react'
import AmbientSound from './AmbientSound.jsx'
import '../styles/MusicPlayer.css'

const MusicPlayer = ({ audioRef }) => {
  // ── Music (MP3) state ──
  const [musicPlaying, setMusicPlaying] = useState(false)
  const [musicReady,   setMusicReady]   = useState(false)
  const [musicError,   setMusicError]   = useState(false)
  const [musicMuted,   setMusicMuted]   = useState(false)
  const [musicVol,     setMusicVol]     = useState(0.15)

  // ── Ambient sound state ──
  const [ambientOn,    setAmbientOn]    = useState(false)

  // ── UI state ──
  const [panelOpen,    setPanelOpen]    = useState(true)

  // Ref to AmbientSound component
  const ambientRef = useRef(null)

  // ── Wire up the <audio> element events ──
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = musicVol
    audio.muted  = musicMuted
    audio.loop   = true

    const onReady  = () => { setMusicReady(true); setMusicError(false) }
    const onPlay   = () => setMusicPlaying(true)
    const onPause  = () => setMusicPlaying(false)
    const onError  = () => { setMusicError(true); setMusicReady(false) }
    const onEnded  = () => setMusicPlaying(false)

    audio.addEventListener('canplaythrough', onReady)
    audio.addEventListener('play',   onPlay)
    audio.addEventListener('pause',  onPause)
    audio.addEventListener('error',  onError)
    audio.addEventListener('ended',  onEnded)

    if (audio.readyState >= 3) onReady()
    if (audio.error)           onError()

    return () => {
      audio.removeEventListener('canplaythrough', onReady)
      audio.removeEventListener('play',   onPlay)
      audio.removeEventListener('pause',  onPause)
      audio.removeEventListener('error',  onError)
      audio.removeEventListener('ended',  onEnded)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [audioRef])

  // ── Play / Pause music ──
  const handleMusicToggle = () => {
    const audio = audioRef.current
    if (!audio || musicError) return
    if (musicPlaying) {
      audio.pause()
    } else {
      audio.play().catch((err) => {
        console.warn('Audio play blocked:', err.message)
        setMusicError(true)
      })
    }
  }

  // ── Mute music ──
  const handleMusicMute = () => {
    const audio = audioRef.current
    if (!audio) return
    const next = !musicMuted
    audio.muted = next
    setMusicMuted(next)
  }

  // ── Volume change ──
  const handleVolume = (e) => {
    const val   = parseFloat(e.target.value)
    const audio = audioRef.current
    if (!audio) return
    audio.volume = val
    setMusicVol(val)
    if (val === 0)          { audio.muted = true;  setMusicMuted(true)  }
    else if (musicMuted)    { audio.muted = false; setMusicMuted(false) }
  }

  // ── Toggle ambient sound ──
  const handleAmbientToggle = () => {
    const next = !ambientOn
    setAmbientOn(next)
    if (next && ambientRef.current) {
      ambientRef.current.start()
    } else if (!next && ambientRef.current) {
      ambientRef.current.stop()
    }
  }

  return (
    <>
      {/* Ambient engine — headless, only starts when ambientOn === true */}
      <AmbientSound ref={ambientRef} enabled={ambientOn} />

      {/* ── Floating controller ── */}
      <div className={`music-player ${panelOpen ? 'music-player--open' : ''}`}>

        {/* Bubble toggle button */}
        <button
          className="music-player__bubble"
          onClick={() => setPanelOpen((v) => !v)}
          aria-label={panelOpen ? 'Tutup panel musik' : 'Buka panel musik'}
          title="Kontrol Suara"
        >
          <span className="music-player__bubble-icon">🎵</span>
          {/* Live indicator dot */}
          {(musicPlaying || ambientOn) && (
            <span className="music-player__live" aria-hidden="true" />
          )}
        </button>

        {/* Expanded panel */}
        {panelOpen && (
          <div className="music-player__panel" role="region" aria-label="Kontrol musik">

            {/* ══ SECTION: Nasheeds ══ */}
            <div className="mp-section">
              <div className="mp-section__header">
                <span className="mp-section__icon">🎵</span>
                <div>
                  <p className="mp-section__title">Uhibbul Wafa</p>
                  <p className="mp-section__sub">Abdurrahman Shohan</p>
                </div>
                {/* Status dot */}
                <span
                  className={`mp-dot ${musicPlaying ? 'mp-dot--on' : ''}`}
                  aria-hidden="true"
                />
              </div>

              {/* Error state — file not found */}
              {musicError && (
                <div className="mp-error">
                  <span>⚠️</span>
                  <div>
                    <p className="mp-error__title">File MP3 tidak ditemukan</p>
                    <p className="mp-error__hint">
                      Letakkan file di:<br />
                      <code>public/audio/</code><br />
                      Nama file:<br />
                      <code>Uhibbul_Wafa_arshohan_<br />abdurrahmanshohan.mp3</code>
                    </p>
                  </div>
                </div>
              )}

              {/* Controls */}
              {!musicError && (
                <>
                  <div className="mp-controls">
                    <button
                      className={`mp-btn mp-btn--play ${musicPlaying ? 'mp-btn--active' : ''}`}
                      onClick={handleMusicToggle}
                      disabled={!musicReady}
                      aria-label={musicPlaying ? 'Pause' : 'Play'}
                    >
                      {musicPlaying ? '⏸' : '▶'}
                    </button>
                    <button
                      className={`mp-btn ${musicMuted ? 'mp-btn--muted' : ''}`}
                      onClick={handleMusicMute}
                      aria-label={musicMuted ? 'Unmute' : 'Mute'}
                    >
                      {musicMuted ? '🔇' : '🔊'}
                    </button>
                  </div>

                  <div className="mp-volume">
                    <span className="mp-volume__icon">🔉</span>
                    <input
                      type="range"
                      className="mp-slider"
                      min="0" max="1" step="0.01"
                      value={musicMuted ? 0 : musicVol}
                      onChange={handleVolume}
                      aria-label="Volume musik"
                    />
                    <span className="mp-volume__pct">
                      {Math.round((musicMuted ? 0 : musicVol) * 100)}%
                    </span>
                  </div>

                  {!musicReady && !musicError && (
                    <p className="mp-loading">Memuat…</p>
                  )}
                </>
              )}
            </div>

            {/* ── Divider ── */}
            <div className="mp-divider" />

            {/* ══ SECTION: Ambient sounds ══ */}
            <div className="mp-section">
              <div className="mp-section__header">
                <span className="mp-section__icon">🌿</span>
                <div>
                  <p className="mp-section__title">Suasana Alam</p>
                  <p className="mp-section__sub">Angin · Burung Pagi</p>
                </div>
                <span
                  className={`mp-dot ${ambientOn ? 'mp-dot--on' : ''}`}
                  aria-hidden="true"
                />
              </div>

              <button
                className={`mp-btn mp-btn--ambient ${ambientOn ? 'mp-btn--ambient-on' : ''}`}
                onClick={handleAmbientToggle}
                aria-pressed={ambientOn}
                aria-label={ambientOn ? 'Matikan suasana alam' : 'Aktifkan suasana alam'}
              >
                {ambientOn ? '🌬️ Aktif — Klik untuk mati' : '🍃 Aktifkan Suasana Alam'}
              </button>

              {!ambientOn && (
                <p className="mp-hint">
                  Klik tombol di atas untuk mendengar suara angin dan burung pagi
                </p>
              )}
            </div>

          </div>
        )}
      </div>
    </>
  )
}

export default MusicPlayer
