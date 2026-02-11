onload = () =>{
        document.body.classList.remove("container");
};
function showFlowers() {
    // 1. Ambil elemen musik
    const music = document.getElementById('myAudio');
    
    // 2. Putar musik
    music.play().catch(error => {
        console.log("Musik gagal diputar karena kebijakan browser: ", error);
    });

    // 3. Logika memunculkan bunga (kode kamu yang sebelumnya)
    document.getElementById('welcome-screen').style.display = 'none';
    document.querySelector('.flowers').style.display = 'flex';
    document.querySelector('.night').style.display = 'block';
    document.addEventListener("visibilitychange", function() {
    const music = document.getElementById('myAudio');
    
    if (document.hidden) {
        // Jika tab ditinggalkan atau diminimize, musik berhenti
        music.pause();
    } else {
        // Jika tab dibuka kembali, musik lanjut berputar
        // Kita hanya putar jika welcome-screen sudah tertutup (bunga sudah muncul)
        if (document.getElementById('welcome-screen').style.display === 'none') {
            music.play();
        }
    }
});

if (document.hidden) {
    music.pause();
    music.currentTime = 0; // Mengembalikan durasi ke awal (00:00)
}// Atur volume ke 50%
music.volume = 0.5;

// Fungsi untuk memantau apakah tab aktif atau tidak

}

