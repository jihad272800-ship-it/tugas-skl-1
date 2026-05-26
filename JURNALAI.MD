# Jurnal BUKU-TABUNGAN

**Nama:** [Muhammad jihad rafiqi ]

**Kelas:** [11]

**Nama Proyek:** Webite buku-tabungan

**Link Vercel:** [Tautan Live Vercel]

---

## ðŸ—ï¸ 🏗️ 1. Definisi Stack & Arsitektur

Jelaskan perencanaan tingkat tinggi (high-level planning) dari aplikasimu sebelum mulai menulis kode. Seorang arsitek perangkat lunak harus tahu alat apa yang dipakai dan di mana meletakkannya.

Lingkungan Pengembangan: ReactJS dengan Vite
Routing: Tidak menggunakan routing karena aplikasi hanya 1 halaman
Styling: CSS Murni & Inline CSS
Manajemen State: useState
AI Code Editor / LLM Assistant: ChatGPT
Alasan Pemisahan Komponen

Saya membuat aplikasi Buku Tabungan Digital menggunakan ReactJS dengan tujuan untuk mencatat pemasukan dan pengeluaran uang secara sederhana. Saya menggunakan useState untuk menyimpan data transaksi, jumlah uang, dan jenis transaksi.

Struktur aplikasi dibuat sederhana agar mudah dipahami pemula. Semua kode sementara diletakkan di App.jsx karena proyek masih sederhana dan hanya memiliki satu halaman utama.

Fitur utama yang dibuat:

Menambah transaksi
Menghapus transaksi
Menghitung total saldo otomatis
Menghitung total pemasukan
Menghitung total pengeluaran
Reset semua data transaksi
🗣️ 2. Strategi Prompting

Vibecoding membutuhkan kemampuan komunikasi yang jelas dengan AI. Tuliskan 1 atau 2 prompt andalan yang kamu gunakan untuk membangun fitur kompleks.

Prompt 1 (Fokus pada Logika / State)

"Bantu buatkan aplikasi buku tabungan digital menggunakan ReactJS dengan fitur tabungan awal, tambah tabungan, dan pengeluaran menggunakan useState."

Prompt 2 (Fokus pada UI / Styling)

"Bikin tampilan ReactJS persis seperti aplikasi tabungan modern dengan warna hijau, card saldo, riwayat transaksi, dan tombol hapus."

Hasil Evaluasi Prompt

AI tidak langsung memberikan hasil yang benar karena ada beberapa error pada bagian state dan kategori transaksi. Saya harus memperbaiki prompt dan meminta AI mengecek ulang bagian handleSimpan agar tidak terjadi error pada variabel kategori.

Selain itu saya juga meminta AI untuk memperbaiki tampilan agar lebih mirip aplikasi mobile modern.

🐛 3. Log Problem Solving

Programmer sejati belajar dari error warna merah. Ceritakan minimal 1 masalah/bug paling menantang yang kamu temui selama satu pekan ini.

Deskripsi Error / Bug:
Error terjadi pada bagian kategori di dalam function handleSimpan. Program menampilkan error merah sehingga aplikasi tidak berjalan.

Saya mengalami error ketika menambahkan transaksi baru karena variabel kategori dianggap bermasalah oleh React/Vite.

Langkah Investigasi:
Saya membaca pesan error di terminal dan mencoba mengecek bagian function handleSimpan. Saya juga mencoba melihat kurung kurawal dan penempatan variabel.

Saya mengecek satu per satu bagian function dan mencoba mengganti let kategori menjadi const kategori.

Kolaborasi dengan AI:
Saya meminta bantuan AI untuk mengecek seluruh kode ReactJS dan memperbaiki bagian yang error tanpa merusak fitur lainnya.

"Tolong perbaiki coding ReactJS saya yang error di bagian kategori dan cek seluruh syntax agar tidak ada error lagi."

Solusi Akhir:
Ternyata error terjadi karena penulisan variabel kategori dan struktur function yang kurang tepat. Solusinya adalah mengganti logika menjadi conditional ternary dan memastikan semua kurung kurawal tertutup dengan benar.

Saya menggunakan const kategori = tipe === ... agar kode lebih aman dan tidak error lagi.

🎯 4. Refleksi Pribadi

Setelah 1 pekan mengerjakan proyek ini dengan metode Vibecoding, pelajaran berharga apa yang kamu dapatkan tentang peran manusia sebagai 'Arsitek' dibandingkan AI sebagai 'Asisten Pengetik'?

Saya belajar bahwa AI bisa membantu membuat coding lebih cepat, tetapi manusia tetap harus memahami logika program dan mengecek error secara teliti. AI membantu sebagai asisten pengetik dan pemberi solusi, sedangkan manusia tetap menjadi pengarah utama dalam membuat aplikasi. Saya juga belajar membaca error ReactJS dan memahami penggunaan useState untuk mengatur data aplikasi.