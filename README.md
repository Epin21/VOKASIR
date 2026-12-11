# VOKASIR — Sistem Kasir Kantin

## Deskripsi
**VOKASIR** adalah aplikasi sistem kasir kantin berbasis terminal (*Command Line Interface* / CLI) yang dibangun menggunakan **TypeScript** dan **Node.js**. Aplikasi ini dirancang untuk membantu pengelolaan data menu/barang kantin (Create, Read, Update, Delete, dan Search) secara terstruktur dengan validasi input, serta dilengkapi kerangka menu transaksi kasir untuk pengembangan tahap berikutnya.

## Anggota Tim

| No | Nama | NIM | Akun GitHub |
|----|------|-----|-------------|
| 1 | Dhia Mirza Handhiono | 263140701111043 | [@Mirzuw27](https://github.com/Mirzuw27) |
| 2 | Melviano Putra Anugrah | 263140701111051 | [@Epin21](https://github.com/Epin21) |
| 3 | Ahmad Faris Abdurrasyid | 263140701111055 | [@raysheet](https://github.com/raysheet) |

## Cara Instal & Menjalankan

### Prasyarat
- [Node.js](https://nodejs.org/) (disarankan versi LTS) & npm

### Langkah Instalasi
1. Clone repositori ini:
   ```bash
   git clone https://github.com/Epin21/VOKASIR.git
   cd VOKASIR
   ```
2. Pasang dependensi:
   ```bash
   npm install
   ```
3. Kompilasi kode TypeScript ke JavaScript:
   ```bash
   npx tsc
   ```
4. Jalankan aplikasi:
   ```bash
   node dist/index.js
   ```

## Daftar Fitur

1. **Menu Utama**
   - Navigasi ke menu **Kelola Barang**, **Transaksi**, dan **Keluar**.
2. **Kelola Barang (CRUD & Search)**
   - **Lihat Daftar Barang (Read):** Menampilkan seluruh daftar menu/barang kantin dalam format tabel (ID, nama, kategori, harga, stok, dan status ketersediaan).
   - **Tambah Barang Baru (Create):** Menambahkan barang baru dengan ID otomatis, pengecekan duplikasi nama, serta validasi teks, harga (bilangan bulat > 0), dan stok (bilangan bulat ≥ 0).
   - **Lihat Detail Barang berdasarkan ID (Read by ID):** Menampilkan rincian lengkap satu barang berdasarkan ID yang dimasukkan.
   - **Ubah Data Barang (Update):** Memperbarui nama, kategori, harga, dan stok barang berdasarkan ID (kolom dapat dikosongkan untuk mempertahankan nilai lama) beserta validasi input.
   - **Hapus Barang (Delete):** Menghapus data barang berdasarkan ID dengan menampilkan detail barang terlebih dahulu dan meminta konfirmasi `Y/N`.
   - **Cari Barang (Search & Filter):** Mencari barang berdasarkan kata kunci nama/kategori dengan opsi filter tambahan (tanpa filter, kategori, rentang harga, atau status ketersediaan) serta menampilkan ringkasan statistik hasil pencarian (jumlah tersedia, total stok, rata-rata harga, dan nilai persediaan).
3. **Transaksi** *(Tahap Berikutnya)*
   - Kerangka menu untuk fitur transaksi dan pembayaran kasir.

## Pembagian Tugas dan Kontribusi

| Nama | Akun GitHub | Fitur / Bagian Kode yang Dikerjakan | Link Pull Request Utama |
|------|-------------|---------------------------------------|---------------------------|
| Dhia Mirza Handhiono | @Mirzuw27 | Fitur DELETE (`menuHapusBarang`, konfirmasi Y/N) dan tampilan hasil Search: `hitungRingkasanHasil`, `tampilHasilPencarian` | https://github.com/Epin21/VOKASIR/pull/20 |
| Melviano Putra Anugrah | @Epin21 | Fitur UPDATE (`menuUbahBarang`) dan menu Search (`menuCariBarang`) beserta sambungannya ke sub-menu Kelola Barang | https://github.com/Epin21/VOKASIR/pull/21 |
| Ahmad Faris Abdurrasyid | @raysheet | Logika UPDATE, DELETE & SEARCH: `cariIndexBarang` (`findIndex`), `namaDipakaiBarangLain`, `validasiKonfirmasi`, `ubahBarang`, `hapusBarang` (`splice`), serta `cariBarangByKataKunci`, `filterByKategori`, `filterByRentangHarga`, `filterByStatus` (`filter`) | https://github.com/Epin21/VOKASIR/pull/19 |

## Screenshot

> **Catatan:** Tambahkan file gambar tangkapan layar aplikasi (misalnya `docs/screenshot-menu.png`), lalu sesuaikan tautan di bawah ini.

![Tampilan Aplikasi VOKASIR](docs/screenshot-menu.png)

```text
Selamat datang di VOKASIR - Sistem Kasir Kantin!

==============================
   VOKASIR - KASIR VOKANTIN
==============================
 1. Kelola Barang
 2. Transaksi
 3. Keluar
------------------------------
Pilih menu [1-3]: 1

==============================
      KELOLA BARANG
==============================
 1. Lihat Daftar Barang
 2. Tambah Barang Baru (Create)
 3. Lihat Detail Barang (berdasarkan ID)
 4. Ubah Data Barang (Update)
 5. Hapus Barang (Delete)
 6. Cari Barang (Search)
 7. Kembali ke Menu Utama
------------------------------
Pilih sub-menu [1-7]:
```
