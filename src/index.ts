// VOKASIR — Sistem Kasir Kantin
import * as readline from "readline";

// Struktur data barang / menu kantin
export interface Barang {
    readonly id: number;
    nama: string;
    kategori: string;
    harga: number;
    stok: number;
    tersedia: boolean;
}

// Struktur data item dalam keranjang belanja
export interface KeranjangItem {
    idBarang: number;
    namaBarang: string;
    harga: number;
    qty: number;
    subtotal: number;
}

// Struktur data riwayat transaksi pembayaran
export interface Transaksi {
    readonly idTransaksi: number;
    tanggal: string;
    items: KeranjangItem[];
    subtotalBelanja: number;
    promo: number;
    totalBayar: number;
    metodePembayaran: string;
    nominalBayar: number;
    kembalian: number;
}

// Array data awal barang kantin
export const daftarBarang: Barang[] = [
    { id: 1, nama: "Nasi Goreng", kategori: "Makanan", harga: 15000, stok: 20, tersedia: true },
    { id: 2, nama: "Mie Ayam", kategori: "Makanan", harga: 13000, stok: 15, tersedia: true },
    { id: 3, nama: "Es Teh Manis", kategori: "Minuman", harga: 5000, stok: 30, tersedia: true },
    { id: 4, nama: "Jus Jeruk", kategori: "Minuman", harga: 8000, stok: 0, tersedia: false },
    { id: 5, nama: "Risol Mayo", kategori: "Snack", harga: 5000, stok: 25, tersedia: true },
    { id: 6, nama: "Kentang Goreng", kategori: "Snack", harga: 10000, stok: 10, tersedia: true },
];

// Array keranjang belanja sementara untuk transaksi aktif
export let keranjang: KeranjangItem[] = [];

// Array riwayat seluruh transaksi yang telah selesai
export const riwayatTransaksi: Transaksi[] = [];

// Penomoran ID otomatis untuk barang dan transaksi baru
export let nextIdBarang: number = daftarBarang.length + 1;
export let nextIdTransaksi: number = 1;

// 3. FUNGSI-FUNGSI BERTIPE (VALIDASI, PROSES, & TAMPILAN)

// Fungsi validasi harga barang
export function validasiHarga(harga: number): boolean {
    if (harga > 0 && Number.isInteger(harga)) {
        return true;
    } else {
        return false;
    }
}

// Fungsi validasi stok barang
export function validasiStok(stok: number): boolean {
    if (stok >= 0 && Number.isInteger(stok)) {
        return true;
    } else {
        return false;
    }
}
// ===== FITUR CREATE: VALIDASI INPUT =====

// Fungsi validasi teks (nama/kategori): tidak boleh kosong atau hanya spasi
export function validasiTeks(teks: string): boolean {
    return teks.trim() !== "";
}

// Fungsi mengubah input teks menjadi angka bulat, mengembalikan NaN jika bukan angka bulat
export function ubahKeAngka(teks: string): number {
    const bersih: string = teks.trim();
    if (/^-?\d+$/.test(bersih)) {
        return Number(bersih);
    }
    return NaN;
}

// Fungsi mengecek apakah nama barang sudah terdaftar (huruf besar/kecil dianggap sama)
export function namaSudahAda(nama: string): boolean {
    const namaCari: string = nama.trim().toLowerCase();

    for (const barang of daftarBarang) {
        if (barang.nama.toLowerCase() === namaCari) {
            return true;
        }
    }

    return false;
}
// Fungsi menampilkan seluruh daftar barang
export function tampilDaftarBarang(): void {
    console.log("\n DAFTAR BARANG KANTIN\n");

    // Kasus tepi: tidak ada data barang yang bisa ditampilkan
    if (daftarBarang.length === 0) {
        console.log(" Belum ada data barang.");
        return;
    }

    console.log(" ID  Nama              Kategori   Harga        Stok  Status");
    console.log(" --  ----              --------   -----        ----  ------");

    for (let i: number = 0; i < daftarBarang.length; i++) {
        const barang: Barang | undefined = daftarBarang[i];
        if (barang !== undefined) {
            const status: string = barang.tersedia ? "Ada" : "Habis";
            const hargaFormat: string = "Rp " + barang.harga.toLocaleString("id-ID");
            console.log(
                ` ${String(barang.id).padEnd(3)} ${barang.nama.padEnd(17)} ${barang.kategori.padEnd(10)} ${hargaFormat.padEnd(12)} ${String(barang.stok).padStart(4)}  ${status}`
            );
        }
    }
}
// Fungsi validasi ID barang: harus bilangan bulat lebih dari 0
export function validasiId(id: number): boolean {
    return id > 0 && Number.isInteger(id);
}

