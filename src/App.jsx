// App.jsx — Cinematic portfolio shell
// Architecture:
//   z-index -3  → fullscreen nature video
//   z-index -2  → dark overlay
//   z-index  0  → sun particles (canvas)
//   z-index  1  → site content (glass panels)
//   z-index  9999 → falling leaves canvas (above ALL content)
//   z-index  10000 → music player (above leaves)

import { useRef } from 'react'
import { Routes, Route } from 'react-router-dom'

import Navbar        from './components/Navbar.jsx'
import Footer        from './components/Footer.jsx'
import FallingLeaves from './components/FallingLeaves.jsx'
import SunParticles  from './components/SunParticles.jsx'
import MusicPlayer   from './components/MusicPlayer.jsx'
import AmbientSound  from './components/AmbientSound.jsx'
import Home          from './components/pages/Home.jsx'
import About         from './components/pages/About.jsx'
import Project       from './components/pages/Project.jsx'
import Contact       from './components/pages/Contact.jsx'

// ── Countryside meadow with large majestic tree and golden sunlight ──
// Pexels free public MP4 — no API key, no auth.
// Primary  : Meadow/countryside with tree, golden hour, rolling hills
// Secondary: Green forest with light rays (fallback)
// Tertiary : Countryside grass field (second fallback)
const VIDEO_SRC = [
  'https://videos.pexels.com/video-files/4835149/4835149-uhd_2560_1440_30fps.mp4',
  'https://videos.pexels.com/video-files/4067001/4067001-uhd_2560_1440_25fps.mp4',
  'https://videos.pexels.com/video-files/2668551/2668551-hd_1920_1080_30fps.mp4',
]

// Static poster — instantly visible while video loads
const POSTER =
  'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=1920'

// ── Audio path — Vite serves /public as root, so path is /audio/... ──
// BUKAN '/public/audio/...' — Vite strip /public otomatis
const AUDIO_SRC = '/audio/Uhibbul_Wafa_arshohan_abdurrahmanshohan.mp3'

function App() {
  // audioRef lives here so music never restarts on route change
  const audioRef = useRef(null)

  return (
    <div className="app-shell">

      {/* ══════════════════════════════════════════
          LAYER -3 — Fullscreen nature video
          Ken Burns zoom: scale(1) → scale(1.08), 40s
      ══════════════════════════════════════════ */}
      <video
        className="video-bg"
        autoPlay
        muted
        loop
        playsInline
        poster={POSTER}
        aria-hidden="true"
        preload="auto"
      >
        {VIDEO_SRC.map((src) => (
          <source key={src} src={src} type="video/mp4" />
        ))}
      </video>

      {/* ══════════════════════════════════════════
          LAYER -2 — Dark gradient overlay
      ══════════════════════════════════════════ */}
      <div className="video-overlay" aria-hidden="true" />

      {/* ══════════════════════════════════════════
          LAYER 0 — Sun particles (behind content)
      ══════════════════════════════════════════ */}
      <SunParticles />

      {/* ══════════════════════════════════════════
          LAYER 1 — Site content
      ══════════════════════════════════════════ */}
      <div className="app-wrapper">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/"        element={<Home />}    />
            <Route path="/about"   element={<About />}   />
            <Route path="/project" element={<Project />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>

      {/* ══════════════════════════════════════════
          LAYER 9999 — Falling leaves (above ALL content)
      ══════════════════════════════════════════ */}
      <FallingLeaves />

      {/* ══════════════════════════════════════════
          LAYER 10000 — Persistent audio element
          (audioRef passed to MusicPlayer — never unmounts)
      ══════════════════════════════════════════ */}
      <audio
        ref={audioRef}
        src={AUDIO_SRC}
        loop
        preload="auto"
        aria-hidden="true"
      />

      {/* ══════════════════════════════════════════
          LAYER 10000 — Floating music controller
      ══════════════════════════════════════════ */}
      <MusicPlayer audioRef={audioRef} />

      {/* ══════════════════════════════════════════
          AMBIENT — Angin sepoi-sepoi + kicau burung
          (Web Audio API, aktif setelah klik pertama)
      ══════════════════════════════════════════ */}
      <AmbientSound />

    </div>
  )
}

export default App
