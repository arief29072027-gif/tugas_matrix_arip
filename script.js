// Fungsi untuk melakukan link/navigasi ke halaman isi aplikasi
function bukaAplikasi(menuTujuan) {
    // Berpindah ke file matrix.html sambil mengirimkan informasi tab mana yang mau dibuka
    window.location.href = `matrix.html?tab=${menuTujuan}`;
}