// Fungsi mencari satu barang berdasarkan ID dengan find, mengembalikan undefined jika tidak ada
export function cariBarangById(id: number): Barang | undefined {
    return daftarBarang.find((barang: Barang): boolean => barang.id === id);
}

// Fungsi menampilkan detail lengkap satu barang
export function tampilDetailBarang(barang: Barang): void {
    const status: string = barang.tersedia ? "Ada" : "Habis";
    const hargaFormat: string = "Rp " + barang.harga.toLocaleString("id-ID");

    console.log("\n DETAIL BARANG");
    console.log(" ------------------------------");
    console.log(` ID        : ${barang.id}`);
    console.log(` Nama      : ${barang.nama}`);
    console.log(` Kategori  : ${barang.kategori}`);
    console.log(` Harga     : ${hargaFormat}`);
    console.log(` Stok      : ${barang.stok}`);
    console.log(` Status    : ${status}`);
}
// ===== FITUR SEARCH: LOGIKA PENCARIAN DAN FILTER =====

// Fungsi mencari barang berdasarkan kata kunci pada nama atau kategori (tidak sensitif huruf besar/kecil)
// Kata kunci kosong berarti semua barang ikut terambil
export function cariBarangByKataKunci(kataKunci: string): Barang[] {
    const keyword: string = kataKunci.trim().toLowerCase();

    // filter() menyaring array dan mengembalikan array baru berisi barang yang cocok saja
    return daftarBarang.filter((barang: Barang): boolean => {
        return barang.nama.toLowerCase().includes(keyword) || barang.kategori.toLowerCase().includes(keyword);
    });
}

// Fungsi menyaring daftar barang berdasarkan kategori (huruf besar/kecil dianggap sama)
export function filterByKategori(daftar: Barang[], kategori: string): Barang[] {
    const kategoriCari: string = kategori.trim().toLowerCase();

    return daftar.filter((barang: Barang): boolean => barang.kategori.toLowerCase() === kategoriCari);
}

// Fungsi menyaring daftar barang berdasarkan rentang harga (batas minimum dan maksimum ikut dihitung)
export function filterByRentangHarga(daftar: Barang[], hargaMin: number, hargaMax: number): Barang[] {
    return daftar.filter((barang: Barang): boolean => barang.harga >= hargaMin && barang.harga <= hargaMax);
}

// Fungsi menyaring daftar barang berdasarkan status ketersediaan (true = tersedia, false = habis)
export function filterByStatus(daftar: Barang[], tersedia: boolean): Barang[] {
    return daftar.filter((barang: Barang): boolean => barang.tersedia === tersedia);
}

// Fungsi mengambil daftar kategori unik yang ada pada data barang
export function ambilDaftarKategori(): string[] {
    const hasil: string[] = [];

    // Telusuri semua barang, simpan kategori yang belum pernah dicatat
    for (const barang of daftarBarang) {
        const sudahAda: boolean = hasil.some(
            (kategori: string): boolean => kategori.toLowerCase() === barang.kategori.toLowerCase()
        );
        if (!sudahAda) {
            hasil.push(barang.kategori);
        }
    }

    return hasil;
}

