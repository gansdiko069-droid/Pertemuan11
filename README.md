# 🛒 ShopCatalog — Mobile Product Catalog (REST API Integration)

Aplikasi katalog produk berbasis mobile yang dibangun menggunakan **React Native** dan **Expo Framework**. Proyek ini dibuat untuk memenuhi tugas **Topik 11** dengan fokus utama pada integrasi REST API, penanganan penstatusan antarmuka (*3-State UI*), serta penyaringan data secara lokal (*client-side filtering*).

Aplikasi ini telah lolos pengujian langsung pada perangkat fisik (*Physical Device*) menggunakan Expo Go dan dirancang dengan standar performa yang optimal untuk portofolio GitHub.

---

## 📝 Deskripsi Aplikasi & Cakupan Fitur

ShopCatalog melakukan konsumsi data dinamis dari **FakeStore API** (`https://fakestoreapi.com/products`). Aplikasi ini mengimplementasikan manajemen state asinkronus untuk menangani siklus data secara aman dan interaktif, memastikan aplikasi tidak *crash* meskipun terjadi gangguan jaringan.

Berikut adalah pemenuhan kriteria fitur sesuai dengan *Mission Briefing*:

### 🔹 Level 1 — Fitur Wajib (Core)
* [x] **Async/Await API Fetching:** Mengambil data katalog dari REST API secara asinkronus menggunakan library `axios`.
* [x] **Controlled useEffect:** Pemanggilan fungsi fetch terkunci sekali saja saat komponen pertama kali di-*mount* dengan dependency array (`[]`).
* [x] **3 Kondisi UI (State Management):**
  * **Loading:** Menampilkan spinner `ActivityIndicator` dan teks *"Memuat produk..."* saat data sedang diunduh.
  * **Error:** Menampilkan pesan *"Gagal memuat produk. Periksa koneksi internetmu."* saat jaringan terputus.
  * **Success:** Menampilkan data katalog secara utuh ketika transmisi sukses.
* [x] **Robust Error Handling:** Menggunakan arsitektur `try / catch / finally` di mana indikator loading dijamin mati pada blok `finally`.
* [x] **Optimasi FlatList:** Merender daftar produk menggunakan `FlatList` dengan pengaturan properti `keyExtractor`, `initialNumToRender`, dan `windowSize` untuk menghemat RAM.
* [x] **Kartu Produk Kaya Field:** Setiap kartu produk menampilkan 4 field informasi: Gambar produk (`Image`), Judul/Title, Harga (`Price`), dan Rating Bintang (`Rate` & `Count`).
* [x] **Tombol Retry Fungsional:** Menyediakan tombol **🔄 Coba Lagi** yang berfungsi memanggil ulang fungsi API fetch secara bersih ketika ditekan saat mode error.

### 🟡 Level 2 — Pengembangan (Dipilih 3 Fitur)
* [x] **🔄 Pull-to-Refresh:** Pengguna dapat menarik layar ke bawah (*pull down*) untuk memicu `RefreshControl` guna memperbarui katalog produk dari API.
* [x] **🔎 Search / Filter:** Menyediakan `TextInput` di bagian atas untuk menyaring daftar produk berdasarkan judul secara *real-time* langsung di memori lokal (*client-side*).
* [x] **🎨 Empty State:** Tampilan antarmuka yang ramah (*User Friendly*) berupa pesan *"🔍 Produk tidak ditemukan"* apabila hasil pencarian atau filter teks tidak cocok, sehingga mencegah layar menjadi kosong (*blank*).

---

## 🛠️ Tech Stack
* **Core Framework:** React Native (Expo Managed Workflow)
* **HTTP Client:** Axios (REST API Integration)
* **Data Source:** [FakeStore API](https://fakestoreapi.com/)
* **Bahasa Pemrograman:** JavaScript (ES6+)

---

## 📱 Screenshots Pengujian (Expo Go / HP Fisik)

> *Catatan: Simpan file gambar screenshot dari HP kamu ke dalam folder `./assets/screenshots/` agar muncul di halaman GitHub.*

### 1. 3-State UI (Kondisi Wajib Level 1)
Menunjukkan tiga kondisi layar aplikasi: saat memuat data, saat data berhasil tampil, dan saat koneksi dimatikan (mode pesawat) untuk memicu tombol *Retry*.

| ⏳ State: Loading | ✅ State: Success | 😢 State: Error / Retry |
| :---: | :---: | :---: |
| ![Loading](./assets/foto.png) | ![Success](./assets/foto2.png) | ![Error](./assets/foto3.png) |


## 🚀 Cara Menjalankan Proyek

### 🌐 1. Lewat Expo Snack (Instan Tanpa Instalasi)
Kamu bisa meninjau kode program dan mencoba aplikasinya langsung di browser melalui tautan berikut:  
🔗 **[Buka Aplikasi di Expo Snack](https://snack.expo.dev/@diko-dev/tactless-blue-cereal)**
