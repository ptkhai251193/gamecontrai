const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const config = {
    gravity: 0.25,        // Trọng lực kéo ong rơi xuống
    jumpStrength: -5,     // Lực bay lên khi chạm màn hình
    pipeWidth: 60,        // Độ rộng ống
    pipeGap: 240,         // Khoảng cách giữa 2 ống (Rộng hơn để Cậu bé ong bay lọt)
    pipeSpeed: 2.5,       // Tốc độ ống chạy
    spawnRate: 90,        // Tốc độ xuất hiện ống mới
    score: 0
};