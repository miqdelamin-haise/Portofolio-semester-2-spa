# 📓 VIBECODING JOURNAL — Portfolio SPA

> Jurnal pengembangan project **Portfolio SPA** menggunakan ReactJS, React Router DOM, dan Vite.
> Ditulis oleh: **Hsibs Ramdhan** | SMK Negeri 1 Kota Bandung | Jurusan RPL

---

## 1. 🏗️ Stack & Architecture

### Tech Stack

| Layer        | Teknologi                          | Versi    |
|--------------|------------------------------------|----------|
| UI Library   | ReactJS                            | ^18.3.1  |
| Routing      | React Router DOM                   | ^6.26.2  |
| Build Tool   | Vite + @vitejs/plugin-react        | ^5.4.2   |
| Styling      | Plain CSS (per-component files)    | —        |
| State        | React useState + useEffect         | built-in |
| Persistence  | localStorage (browser native API)  | built-in |
| Language     | JavaScript (JSX)                   | ES2022+  |

### Arsitektur Folder

```
portfolio-spa/
├── index.html                    ← Entry point HTML
├── vite.config.js                ← Vite config (plugin-react)
├── package.json
└── src/
    ├── main.jsx                  ← ReactDOM.createRoot + BrowserRouter
    ├── App.jsx                   ← Routes definition
    ├── data/
    │   ├── profileData.js        ← Data pribadi (nama, skill, education)
    │   └── projectData.js        ← Array of project objects
    ├── styles/
    │   ├── Global.css            ← CSS Variables + reset + utilities
    │   ├── Navbar.css
    │   ├── Footer.css
    │   ├── Home.css
    │   ├── About.css
    │   ├── Project.css
    │   └── Contact.css
    └── components/
        ├── Navbar.jsx            ← Fixed navbar dengan mobile menu
        ├── Footer.jsx            ← Site footer
        ├── Hero.jsx              ← Hero section (landing)
        ├── ProjectCard.jsx       ← Reusable project card
        └── pages/
            ├── Home.jsx          ← Route: /
            ├── About.jsx         ← Route: /about
            ├── Project.jsx       ← Route: /project
            └── Contact.jsx       ← Route: /contact
```

### Keputusan Arsitektur

- **Data dipisahkan** ke `src/data/` agar komponen tetap bersih dan mudah di-maintain.
- **CSS per-komponen** (bukan CSS Modules) agar naming convention BEM (`navbar__link--active`) tetap eksplisit dan mudah dipahami.
- **CSS Variables** di `Global.css` memungkinkan design system yang konsisten — ubah satu variabel, efeknya ke seluruh app.
- **React Router v6** menggunakan `<Routes>` dan `<Route>` yang lebih deklaratif dibanding v5.
- **Tidak ada external UI library** — semua styling dari scratch untuk memaksimalkan pembelajaran.

---

## 2. 🤖 Prompting Strategy

Dalam membangun project ini, saya menggunakan pendekatan *vibe coding* — mendeskripsikan apa yang saya inginkan secara natural, lalu iterasi.

### Contoh Prompt 1: React Router DOM

**Prompt yang digunakan:**

> "Buatkan saya Navbar React yang menggunakan NavLink dari react-router-dom. Navbar harus:
> - Fixed di atas dengan backdrop blur
> - Menampilkan link aktif dengan style berbeda (warna ungu + underline)
> - Punya hamburger menu untuk mobile yang toggle-nya dikontrol dengan useState
> - Brand logo di kiri, links di kanan
> - Responsive: desktop tampilkan links, mobile sembunyikan links dan tampilkan hamburger"

**Kenapa prompt ini efektif:**
- Spesifik menyebut teknologi (`NavLink`, `useState`)
- Deskripsi visual yang jelas (backdrop blur, warna ungu, underline)
- Menyebut behavior interaktif (toggle hamburger)
- Breakdown per breakpoint (desktop vs mobile)

**Hasilnya:** Navbar dengan `NavLink` yang otomatis memberi class `navbar__link--active` via callback `({ isActive }) => ...`, serta state `menuOpen` untuk mobile dropdown.

---

### Contoh Prompt 2: localStorage Persistence

**Prompt yang digunakan:**

> "Buat halaman Contact dengan form (nama, email, pesan). Gunakan useState untuk controlled inputs.
> Tambahkan fitur:
> 1. Auto-save ke localStorage setiap kali user mengetik (onChange)
> 2. Restore data dari localStorage saat komponen mount (useEffect dengan empty dependency array)
> 3. Tombol 'Simpan' yang menampilkan success message selama 3 detik lalu hilang sendiri (setTimeout)
> 4. Tombol 'Hapus' yang reset form dan hapus dari localStorage
> 5. Panel di sebelah kanan yang menampilkan preview data yang tersimpan"

