# ⬡ Website Presentasi — Kelompok 3

### XI TKJ A · SMK Teknik PAL Surabaya

---

## 📋 Deskripsi

Website presentasi kelompok berbasis HTML, CSS, dan JavaScript murni (vanilla) dengan tampilan futuristik. Menampilkan biodata anggota kelompok, animasi elemen interaktif (air, api, angin, bumi), sistem login, dan form pengiriman saran.

---

## 🗂️ Struktur File

```
kelompok3/
├── index.html          # Struktur utama seluruh halaman
├── style.css           # Seluruh styling & animasi CSS
├── script.js           # Logika interaktif & animasi canvas
└── assets/
    └── vidio/
        └── bg.mp4      # Video background (halaman Biodata & Login)
```

---

## 🖥️ Halaman

| Halaman      | ID             | Deskripsi                                      |
| ------------ | -------------- | ---------------------------------------------- |
| Landing      | `page-landing` | Halaman utama dengan animasi elemen interaktif |
| Biodata      | `page-main`    | Profil guru pembimbing dan anggota kelompok    |
| Login        | `page-login`   | Form autentikasi sebelum mengisi saran         |
| Saran        | `page-saran`   | Form pengiriman saran (butuh login)            |
| Terima Kasih | `page-thanks`  | Konfirmasi saran berhasil dikirim              |

---

## ✨ Fitur Utama

### 🎨 Animasi Elemen (Canvas)

Terdapat 4 elemen animasi yang bisa dipilih di halaman Landing:

| Elemen | Ikon | Partikel           | Efek Tambahan             |
| ------ | ---- | ------------------ | ------------------------- |
| Air    | 💧   | Gelembung melayang | Gelombang bawah layar     |
| Api    | 🔥   | Nyala api naik     | Bara beterbangan          |
| Angin  | 🌪   | Pusaran orbit      | Lingkaran vortex & spiral |
| Bumi   | 🌿   | Daun               | Garis tanah bergelombang  |
| Semua  | ⬡    | Campuran semua     | Gabungan efek air & angin |

Setiap halaman juga otomatis mengganti elemen animasi:

- Landing → Air
- Biodata → Bumi
- Login → Angin
- Saran → Api
- Terima Kasih → Semua

### 🎬 Dual Background System

- **Canvas animasi** — aktif di halaman Landing, Saran, dan Terima Kasih
- **Video MP4** — aktif di halaman Biodata dan Login (`assets/vidio/bg.mp4`)

Perpindahan background terjadi otomatis saat navigasi halaman dengan efek fade.

### 🔐 Sistem Login

Login sederhana menggunakan akun yang sudah ditentukan. Sesi disimpan di `sessionStorage` sehingga hilang saat tab ditutup.

**Akun demo:**

```
Username : siswa
Password : 123456
```

### 💬 Form Saran

- Hanya bisa diakses setelah login
- Data saran disimpan di `localStorage` browser dengan format:

```json
{
  "id": 1234567890,
  "nama": "Nama Pengirim",
  "isi": "Isi saran...",
  "timestamp": "20/5/2026, 10.00.00",
  "username": "siswa"
}
```

### 🖱️ Interaksi Canvas

- **Gerak kursor** — memunculkan partikel mengikuti posisi mouse
- **Klik** — ledakan partikel di titik klik
- **Sentuh (mobile)** — mendukung touch event

---

## 👥 Data Kelompok

### Pembimbing

| Nama           | Mata Pelajaran | Keterangan                       |
| -------------- | -------------- | -------------------------------- |
| Raditya Dhimas | PIL            | Pembimbing Kelompok 3 — XI TKJ A |

### Anggota

| Nama                        | Peran   | Hobi                  |
| --------------------------- | ------- | --------------------- |
| Rayhan Maulana Putra        | Ketua   | Membaca & Programming |
| Devi Alvira Cahyaningrum    | Anggota | Review Skincare       |
| Muhammad Alif Mandala Putra | Anggota | Editing               |
| Nabil Dava M.Y              | Anggota | Main Game             |

---

## 🛠️ Teknologi

| Teknologi         | Kegunaan                         |
| ----------------- | -------------------------------- |
| HTML5             | Struktur halaman                 |
| CSS3              | Styling, animasi, glassmorphism  |
| JavaScript (ES6+) | Logika, animasi canvas, navigasi |
| Canvas API        | Render partikel & animasi elemen |
| SessionStorage    | Menyimpan sesi login             |
| LocalStorage      | Menyimpan data saran             |
| Google Fonts      | Font Orbitron & Exo 2            |

---

## 🎨 Design System

```css
/* Warna Utama */
--navy: #050d1a /* Background gelap */ --cyan: #00d4ff /* Aksen utama */
  --cyan-dim: #00a8cc /* Aksen sekunder */ --white: #e8f4ff /* Teks utama */
  --glass: rgba(10, 25, 50, 0.55) /* Efek kaca */ /* Font */
  --font-display: "Orbitron" /* Judul & label */ --font-body: "Exo 2"
  /* Teks biasa */;
```

---

## 🚀 Cara Menjalankan

1. Clone atau download semua file
2. Pastikan file `assets/vidio/bg.mp4` tersedia
3. Buka `index.html` di browser modern (Chrome, Firefox, Edge)
4. Tidak memerlukan server atau instalasi apapun

> ⚠️ Untuk video background berfungsi, jalankan dari web server lokal (misalnya VS Code Live Server) karena beberapa browser memblokir autoplay video dari file lokal.

---

## 📱 Responsif

Website mendukung berbagai ukuran layar:

| Breakpoint | Perubahan Layout                          |
| ---------- | ----------------------------------------- |
| `≤ 768px`  | Card anggota 2 kolom, pembimbing vertikal |
| `≤ 600px`  | Element bar lebih kecil, footer ringkas   |
| `≤ 480px`  | Card anggota 1 kolom, tombol penuh lebar  |

---

## 📄 Lisensi

© 2026 Kelompok 3 — XI TKJ A · SMK Teknik PAL Surabaya  
Dibuat untuk keperluan tugas sekolah.
