# 🌋 Kita ke Jogja — Itinerary & Budgeting Web App

Web planner bergaya **Notion × Travel App** untuk liburan **30 Desember 2026 – 3 Januari 2027 (2 Orang)**.

## Fitur Utama
- **📅 Itinerary per Hari (5H 4M):** Timeline terurut per jam, tag kategori (*Wisata, Kuliner, Transport, Penginapan, Belanja*), link otomatis ke Google Maps, toggle status (*Rencana → Booked → Selesai*), dan tombol cepat `💸` untuk mencatat item langsung ke Pengeluaran Aktual.
- **💸 Budgeting & Hitung Patungan (Split Bill):** Perbandingan *Target vs Estimasi vs Aktual* per kategori, log pengeluaran asli dengan opsi pembayar (*Eri / Teman / 50:50*), serta kalkulator otomatis siapa transfer berapa agar impas.
- **🎒 Booking, Packing & Wishlist:** Simpan kode booking tiket/hotel, checklist barang bawaan, dan daftar wishlist kuliner/wisata yang bisa dipindah ke jadwal dengan 1 klik.
- **☁️ Sinkronisasi Online Real-Time:** Bisa diedit bareng teman dari HP & laptop melalui **GitHub Pages + Firebase Firestore** (gratis).

---

## Cara Online-kan di GitHub Pages + Edit Bareng Teman

### Langkah 1: Siapkan Database Gratis (Firebase Firestore)
1. Buka [Firebase Console](https://console.firebase.google.com/) → **Create a project / Add project** (misal: `jogja-trip-2026`).
2. Di sidebar kiri pilih **Build → Firestore Database → Create database**.
3. Pilih lokasi terdekat (`asia-southeast2` Jakarta) dan mode **Test mode** (agar kamu dan teman langsung bisa baca-tulis tanpa login rumit; nanti bisa dibatasi pakai rule jika mau).
4. Untuk mengambil `firebaseConfig`:
   - Di sidebar kiri, klik **Project Overview** (paling atas) → klik ikon bulat **Web (`</>`)** di bagian *"Get started by adding Firebase to your app"* *(atau klik ikon **⚙️** tepat di sebelah tulisan **Project Overview** → **Project settings** → scroll paling bawah ke bagian **Your apps / Aplikasi Anda** → klik **`</>`** / **Add app**)*.
   - Beri nama app bebas (misal `jogja-web`), tidak perlu centang Hosting → klik **Register app**.
   - Pilih opsi **Config** (bukan npm), lalu salin kode `firebaseConfig` yang muncul.

### Langkah 2: Deploy ke GitHub Pages
1. Buat repository baru di GitHub `erifeb` (misal nama repo: `kita-ke-jogja`).
2. Jika ingin langsung terhubung tanpa menempel config di browser:
   - Duplikat `firebase-config.example.js` menjadi `firebase-config.js` dan isi `firebaseConfig` kamu.
   - *(Atau lewat UI: cukup klik tombol **Mode Lokal** di pojok kanan atas web → tempel `firebaseConfig` → klik **Salin Link Share untuk Teman**!)*
3. Push folder `jogja-trip-planner` ke repo GitHub, lalu buka **Settings → Pages → Source: Deploy from a branch (`main` / `/root`)**.
4. Akses web-nya di `https://erifeb.github.io/kita-ke-jogja/` dan bagikan link-nya ke temanmu!
