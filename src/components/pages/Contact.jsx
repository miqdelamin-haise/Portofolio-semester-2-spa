// Contact.jsx — Contact form with useState + localStorage persistence
import { useState, useEffect } from 'react'
import { profileData } from '../../data/profileData.js'
import '../../styles/Contact.css'

// localStorage key
const LS_KEY = 'portfolio_contact_form'

const Contact = () => {
  // ── Form state using useState ──
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [saved, setSaved]       = useState(null)   // saved snapshot
  const [success, setSuccess]   = useState(false)  // success message flag

  // ── On mount: restore data from localStorage ──
  useEffect(() => {
    const stored = localStorage.getItem(LS_KEY)
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        setForm(parsed)
        setSaved(parsed)
      } catch {
        // ignore malformed data
      }
    }
  }, [])

  // ── Auto-save to localStorage on every keystroke ──
  const handleChange = (e) => {
    const { name, value } = e.target
    const updated = { ...form, [name]: value }  // spread to update one field
    setForm(updated)
    localStorage.setItem(LS_KEY, JSON.stringify(updated))
    setSuccess(false)
  }

  // ── Save button: show success message ──
  const handleSave = () => {
    if (!form.name.trim() && !form.email.trim() && !form.message.trim()) return
    localStorage.setItem(LS_KEY, JSON.stringify(form))
    setSaved({ ...form })
    setSuccess(true)
    // Hide success message after 3 seconds
    setTimeout(() => setSuccess(false), 3000)
  }

  // ── Clear button: reset form + remove from localStorage ──
  const handleClear = () => {
    setForm({ name: '', email: '', message: '' })
    setSaved(null)
    setSuccess(false)
    localStorage.removeItem(LS_KEY)
  }

  return (
    <div className="contact-page">
      <div className="contact-page__inner">

        {/* Header */}
        <div className="contact-page__header">
          <h1 className="section-title">Contact</h1>
          <p className="section-sub">
            Ingin berkolaborasi atau sekadar menyapa? Kirim pesan di sini!
          </p>
        </div>

        <div className="contact-page__layout">

          {/* ── Contact Form ── */}
          <div className="contact-form">
            <h2 className="contact-form__title">💬 Kirim Pesan</h2>

            {/* Name */}
            <div className="form-group">
              <label className="form-label" htmlFor="name">
                Nama <span>*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                className="form-input"
                placeholder="Masukkan nama kamu..."
                value={form.name}
                onChange={handleChange}
                autoComplete="name"
              />
            </div>

            {/* Email */}
            <div className="form-group">
              <label className="form-label" htmlFor="email">
                Email <span>*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="form-input"
                placeholder="contoh@email.com"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
              />
            </div>

            {/* Message */}
            <div className="form-group">
              <label className="form-label" htmlFor="message">
                Pesan <span>*</span>
              </label>
              <textarea
                id="message"
                name="message"
                className="form-textarea"
                placeholder="Tulis pesanmu di sini..."
                value={form.message}
                onChange={handleChange}
              />
            </div>

            {/* Auto-save indicator */}
            <div className="form-autosave">
              <div className="form-autosave__dot" />
              Data tersimpan otomatis ke localStorage
            </div>

            {/* Buttons */}
            <div className="form-actions">
              <button className="btn btn--save" onClick={handleSave}>
                💾 Simpan Pesan
              </button>
              <button className="btn btn--clear" onClick={handleClear}>
                🗑 Hapus
              </button>
            </div>

            {/* Success message */}
            {success && (
              <div className="form-success">
                <span className="form-success__icon">✅</span>
                Pesan berhasil disimpan! Terima kasih, {form.name || 'kamu'}.
              </div>
            )}
          </div>

          {/* ── Info panel ── */}
          <div className="contact-info">

            <div className="contact-info__card">
              <h3 className="contact-info__title">📬 Info Kontak</h3>
              <ul className="contact-info__list">
                <li className="contact-info__item">
                  <div className="contact-info__icon">✉️</div>
                  <div>
                    <span className="contact-info__label">Email</span>
                    <span className="contact-info__value">{profileData.email}</span>
                  </div>
                </li>
                <li className="contact-info__item">
                  <div className="contact-info__icon">🏫</div>
                  <div>
                    <span className="contact-info__label">Sekolah</span>
                    <span className="contact-info__value">{profileData.school}</span>
                  </div>
                </li>
                <li className="contact-info__item">
                  <div className="contact-info__icon">📚</div>
                  <div>
                    <span className="contact-info__label">Jurusan</span>
                    <span className="contact-info__value">{profileData.major}</span>
                  </div>
                </li>
                <li className="contact-info__item">
                  <div className="contact-info__icon">🐙</div>
                  <div>
                    <span className="contact-info__label">GitHub</span>
                    <span className="contact-info__value">{profileData.github}</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Show saved data preview if exists */}
            {saved && (saved.name || saved.email || saved.message) && (
              <div className="contact-saved">
                <p className="contact-saved__title">📋 Data Tersimpan</p>
                {saved.name    && <p className="contact-saved__field">Nama: <span>{saved.name}</span></p>}
                {saved.email   && <p className="contact-saved__field">Email: <span>{saved.email}</span></p>}
                {saved.message && (
                  <p className="contact-saved__field">
                    Pesan: <span>{saved.message.slice(0, 60)}{saved.message.length > 60 ? '...' : ''}</span>
                  </p>
                )}
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
