// Materi 3 — Parameter dan Argumen (modul hal. 6–7)

// Parameter = variabel yang ditulis saat fungsi DIBUAT.
// Argumen   = nilai yang dikirim saat fungsi DIPANGGIL.

console.log("=== SATU PARAMETER ===");

function tampilkanSalam(nama) {          // nama = parameter
  console.log(`Selamat datang, ${nama}.`);
}

tampilkanSalam("Andi");                  // "Andi" = argumen
tampilkanSalam("Citra");                 // "Citra" = argumen

function tampilkanJurusan(namaJurusan) {
  console.log(`Jurusan: ${namaJurusan}`);
}

tampilkanJurusan("Rekayasa Perangkat Lunak");

console.log("\n=== BEBERAPA PARAMETER ===");

function tampilkanDataSiswa(nama, kelas) {
  console.log(`Nama: ${nama}`);
  console.log(`Kelas: ${kelas}`);
}

tampilkanDataSiswa("Andi", "XI RPL 1");

// Urutan argumen harus sama dengan urutan parameter.
// Jika tertukar, hasilnya salah:
console.log("\n--- Urutan argumen tertukar ---");
tampilkanDataSiswa("XI RPL 1", "Andi");

console.log("\n=== PERHITUNGAN DENGAN DUA PARAMETER ===");

function hitungLuasPersegiPanjang(panjang, lebar) {
  const luas = panjang * lebar;
  console.log(`Luas persegi panjang adalah ${luas}.`);
}

hitungLuasPersegiPanjang(8, 5);
hitungLuasPersegiPanjang(10, 6);   // ubah argumen, hasil ikut berubah

// ---------------------------------------------------------------
// LATIHAN
// ---------------------------------------------------------------
console.log("\n=== LATIHAN 1: function sapa(nama) ===");

function sapa(nama) {
  console.log(`Halo, ${nama}! Selamat belajar JavaScript.`);
}

sapa("Andi");
sapa("Citra");
sapa("Budi");

console.log("\n=== LATIHAN 3: urutan argumen ===");

function tampilkanBarang(namaBarang, harga) {
  console.log(`Barang: ${namaBarang}, Harga: Rp${harga}`);
}

tampilkanBarang("Mouse", 50000);   // urutan benar
tampilkanBarang(50000, "Mouse");   // urutan tertukar -> hasil janggal
