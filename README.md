# 🎂 Website Ulang Tahun Spesial Rahayu Nidatul Ullum Dinillah 💛
> **Tema: Nailong (奶龙) | Mobile-First | Penuh Kejutan & Interaktif**

Selamat datang di repository website ulang tahun untuk **Rahayu Nidatul Ullum Dinillah**! Website ini dibuat khusus dengan fokus tampilan smartphone (HP), bertemakan karakter dinosaurus kuning gemoy **Nailong**, penuh animasi lucu, suara melodi, interaksi tiup lilin, surat cinta tersembunyi, kupon hadiah, serta trackback kenangan sejak **07 Juni 2025**.

---

## ✨ Fitur-Fitur Utama

1. **Gate Pembuka Kejutan (Surprise Opening)**:
   - Sambutan hangat dari Nailong dengan animasi lucu & tombol buka kado.
2. **Penghitung Kisah Cinta (Live Love Counter)**:
   - Otomatis menghitung hari, jam, menit, dan detik sejak **07 Juni 2025** secara real-time.
3. **Tiup Lilin Interaktif (Make a Wish)**:
   - Kue ulang tahun 3D dengan lilin yang bisa ditiup (disentuh/diklik) dengan efek suara desis tiupan, semburan confetti warna-warni, serta pesan doa yang muncul.
4. **Trackback Kenangan (Timeline Perjalanan)**:
   - Rangkuman momen indah: Awal Cerita, Momen Bahagia & Lucu, Melewati Badai/Ujian, Perjuangan Meraih Impian, hingga Hari Ulang Tahun 28 November 2026.
5. **Galeri Foto & Video Otomatis (Smart Auto-Detection)**:
   - **TIDAK PERLU EDIT KODE!** Cukup masukkan file foto dan video ke dalam folder yang sudah disiapkan.
   - Filter Kategori: Semua, Foto, dan Video.
   - Fitur Lightbox/Zoom saat foto atau video diklik.
   - Dilengkapi tombol pratinjau langsung dari galeri HP.
6. **Surat Cinta Interaktif (Interactive Envelope)**:
   - Amplop lucu berstempel cinta yang dapat dibuka untuk membaca surat romantis panjang dan tulus.
7. **Kotak Harapan & Kupon Hadiah (Love Coupons)**:
   - Kartu 3D flip interaktif: Doa Kesehatan, Kupon Bebas Jajan, Kupon Peluk & Manja, serta Kupon Bebas Ngambek.
8. **Mini Game Gemoy: Kirim Peluk ke Ryu**:
   - Ketuk perut buncit Nailong untuk mengirimkan pelukan bertubi-tubi dengan suara squeak lucu, efek hati berhamburan, dan kutipan manis.
9. **Musik Romantis Bawaan (Web Audio API)**:
   - Menggunakan melodi kotak musik Happy Birthday otomatis tanpa takut loading lambat.
   - Mendukung penambahan lagu MP3 kustom sendiri.

---

## 📁 Cara Menambahkan Foto & Video (Otomatis Tersambung!)

Website ini sudah dirancang dengan sistem **Pendeteksi Otomatis**, sehingga kamu tidak perlu mengedit file HTML atau JavaScript sama sekali:

### 1. Menambahkan Foto Kenangan:
1. Buka folder `assets/photos/`.
2. Masukkan foto-foto kamu dan Rahayu dengan penamaan nomor berurutan:
   - `1.jpg` (atau `1.png` / `1.jpeg` / `1.webp`)
   - `2.jpg`
   - `3.jpg`
   - `4.jpg`
   - *...dan seterusnya hingga 30+ foto.*
3. Website akan langsung mendeteksi dan menampilkan semua foto tersebut di galeri!

### 2. Menambahkan Video Kenangan:
1. Buka folder `assets/videos/`.
2. Masukkan video kenangan dengan penamaan nomor:
   - `1.mp4` (atau `1.webm`)
   - `2.mp4`
   - *...dan seterusnya.*
3. Video akan otomatis muncul di bagian tab "🎬 Video" di galeri!

### 3. Mengganti Musik Latar (Opsional):
- Secara default, website sudah memiliki musik instrumen kotak musik yang manis.
- Jika ingin menggunakan lagu MP3 pilihanmu sendiri (misalnya lagu romantis favorit kalian), cukup letakkan file audio kamu di:
  `assets/music.mp3`

---

## 🚀 Cara Push ke GitHub & Mengaktifkan GitHub Pages (Gratis!)

Ikuti langkah mudah ini di terminal / PowerShell laptopmu:

### Langkah 1: Inisialisasi Git & Commit
```bash
git init
git add .
git commit -m "Selamat Ulang Tahun Rahayu Nidatul Ullum Dinillah"
```

### Langkah 2: Buat Repository di GitHub
1. Buka [github.com/new](https://github.com/new).
2. Beri nama repository, misalnya: `ultahRyu` (pilih **Public**).
3. Jangan centang "Add a README" (karena sudah ada).
4. Klik **Create repository**.

### Langkah 3: Hubungkan dan Push
Jalankan perintah berikut (ganti `USERNAME_KAMU` dengan username GitHub-mu):
```bash
git branch -M main
git remote add origin https://github.com/USERNAME_KAMU/ultahRyu.git
git push -u origin main
```

### Langkah 4: Aktifkan GitHub Pages (Agar Bisa Dibuka di HP)
1. Di halaman repository GitHub kamu, klik tab **Settings** (di sebelah kanan atas).
2. Di menu sebelah kiri, klik **Pages**.
3. Pada bagian **Build and deployment** -> **Source**, pilih **Deploy from a branch**.
4. Di bagian **Branch**, pilih `main` dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu sekitar 1 - 2 menit, lalu refresh halaman tersebut. Kamu akan mendapatkan link website seperti:
   `https://USERNAME_KAMU.github.io/ultahRyu/`
6. Kirimkan link tersebut ke Rahayu di hari ulang tahunnya! 🎉💛

---

## 📱 Tips Tampilan Terbaik di HP
- Website ini sudah dioptimalkan khusus layar sentuh smartphone (Android & iPhone).
- Rahayu cukup membuka link di Google Chrome atau Safari HP.
- Pengalaman paling berkesan adalah saat menyalakan volume suara HP agar suara melodi musik kotak dan efek tiup lilin terdengar hangat!