// Fungsi menjumlahkan seluruh subtotal item di keranjang
export function hitungTotal(items: KeranjangItem[]): number {
    let total: number = 0;

    for (let i: number = 0; i < items.length; i++) {
        const item: KeranjangItem | undefined = items[i];
        if (item !== undefined) {
            total += item.subtotal;
        }
    }

    return total;
}

// Fungsi menghitung total bayar setelah dikurangi promo/diskon (%)
export function hitungTotalBayar(totalBelanja: number, persenPromo: number): number {
    if (persenPromo > 0 && persenPromo <= 100) {
        const potongan: number = totalBelanja * (persenPromo / 100);
        return totalBelanja - potongan;
    } else {
        return totalBelanja;
    }
}

// Fungsi menghitung uang kembalian pelanggan
export function hitungKembalian(nominalBayar: number, totalBayar: number): number {
    return nominalBayar - totalBayar;
}

// ===== FITUR SEARCH: TAMPILAN HASIL DAN RINGKASAN =====

// Struktur data ringkasan statistik dari hasil pencarian
export interface RingkasanHasil {
    totalStok: number;
    jumlahTersedia: number;
    nilaiPersediaan: number;
    rataRataHarga: number;
}

// Fungsi menghitung ringkasan (total stok, jumlah tersedia, nilai persediaan, rata-rata harga) dari hasil pencarian
export function hitungRingkasanHasil(hasil: Barang[]): RingkasanHasil {
    let totalStok: number = 0;
    let totalHarga: number = 0;
    let nilaiPersediaan: number = 0;
    let jumlahTersedia: number = hasil.length;

    for (const barang of hasil) {
        totalStok += barang.stok;
        totalHarga += barang.harga;

        // Nilai persediaan satu barang = harga dikali stok
        let nilaiBarang: number = barang.harga;
        nilaiBarang *= barang.stok;
        nilaiPersediaan += nilaiBarang;

        // Barang yang habis dikurangkan dari jumlah barang tersedia
        if (!barang.tersedia) {
            jumlahTersedia -= 1;
        }
    }

    // Kasus tepi: rata-rata hanya dihitung jika ada data (hindari pembagian dengan nol)
    let rataRataHarga: number = 0;
    if (hasil.length > 0) {
        rataRataHarga = totalHarga;
        rataRataHarga /= hasil.length;
        rataRataHarga = Math.floor(rataRataHarga);
        // Operator modulus: bulatkan ke bawah menjadi kelipatan Rp 100
        rataRataHarga -= rataRataHarga % 100;
    }

    return { totalStok, jumlahTersedia, nilaiPersediaan, rataRataHarga };
}

// Fungsi menampilkan hasil pencarian: jumlah hasil, tabel barang, dan ringkasan (atau pesan jika tidak ditemukan)
export function tampilHasilPencarian(hasil: Barang[], kataKunci: string, keteranganFilter: string): void {
    const tampilKunci: string = kataKunci === "" ? "(semua barang)" : `"${kataKunci}"`;

    console.log("\n HASIL PENCARIAN");
    console.log(` Kata kunci : ${tampilKunci}`);
    console.log(` Filter     : ${keteranganFilter}`);

    // Kasus tepi: tidak ada barang yang cocok dengan kata kunci dan filter
    if (hasil.length === 0) {
        console.log("\n [Info] Barang tidak ditemukan. Coba ubah kata kunci atau filter.");
        return;
    }

    console.log(`\n Ditemukan ${hasil.length} barang:\n`);
    console.log(" No  ID  Nama              Kategori   Harga        Stok  Status");
    console.log(" --  --  ----              --------   -----        ----  ------");

    // forEach menelusuri hasil dan mencetak satu baris untuk setiap barang
    hasil.forEach((barang: Barang, urutan: number): void => {
        const status: string = barang.tersedia ? "Ada" : "Habis";
        const hargaFormat: string = "Rp " + barang.harga.toLocaleString("id-ID");
        console.log(
            ` ${String(urutan + 1).padEnd(3)} ${String(barang.id).padEnd(3)} ${barang.nama.padEnd(17)} ${barang.kategori.padEnd(10)} ${hargaFormat.padEnd(12)} ${String(barang.stok).padStart(4)}  ${status}`
        );
    });

    // Tampilkan ringkasan statistik dari seluruh hasil
    const ringkasan: RingkasanHasil = hitungRingkasanHasil(hasil);
    console.log("\n RINGKASAN HASIL");
    console.log(" ------------------------------");
    console.log(` Jumlah hasil     : ${hasil.length} barang (${ringkasan.jumlahTersedia} tersedia)`);
    console.log(` Total stok       : ${ringkasan.totalStok}`);
    console.log(` Rata-rata harga  : Rp ${ringkasan.rataRataHarga.toLocaleString("id-ID")}`);
    console.log(` Nilai persediaan : Rp ${ringkasan.nilaiPersediaan.toLocaleString("id-ID")}`);
}

