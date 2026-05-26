// MENUNGGU HALAMAN SELESAI DIMUAT
document.addEventListener("DOMContentLoaded", function () { // Menjalankan script setelah seluruh HTML selesai dimuat

    // AMBIL ELEMEN HTML
    const title = document.getElementById("typing"); // Mengambil elemen dengan id "typing"
    const sub = document.getElementById("subtyping"); // Mengambil elemen dengan id "subtyping"

    // DAFTAR TEKS ANIMASI
    const texts = [ // Array berisi daftar teks yang akan ditampilkan
        "Selamat Datang di Desa Jebugan",
        "Sistem Informasi Desa Digital",
        "Desa Maju dan Mandiri",
        "Pelayanan Cepat dan Transparan",
        "Bersama Membangun Desa",
        "Gotong Royong Kekuatan Kita",
        "Desa Jebugan Hebat"
    ];

    let currentText = 0; // INDEX TEKS → Menentukan teks keberapa yang sedang diproses
    let i = 0;            // INDEX HURUF → Menentukan huruf keberapa yang sedang diketik

    // FUNGSI TYPING ANIMATION
    function typeWriter() { // Fungsi utama untuk membuat efek mengetik

        let text = texts[currentText]; // Mengambil teks sesuai index currentText

        if (currentText < texts.length) { // Mengecek apakah masih ada teks dalam array

            // MENGETIK PER HURUF
            if (i < text.length) { // Mengecek apakah huruf masih tersisa

                if (currentText === 0) { // Jika teks pertama
                    title.innerHTML += text.charAt(i); // Menambahkan huruf satu per satu ke elemen title
                } else {
                    sub.innerHTML += text.charAt(i);   // Menambahkan huruf satu per satu ke elemen sub
                }

                i++; // Pindah ke huruf berikutnya
                setTimeout(typeWriter, 60); // Mengulang fungsi setiap 60 milidetik

            } else {
                // PINDAH KE TEKS BERIKUTNYA
                currentText++; // Pindah ke teks berikutnya
                i = 0; // Mengulang index huruf dari awal

                setTimeout(() => { // Memberi jeda sebelum teks berikutnya tampil
                    typeWriter(); // Menjalankan kembali fungsi typeWriter
                }, 600); // Delay 600 milidetik
            }
        }
    }

    // MULAI ANIMASI
    typeWriter(); // Memanggil fungsi pertama kali agar animasi dimulai

});