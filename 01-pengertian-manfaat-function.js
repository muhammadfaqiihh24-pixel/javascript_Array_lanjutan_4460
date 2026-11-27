// Materi 1 — Pengertian dan Manfaat Function (modul hal. 3–4)

// Function = sekumpulan perintah yang dibuat sekali, dipanggil berkali-kali.
// Alur: Masukan -> Function melakukan proses -> Keluaran

console.log("=== TANPA FUNCTION (kode berulang) ===");
console.log("Selamat datang di aplikasi sekolah.");
console.log("Selamat datang di aplikasi sekolah.");
console.log("Selamat datang di aplikasi sekolah.");

console.log("\n=== DENGAN FUNCTION (tidak berulang) ===");
function tampilkanSalam() {
  console.log("Selamat datang di aplikasi sekolah.");
}

tampilkanSalam();
tampilkanSalam();
tampilkanSalam();

// Manfaat 1 & 2: menghindari pengulangan dan membuat program terstruktur.
// Program dibagi menjadi beberapa function berdasarkan tugasnya.
console.log("\n=== PROGRAM TERSTRUKTUR ===");

function hitungNilaiAkhir(tugas, ujian) {
  return (tugas + ujian) / 2;
}

function tentukanStatusKetuntasan(nilai) {
  if (nilai >= 75) {
    return "Tuntas";
  }
  return "Belum tuntas";
}

function buatPesanHasil(nilai, status) {
  return "Nilai akhir " + nilai + " : " + status;
}

function tampilkanHasil(pesan) {
  console.log(pesan);
}

const nilaiAkhir = hitungNilaiAkhir(80, 90);
const status = tentukanStatusKetuntasan(nilaiAkhir);
const pesan = buatPesanHasil(nilaiAkhir, status);
tampilkanHasil(pesan);

// Manfaat 4: dapat digunakan kembali dengan masukan berbeda.
console.log("\n=== DIGUNAKAN KEMBALI UNTUK SISWA LAIN ===");
tampilkanHasil(buatPesanHasil(hitungNilaiAkhir(60, 70), tentukanStatusKetuntasan(hitungNilaiAkhir(60, 70))));
tampilkanHasil(buatPesanHasil(hitungNilaiAkhir(85, 95), tentukanStatusKetuntasan(hitungNilaiAkhir(85, 95))));