// ===== FITUR CREATE: LOGIKA TAMBAH BARANG =====
// Fungsi membuat barang baru, memberi ID otomatis, lalu menyimpannya ke array daftarBarang
export function tambahBarang(nama: string, kategori: string, harga: number, stok: number): Barang {
    const barangBaru: Barang = {
        id: nextIdBarang,
        nama: nama,
        kategori: kategori,
        harga: harga,
        stok: stok,
        tersedia: stok > 0,
    };

    daftarBarang.push(barangBaru);
    nextIdBarang++;

    return barangBaru;
}

// ===== FITUR UPDATE & DELETE: LOGIKA UBAH DAN HAPUS BARANG =====

// Fungsi mencari posisi (index) barang di array dengan findIndex, mengembalikan -1 jika tidak ada
export function cariIndexBarang(id: number): number {
    return daftarBarang.findIndex((barang: Barang): boolean => barang.id === id);
}

// Fungsi mengecek apakah nama sudah dipakai barang LAIN (barang dengan ID idAbaikan tidak dihitung)
export function namaDipakaiBarangLain(nama: string, idAbaikan: number): boolean {
    const namaCari: string = nama.trim().toLowerCase();

    // Periksa setiap barang, lewati barang yang sedang diubah itu sendiri
    for (const barang of daftarBarang) {
        if (barang.id !== idAbaikan && barang.nama.toLowerCase() === namaCari) {
            return true;
        }
    }

    return false;
}

// Fungsi validasi jawaban konfirmasi: hanya boleh Y atau N (huruf besar/kecil dianggap sama)
export function validasiKonfirmasi(jawaban: string): boolean {
    const bersih: string = jawaban.trim().toLowerCase();
    return bersih === "y" || bersih === "n";
}

// Fungsi mengubah data barang berdasarkan ID, mengembalikan false jika ID tidak ditemukan
export function ubahBarang(id: number, nama: string, kategori: string, harga: number, stok: number): boolean {
    const index: number = cariIndexBarang(id);
    const barang: Barang | undefined = daftarBarang[index];

    // Kasus tepi: ID tidak ada di dalam array
    if (index === -1 || barang === undefined) {
        return false;
    }

    // Timpa nilai lama dengan nilai baru, status tersedia mengikuti stok
    barang.nama = nama;
    barang.kategori = kategori;
    barang.harga = harga;
    barang.stok = stok;
    barang.tersedia = stok > 0;

    return true;
}

// Fungsi menghapus barang berdasarkan ID dengan splice, mengembalikan barang yang dihapus (undefined jika ID tidak ada)
export function hapusBarang(id: number): Barang | undefined {
    const index: number = cariIndexBarang(id);

    // Kasus tepi: ID tidak ada di dalam array
    if (index === -1) {
        return undefined;
    }

    // splice(index, 1) membuang tepat satu elemen sehingga array tetap konsisten
    const terhapus: Barang[] = daftarBarang.splice(index, 1);
    return terhapus[0];
}
// 4. UTILITAS INPUT TERMINAL (READLINE)

