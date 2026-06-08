// AmbientSound.jsx — Procedural ambient: angin sepoi-sepoi + kicau burung pagi
// Menggunakan Web Audio API — tidak perlu file eksternal apapun.
// Dimulai hanya setelah user interaksi pertama (klik/touch) karena
// browser memblokir AudioContext yang dibuat sebelum gesture pengguna.

import { useEffect, useRef } from 'react'

// ─────────────────────────────────────────────────────────────
// WIND GENERATOR
// Filtered noise yang bernapas — volume naik-turun perlahan
// menyerupai hembusan angin alami
// ─────────────────────────────────────────────────────────────
function createWind(ctx) {
  // White noise buffer (2 detik, di-loop)
  const bufLen  = ctx.sampleRate * 2
  const buffer  = ctx.createBuffer(1, bufLen, ctx.sampleRate)
  const data    = buffer.getChannelData(0)
  for (let i = 0; i < bufLen; i++) data[i] = Math.random() * 2 - 1

  const noise = ctx.createBufferSource()
  noise.buffer = buffer
  noise.loop   = true

  // Bandpass filter — hanya frekuensi "angin" yang lewat (200-800 Hz)
  const bp = ctx.createBiquadFilter()
  bp.type            = 'bandpass'
  bp.frequency.value = 400
  bp.Q.value         = 0.5

  // Low-pass tambahan untuk kelembutan
  const lp = ctx.createBiquadFilter()
  lp.type            = 'lowpass'
  lp.frequency.value = 600

  // Gain dengan LFO untuk membuat angin "bernapas"
  const gainNode = ctx.createGain()
  gainNode.gain.value = 0  // mulai senyap, akan di-fade in

  // LFO (Low Frequency Oscillator) untuk modulasi volume angin
  const lfo = ctx.createOscillator()
  lfo.type            = 'sine'
  lfo.frequency.value = 0.08   // 1 siklus napas per ~12 detik
  const lfoGain = ctx.createGain()
  lfoGain.gain.value  = 0.018  // kedalaman modulasi (sangat halus)

  lfo.connect(lfoGain)
  lfoGain.connect(gainNode.gain)

  noise.connect(bp)
  bp.connect(lp)
  lp.connect(gainNode)

  noise.start()
  lfo.start()

  // Fade in perlahan agar tidak mengejutkan
  gainNode.gain.linearRampToValueAtTime(0.028, ctx.currentTime + 4)

  return gainNode
}

// ─────────────────────────────────────────────────────────────
// BIRD CHIRP GENERATOR
// Menghasilkan kicauan pendek yang acak menggunakan FM synthesis
// ─────────────────────────────────────────────────────────────
function scheduleChirp(ctx, masterGain) {
  // Frekuensi dasar burung: 2000–5500 Hz (range suara burung pagi)
  const baseFreq  = 2200 + Math.random() * 3300
  const duration  = 0.04 + Math.random() * 0.14   // 40-180ms per nada
  const startTime = ctx.currentTime

  // Osilator utama
  const osc = ctx.createOscillator()
  osc.type = Math.random() > 0.5 ? 'sine' : 'triangle'
  osc.frequency.setValueAtTime(baseFreq, startTime)
  // Sedikit glide naik atau turun (karakter alami)
  const glide = (Math.random() - 0.4) * 800
  osc.frequency.linearRampToValueAtTime(baseFreq + glide, startTime + duration)

  // Envelope (ADSR sederhana)
  const env = ctx.createGain()
  env.gain.setValueAtTime(0, startTime)
  env.gain.linearRampToValueAtTime(0.10 + Math.random() * 0.08, startTime + 0.010)
  env.gain.linearRampToValueAtTime(0.06, startTime + duration * 0.6)
  env.gain.linearRampToValueAtTime(0, startTime + duration)

  // Highpass filter — bersihkan frekuensi rendah yang tidak natural
  const hp = ctx.createBiquadFilter()
  hp.type            = 'highpass'
  hp.frequency.value = 1800

  osc.connect(hp)
  hp.connect(env)
  env.connect(masterGain)

  osc.start(startTime)
  osc.stop(startTime + duration + 0.02)

  // Kadang ada nada lanjutan (trill / warbling)
  if (Math.random() > 0.55) {
    const delay2 = duration + 0.05 + Math.random() * 0.12
    setTimeout(() => scheduleChirp(ctx, masterGain), delay2 * 1000)
  }
}

function startBirds(ctx) {
  const birdMaster = ctx.createGain()
  birdMaster.gain.value = 0
  birdMaster.connect(ctx.destination)

  // Fade in burung setelah 2 detik
  birdMaster.gain.linearRampToValueAtTime(0.22, ctx.currentTime + 3)

  function scheduleFlock() {
    // 2–5 burung dalam satu "chorus"
    const count   = 2 + Math.floor(Math.random() * 4)
    const nowMs   = ctx.currentTime * 1000

    for (let i = 0; i < count; i++) {
      const offset = Math.random() * 800   // ms jeda antar burung
      setTimeout(() => {
        if (ctx.state === 'running') scheduleChirp(ctx, birdMaster)
      }, offset)
    }

    // Chorus berikutnya dalam 4–14 detik
    const nextDelay = 4000 + Math.random() * 10000
    setTimeout(scheduleFlock, nextDelay)
  }

  // Chorus pertama setelah 1.5 detik
  setTimeout(scheduleFlock, 1500)

  return birdMaster
}

// ─────────────────────────────────────────────────────────────
// KOMPONEN REACT
// ─────────────────────────────────────────────────────────────
const AmbientSound = () => {
  const ctxRef      = useRef(null)
  const startedRef  = useRef(false)
  const windRef     = useRef(null)
  const birdsRef    = useRef(null)

  useEffect(() => {
    const start = () => {
      if (startedRef.current) return
      startedRef.current = true

      try {
        // AudioContext dibuat di dalam gesture handler — browser mengizinkan
        const ctx = new (window.AudioContext || window.webkitAudioContext)()
        ctxRef.current = ctx

        // Master output gain (volume ambient keseluruhan)
        const master = ctx.createGain()
        master.gain.value = 0.7
        master.connect(ctx.destination)

        // Buat dan hubungkan wind + birds ke master
        const wind = createWind(ctx)
        wind.connect(master)
        windRef.current = wind

        birdsRef.current = startBirds(ctx)
        // birds sudah connect ke ctx.destination di dalam startBirds
        // hubungkan juga melalui master agar volume terkontrol
        birdsRef.current.disconnect()
        birdsRef.current.connect(master)

        // Resume jika suspended (Firefox)
        if (ctx.state === 'suspended') ctx.resume()

      } catch (e) {
        // Web Audio API tidak didukung — silent fail
        console.warn('AmbientSound: Web Audio API tidak tersedia', e)
      }

      // Hapus listener setelah pertama kali dipanggil
      document.removeEventListener('click',     start)
      document.removeEventListener('touchstart', start)
      document.removeEventListener('keydown',    start)
    }

    // Pasang listener — tunggu gesture pertama pengguna
    document.addEventListener('click',     start, { once: true })
    document.addEventListener('touchstart', start, { once: true })
    document.addEventListener('keydown',   start, { once: true })

    return () => {
      document.removeEventListener('click',     start)
      document.removeEventListener('touchstart', start)
      document.removeEventListener('keydown',   start)

      // Bersihkan AudioContext saat komponen unmount
      if (ctxRef.current && ctxRef.current.state !== 'closed') {
        ctxRef.current.close()
      }
    }
  }, [])

  // Komponen ini tidak merender apapun yang terlihat
  return null
}

export default AmbientSound