**Kenapa prompt ini efektif:**
- Menyebut hooks yang ingin dipakai (`useState`, `useEffect`)
- Menjelaskan *kapan* action terjadi (onChange, onMount)
- Menjelaskan timing behavior (3 detik, setTimeout)
- Visual layout disebutkan (panel di sebelah kanan)

**Hasilnya:** Komponen `Contact.jsx` dengan state management lengkap, localStorage persisten, dan UX yang polished dengan success notification.

---

## 3. 🐛 Problem Solving Log

### Bug #1: Hydration / State Reset saat Navigasi

**Deskripsi masalah:**

Ketika user mengisi form di halaman `/contact`, lalu pindah ke halaman `/about`, kemudian kembali ke `/contact` — form **kosong lagi**. Data yang sudah diisi hilang.

**Root Cause:**

React Router DOM me-*unmount* komponen `Contact` saat route berganti. Karena state `form` hidup di dalam komponen (`useState`), state itu ikut hancur saat unmount. Saat route balik ke `/contact`, komponen di-*mount* ulang dari awal dengan state kosong.

```jsx
// BUG: state ini hilang saat komponen di-unmount
const [form, setForm] = useState({ name: '', email: '', message: '' })
```

**Solusi:**

Gunakan `localStorage` sebagai persistent storage. Simpan data setiap perubahan (di `onChange`), dan baca kembali saat komponen mount (di `useEffect`):

```jsx
// SOLUTION: simpan ke localStorage saat berubah
const handleChange = (e) => {
  const { name, value } = e.target
  const updated = { ...form, [name]: value }
  setForm(updated)
  localStorage.setItem('portfolio_contact_form', JSON.stringify(updated)) // ← persist
}

// SOLUTION: baca dari localStorage saat mount
useEffect(() => {
  const stored = localStorage.getItem('portfolio_contact_form')
  if (stored) {
    try {
      const parsed = JSON.parse(stored)
      setForm(parsed) // ← restore
    } catch {
      // abaikan data rusak
    }
  }
}, []) // empty array = hanya jalan sekali saat mount
```

**Lesson Learned:**

> **React state bersifat ephemeral** — ia hidup selama komponen hidup. Untuk data yang harus *survive* navigasi atau refresh, gunakan external storage: `localStorage`, `sessionStorage`, Context, atau state manager seperti Zustand/Redux.

Pola `useEffect(() => { /* baca storage */ }, [])` adalah idiom React standar untuk inisialisasi state dari sumber eksternal.

---

## 4. 🚀 Deployment Readiness

### Build Production

```bash
# Install dependencies
npm install

# Development server (hot reload)
npm run dev

# Build untuk production
npm run build
# Output: dist/ folder (static files siap deploy)

# Preview build hasil
npm run preview
```

### Checklist Sebelum Deploy

- [x] Semua routes berfungsi (`/`, `/about`, `/project`, `/contact`)
- [x] Responsive design — mobile, tablet, desktop
- [x] localStorage persistence di halaman Contact
- [x] Filter project berdasarkan semester
- [x] Navbar mobile menu (hamburger toggle)
- [x] CSS Variables untuk design consistency
- [x] Tidak ada console error/warning
- [x] Semua data di `profileData.js` dan `projectData.js` terisi lengkap
- [ ] Ganti avatar emoji dengan foto asli (opsional)
- [ ] Update `profileData.github` dengan URL GitHub yang benar
- [ ] Test di berbagai browser (Chrome, Firefox, Edge)

### Platform Deploy yang Direkomendasikan

| Platform    | Cara Deploy                                  | Cocok untuk        |
|-------------|----------------------------------------------|--------------------|
| **Vercel**  | `npm install -g vercel && vercel`            | Paling mudah, gratis |
| **Netlify** | Drag & drop folder `dist/` ke netlify.com   | Simple, gratis     |
| **GitHub Pages** | Push ke repo, aktifkan Pages + Actions | Gratis, terintegrasi |

### Catatan untuk GitHub Pages

Karena menggunakan React Router dengan `BrowserRouter`, GitHub Pages memerlukan konfigurasi tambahan. Tambahkan ke `vite.config.js`:

```js
export default defineConfig({
  base: '/nama-repo/', // sesuaikan dengan nama repo GitHub
  plugins: [react()]
})
```

Dan buat file `public/404.html` dengan redirect script untuk menangani refresh di sub-route.

---

*Jurnal ini dibuat sebagai dokumentasi proses belajar. Setiap bug adalah guru terbaik.* 🎓

**— Hsibs Ramdhan, SMK Negeri 1 Kota Bandung**