// Inisialisasi antarmuka readline untuk membaca input dari terminal
const rl: readline.Interface = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

// Fungsi bantu untuk meminta input pengguna secara asynchronous
function tanya(pertanyaan: string): Promise<string> {
    return new Promise<string>((resolve) => {
        rl.question(pertanyaan, (jawaban: string) => {
            resolve(jawaban.trim());
        });
    });
}

// Fungsi interaktif untuk input penambahan barang baru (Fitur CREATE)
export async function menuTambahBarang(): Promise<void> {
    console.log("\n==============================");
    console.log("     TAMBAH BARANG BARU");
    console.log("==============================");

    const nama: string = await tanya("Masukkan Nama Barang   : ");
    if (!validasiTeks(nama)) {
        console.log("\n[Gagal] Nama barang tidak boleh kosong!");
        return;
    }

    if (namaSudahAda(nama)) {
        console.log(`\n[Gagal] Barang dengan nama "${nama.trim()}" sudah terdaftar!`);
        return;
    }

    const kategori: string = await tanya("Masukkan Kategori      : ");
    if (!validasiTeks(kategori)) {
        console.log("\n[Gagal] Kategori tidak boleh kosong!");
        return;
    }

    const inputHarga: string = await tanya("Masukkan Harga (Rp)    : ");
    const harga: number = ubahKeAngka(inputHarga);
    if (!validasiHarga(harga)) {
        console.log("\n[Gagal] Harga tidak valid! Harus berupa angka bilangan bulat lebih dari 0.");
        return;
    }

    const inputStok: string = await tanya("Masukkan Jumlah Stok   : ");
    const stok: number = ubahKeAngka(inputStok);
    if (!validasiStok(stok)) {
        console.log("\n[Gagal] Stok tidak valid! Harus berupa angka bilangan bulat 0 atau lebih.");
        return;
    }

    const barangBaru: Barang = tambahBarang(nama.trim(), kategori.trim(), harga, stok);
    console.log(`\n[Sukses] Barang "${barangBaru.nama}" (ID: ${barangBaru.id}) berhasil ditambahkan!`);
}

// Fungsi interaktif untuk melihat detail satu barang berdasarkan ID (Fitur READ)
export async function menuDetailBarang(): Promise<void> {
    console.log("\n==============================");
    console.log("   DETAIL BARANG (BY ID)");
    console.log("==============================");

    // Kasus tepi: tidak ada data barang sama sekali
    if (daftarBarang.length === 0) {
        console.log("\n[Info] Belum ada data barang yang tersimpan.");
        return;
    }

    const inputId: string = await tanya("Masukkan ID Barang      : ");
    const id: number = ubahKeAngka(inputId);
    if (!validasiId(id)) {
        console.log("\n[Gagal] ID tidak valid! Harus berupa angka bilangan bulat lebih dari 0.");
        return;
    }

    // Kasus tepi: ID valid tetapi tidak ada di daftar barang
    const barang: Barang | undefined = cariBarangById(id);
    if (barang === undefined) {
        console.log(`\n[Gagal] Barang dengan ID ${id} tidak ditemukan.`);
        return;
    }

    tampilDetailBarang(barang);
}

