// Materi 4 — return dan Perbedaannya dengan console.log() (modul hal. 9–11)

// return mengirim nilai dari fungsi ke bagian yang memanggilnya.

console.log("=== RETURN DASAR ===");

function hitungLuasPersegi(sisi) {
  return sisi * sisi;
}

const luas = hitungLuasPersegi(6);   // 6 * 6 = 36 dikirim ke variabel luas
console.log(luas);

console.log("\n=== HASIL RETURN DIPAKAI UNTUK PROSES LAIN ===");

function hitungSubtotal(harga, jumlah) {
  return harga * jumlah;
}

const subtotal = hitungSubtotal(25000, 3);   // 75000
const biayaPengiriman = 10000;
const totalPembayaran = subtotal + biayaPengiriman;

console.log(`Total pembayaran: Rp${totalPembayaran}`);

console.log("\n=== RETURN MENGHENTIKAN FUNCTION (early return) ===");

function periksaNilai(nilai) {
  if (nilai < 0 || nilai > 100) {
    return "Nilai tidak valid.";
  }

  return "Nilai valid.";
}

console.log(periksaNilai(85));
console.log(periksaNilai(120));

console.log("\n=== console.log() vs return ===");

function tampilkanHasil(angka) {
  console.log(angka * 2);          // hanya menampilkan, tidak mengembalikan nilai
}

const hasil1 = tampilkanHasil(5);  // tampil 10
console.log(hasil1);               // undefined, karena tidak ada return

function hitungHasil(angka) {
  return angka * 2;                // mengembalikan nilai
}

const hasil2 = hitungHasil(5);
console.log(hasil2);               // 10

// ---------------------------------------------------------------
// LATIHAN
// ---------------------------------------------------------------
console.log("\n=== LATIHAN 2: hitungKelilingPersegiPanjang ===");

function hitungKelilingPersegiPanjang(panjang, lebar) {
  return 2 * (panjang + lebar);
}

const keliling = hitungKelilingPersegiPanjang(8, 5);
console.log(`Keliling: ${keliling}`);   // 26

console.log("\n=== LATIHAN 4: tentukanKelulusan (early return) ===");

function tentukanKelulusan(nilai) {
  if (nilai < 0 || nilai > 100) {
    return "Nilai tidak valid";
  }
  if (nilai >= 75) {
    return "Tuntas";
  }
  return "Belum tuntas";
}

console.log(tentukanKelulusan(80));    // Tuntas
console.log(tentukanKelulusan(60));    // Belum tuntas
console.log(tentukanKelulusan(150));   // Nilai tidak valid

console.log("\n=== LATIHAN 5: function tanpa return ===");

function cetakSalam() {
  console.log("Halo dari function tanpa return");
}

const hasilCetak = cetakSalam();
console.log(hasilCetak);   // undefined, karena function tidak mengembalikan nilai
