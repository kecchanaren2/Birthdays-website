# 🎂 Birthday Website 

Sebuah website kejutan ulang tahun interaktif yang dibuat dengan React, Tailwind CSS, dan Framer Motion. Website ini memiliki fitur login, konfirmasi interaktif, galeri kenangan, dan pemutar musik.

---

## 🚀 Cara Menjalankan Proyek

1. **Install Dependensi:**
   ```powershell
   npm install
   ```

2. **Jalankan Server Pengembangan:**
   ```powershell
   npm run dev
   ```

3. **Buka di Browser:**
   Akses `http://localhost:5173`

---

## 🛠 Cara Kustomisasi (Edit Konten)

Semua konten utama berada di dalam folder `src/app/components/`. Berikut adalah panduan cara mengubahnya:

### 1. Mengubah Password Login
Buka file: `src/app/components/LoginPage.tsx`
Cari baris ke-13:
```javascript
if (password === '') { // masukkan angkanya
```

### 2. Mengubah Pesan Ulang Tahun
Buka file: `src/app/components/MessageSection.tsx`
Cari variabel `ucapan` di bagian atas:
- Ganti `judul` untuk mengubah nama penerima.
- Ganti `isiUcapan` untuk menulis pesan romantis atau doa-doamu.

### 3. Mengubah Musik
Buka file: `src/app/components/MusicPlayer.tsx`
Cari variabel `CUSTOM_MUSIC_URL` di baris ke-10:
```javascript
const CUSTOM_MUSIC_URL = "https://youtu.be/w2BmYZkODlg"; // Ganti dengan link YouTube pilihanmu
```

### 4. Mengubah Foto Galeri
Ada dua tempat untuk mengedit foto:

*   **Foto Halaman Utama:** Buka `src/app/components/PhotoGallery.tsx`. Edit array `photos` (URL dan teks alt).
*   **Galeri Kenangan (9 Foto):** Buka `src/app/components/MemoriesGallery.tsx`. Cari array `memories` di bagian atas. Kamu bisa mengganti:
    - `url`: Link foto (bisa dari internet atau folder local).
    - `caption`: Keterangan singkat foto.
    - `date`: Keterangan waktu/momen.

### 5. Mengubah Nama di Judul Website
Buka file: `index.html` (di root folder) dan cari tag `<title>`. Ubah teksnya sesuai keinginan.

### 6. Mengubah Ucapan Utama (Hero)
Buka file: `src/app/components/BirthdayHero.tsx`
Cari baris ke-45 dan ke-54 untuk mengganti teks sambutan utama (seperti "Selamat Ulang Tahun" dan Nama ).

---

## 📦 Tech Stack
- **Framework:** React + Vite
- **Styling:** Tailwind CSS v4
- **Animation:** Framer Motion
- **Icons:** Lucide React

Dibuat dengan ❤️ untuk momen spesial.