// Fungsi interaktif untuk mengubah data barang berdasarkan ID (Fitur UPDATE)
export async function menuUbahBarang(): Promise<void> {
    console.log("\n==============================");
    console.log("       UBAH DATA BARANG");
    console.log("==============================");

    // Kasus tepi: tidak ada data barang sama sekali
    if (daftarBarang.length === 0) {
        console.log("\n[Info] Belum ada data barang yang bisa diubah.");
        return;
    }

    const inputId: string = await tanya("Masukkan ID Barang      : ");
    const id: number = ubahKeAngka(inputId);
    if (!validasiId(id)) {
        console.log("\n[Gagal] ID tidak valid! Harus berupa angka bilangan bulat lebih dari 0.");
        return;
    }

    // Kasus tepi: ID valid tetapi tidak ada di daftar barang
    const barang: Barang | undefined = cariBarangById(id);
    if (barang === undefined) {
        console.log(`\n[Gagal] Barang dengan ID ${id} tidak ditemukan.`);
        return;
    }

    // Tampilkan nilai lama terlebih dahulu sebelum diubah
    console.log("\n Data saat ini:");
    tampilDetailBarang(barang);
    console.log("\n Tekan Enter (kosongkan) jika kolom tidak ingin diubah.\n");

    // Nilai awal = nilai lama, hanya berganti jika pengguna mengisi kolom
    let namaBaru: string = barang.nama;
    let kategoriBaru: string = barang.kategori;
    let hargaBaru: number = barang.harga;
    let stokBaru: number = barang.stok;

    const inputNama: string = await tanya(`Nama Baru     [${barang.nama}] : `);
    if (inputNama !== "") {
        // Nama baru tidak boleh sama dengan barang lain
        if (namaDipakaiBarangLain(inputNama, barang.id)) {
            console.log(`\n[Gagal] Barang dengan nama "${inputNama}" sudah terdaftar!`);
            return;
        }
        namaBaru = inputNama;
    }

    const inputKategori: string = await tanya(`Kategori Baru [${barang.kategori}] : `);
    if (inputKategori !== "") {
        kategoriBaru = inputKategori;
    }

    const inputHarga: string = await tanya(`Harga Baru    [${barang.harga}] : `);
    if (inputHarga !== "") {
        const harga: number = ubahKeAngka(inputHarga);
        if (!validasiHarga(harga)) {
            console.log("\n[Gagal] Harga tidak valid! Harus berupa angka bilangan bulat lebih dari 0.");
            return;
        }
        hargaBaru = harga;
    }

    const inputStok: string = await tanya(`Stok Baru     [${barang.stok}] : `);
    if (inputStok !== "") {
        const stok: number = ubahKeAngka(inputStok);
        if (!validasiStok(stok)) {
            console.log("\n[Gagal] Stok tidak valid! Harus berupa angka bilangan bulat 0 atau lebih.");
            return;
        }
        stokBaru = stok;
    }

    // Semua input lolos validasi, baru data benar-benar diubah
    const berhasil: boolean = ubahBarang(id, namaBaru, kategoriBaru, hargaBaru, stokBaru);
    if (berhasil) {
        console.log(`\n[Sukses] Barang dengan ID ${id} berhasil diubah!`);
        tampilDetailBarang(barang);
    } else {
        console.log(`\n[Gagal] Barang dengan ID ${id} tidak ditemukan.`);
    }
}

// 5. KERANGKA FITUR & MENU UTAMA

// Fungsi menampilkan pilihan menu utama VOKASIR
function tampilMenu(): void {
    console.log("\n==============================");
    console.log("   VOKASIR - KASIR VOKANTIN");
    console.log("==============================");
    console.log(" 1. Kelola Barang");
    console.log(" 2. Transaksi");
    console.log(" 3. Keluar");
    console.log("------------------------------");
}

