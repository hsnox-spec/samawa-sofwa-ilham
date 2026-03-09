// Mengambil elemen video berdasarkan ID
const video = document.getElementById('videoUtama');

function stopVideo() {
    video.pause();      // Hentikan video
    video.currentTime = 0; // Kembalikan durasi ke detik ke-0
}