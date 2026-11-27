// Materi 2 — Function Declaration dan Pemanggilan Fungsi (modul hal. 4–5)

// Bentuk umum:
// function namaFungsi() {
//   // perintah yang dijalankan
// }

console.log("=== MEMBUAT DAN MEMANGGIL FUNCTION ===");

function tampilkanInformasi() {
  console.log("Program pengolahan nilai siswa");
}

// Kode di atas baru mendefinisikan fungsi.
// Perintah di dalamnya belum jalan sampai fungsi dipanggil:
tampilkanInformasi();

console.log("\n=== MEMANGGIL FUNCTION LEBIH DARI SATU KALI ===");

function tampilkanGaris() {
  console.log("--------------------");
}

tampilkanGaris();
console.log("Data Nilai Siswa");
tampilkanGaris();

console.log("\n=== PENAMAAN FUNCTION (kata kerja + camelCase) ===");

function hitungTotalBelanja() {
  console.log("Menghitung total belanja...");
}

function tampilkanDaftarSiswa() {
  console.log("Menampilkan daftar siswa...");
}

function tentukanStatusKelulusan() {
  console.log("Menentukan status kelulusan...");
}

function simpanDataPengguna() {
  console.log("Menyimpan data pengguna...");
}

hitungTotalBelanja();
tampilkanDaftarSiswa();
tentukanStatusKelulusan();
simpanDataPengguna();

// Hindari nama yang terlalu umum seperti proses(), data(), atau fungsi1()
// karena pembaca tidak bisa menebak tugas fungsinya.