// Fungsi interaktif untuk menghapus barang berdasarkan ID dengan konfirmasi Y/N (Fitur DELETE)
export async function menuHapusBarang(): Promise<void> {
    console.log("\n==============================");
    console.log("        HAPUS BARANG");
    console.log("==============================");

    // Kasus tepi: tidak ada data barang sama sekali
    if (daftarBarang.length === 0) {
        console.log("\n[Info] Belum ada data barang yang bisa dihapus.");
        return;
    }

    const inputId: string = await tanya("Masukkan ID Barang      : ");
    const id: number = ubahKeAngka(inputId);
    if (!validasiId(id)) {
        console.log("\n[Gagal] ID tidak valid! Harus berupa angka bilangan bulat lebih dari 0.");
        return;
    }

    // Kasus tepi: ID valid tetapi tidak ada di daftar barang
    const barang: Barang | undefined = cariBarangById(id);
    if (barang === undefined) {
        console.log(`\n[Gagal] Barang dengan ID ${id} tidak ditemukan.`);
        return;
    }

    // Tampilkan data yang akan dihapus agar pengguna tidak salah hapus
    tampilDetailBarang(barang);

    // Ulangi pertanyaan sampai pengguna menjawab Y atau N
    let jawaban: string = await tanya(`\nYakin ingin menghapus "${barang.nama}"? (Y/N): `);
    while (!validasiKonfirmasi(jawaban)) {
        console.log("[Gagal] Jawaban tidak valid! Ketik Y untuk ya atau N untuk tidak.");
        jawaban = await tanya("Yakin ingin menghapus? (Y/N): ");
    }

    // Jawaban N: batalkan penghapusan, data tidak berubah
    if (jawaban.toLowerCase() === "n") {
        console.log("\n[Info] Penghapusan dibatalkan.");
        return;
    }

    // Jawaban Y: hapus barang dari array
    const terhapus: Barang | undefined = hapusBarang(id);
    if (terhapus !== undefined) {
        console.log(`\n[Sukses] Barang "${terhapus.nama}" (ID: ${terhapus.id}) berhasil dihapus!`);
    } else {
        console.log(`\n[Gagal] Barang dengan ID ${id} tidak ditemukan.`);
    }
}
// Fungsi interaktif untuk mencari barang dengan kata kunci dan filter tambahan (Fitur SEARCH)
export async function menuCariBarang(): Promise<void> {
    console.log("\n==============================");
    console.log("        CARI BARANG");
    console.log("==============================");

    // Kasus tepi: tidak ada data barang sama sekali
    if (daftarBarang.length === 0) {
        console.log("\n[Info] Belum ada data barang yang bisa dicari.");
        return;
    }

    const kataKunci: string = await tanya("Kata kunci (Enter = semua) : ");

    console.log("\n Filter tambahan:");
    console.log(" 1. Tanpa filter");
    console.log(" 2. Kategori");
    console.log(" 3. Rentang harga");
    console.log(" 4. Status ketersediaan");
    const pilihanFilter: string = await tanya("Pilih filter [1-4]: ");

    // Hasil awal: semua barang yang cocok dengan kata kunci, lalu disaring sesuai filter
    let hasil: Barang[] = cariBarangByKataKunci(kataKunci);
    let keteranganFilter: string = "Tanpa filter";

    switch (pilihanFilter) {
        case "1": {
            // Tanpa filter tambahan, hasil tetap berdasarkan kata kunci saja
            break;
        }
        case "2": {
            console.log(` Kategori tersedia: ${ambilDaftarKategori().join(", ")}`);
            const kategori: string = await tanya("Masukkan kategori : ");
            if (!validasiTeks(kategori)) {
                console.log("\n[Gagal] Kategori tidak boleh kosong!");
                return;
            }
            hasil = filterByKategori(hasil, kategori);
            keteranganFilter = `Kategori "${kategori}"`;
            break;
        }
        case "3": {
            const inputMin: string = await tanya("Harga minimum (Rp)  : ");
            const inputMax: string = await tanya("Harga maksimum (Rp) : ");
            const hargaMin: number = ubahKeAngka(inputMin);
            const hargaMax: number = ubahKeAngka(inputMax);

            // Nested 3 tingkat: switch -> if (angka valid) -> if (rentang benar)
            if (hargaMin >= 0 && Number.isInteger(hargaMin) && validasiHarga(hargaMax)) {
                if (hargaMin <= hargaMax) {
                    hasil = filterByRentangHarga(hasil, hargaMin, hargaMax);
                    keteranganFilter = `Harga Rp ${hargaMin.toLocaleString("id-ID")} - Rp ${hargaMax.toLocaleString("id-ID")}`;
                } else {
                    console.log("\n[Gagal] Harga minimum tidak boleh lebih besar dari harga maksimum!");
                    return;
                }
            } else {
                console.log("\n[Gagal] Harga tidak valid! Minimum 0 atau lebih, maksimum lebih dari 0 (bilangan bulat).");
                return;
            }
            break;
        }
        case "4": {
            console.log(" 1. Tersedia");
            console.log(" 2. Habis");
            const pilihanStatus: string = await tanya("Pilih status [1-2]: ");
            if (pilihanStatus === "1") {
                hasil = filterByStatus(hasil, true);
                keteranganFilter = "Status Tersedia";
            } else if (pilihanStatus === "2") {
                hasil = filterByStatus(hasil, false);
                keteranganFilter = "Status Habis";
            } else {
                console.log("\n[Gagal] Pilihan status tidak valid! Masukkan 1 atau 2.");
                return;
            }
            break;
        }
        default: {
            console.log("\n[Gagal] Pilihan filter tidak valid! Masukkan angka 1 sampai 4.");
            return;
        }
    }

    // Tampilkan hasil akhir beserta jumlah dan ringkasannya
    tampilHasilPencarian(hasil, kataKunci, keteranganFilter);
}

// Fungsi menampilkan pilihan sub-menu Kelola Barang
function tampilMenuKelolaBarang(): void {
    console.log("\n==============================");
    console.log("      KELOLA BARANG");
    console.log("==============================");
    console.log(" 1. Lihat Daftar Barang");
    console.log(" 2. Tambah Barang Baru (Create)");
    console.log(" 3. Lihat Detail Barang (berdasarkan ID)");
    console.log(" 4. Ubah Data Barang (Update)");
    console.log(" 5. Hapus Barang (Delete)");
    console.log(" 6. Cari Barang (Search)");
    console.log(" 7. Kembali ke Menu Utama");
    console.log("------------------------------");
}

// Fungsi sub-menu Kelola Barang
async function kelolaBarang(): Promise<void> {
    let kembali: boolean = false;

    while (!kembali) {
        tampilMenuKelolaBarang();
        const pilihan: string = await tanya("Pilih sub-menu [1-7]: ");

        switch (pilihan) {
            case "1": {
                tampilDaftarBarang();
                break;
            }
            case "2": {
                await menuTambahBarang();
                break;
            }
            case "3": {
                await menuDetailBarang();
                break;
            }
            case "4": {
                await menuUbahBarang();
                break;
            }
            case "5": {
                await menuHapusBarang();
                break;
            }
            case "6": {
                await menuCariBarang();
                break;
            }
            case "7": {
                kembali = true;
                break;
            }
            default: {
                console.log("\nPilihan tidak valid. Silakan masukkan angka 1 sampai 7.");
                break;
            }
        }
    }
}


// Kerangka fungsi Transaksi
function transaksi(): void {
    console.log("\n[Info] Fitur Transaksi & Pembayaran akan diimplementasikan pada tahap berikutnya.");
}

// Fungsi utama yang menjalankan perulangan menu sampai pengguna keluar
async function main(): Promise<void> {
    console.log("Selamat datang di VOKASIR - Sistem Kasir Kantin!");

    let berjalan: boolean = true;

    // Perulangan utama program selama status berjalan bernilai true
    while (berjalan) {
        tampilMenu();
        const pilihan: string = await tanya("Pilih menu [1-3]: ");

        // Seleksi kondisi pilihan menu utama
        switch (pilihan) {
            case "1": {
                await kelolaBarang();
                break;
            }
            case "2": {
                transaksi();
                break;
            }
            case "3": {
                berjalan = false;
                console.log("\nTerima kasih telah menggunakan VOKASIR!");
                break;
            }
            default: {
                console.log("\nPilihan tidak valid. Silakan masukkan angka 1, 2, atau 3.");
                break;
            }
        }
    }

    // Menutup stream readline setelah program selesai
    rl.close();
}

// Menjalankan fungsi utama program
main();
