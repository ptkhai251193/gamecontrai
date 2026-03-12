const bird = new Bird();
let pipes = [];
let frame = 0;
let isGameOver = false;

// Vẽ bầu trời và mặt đất cỏ cây
function drawEnv() {
    let sky = ctx.createLinearGradient(0, 0, 0, canvas.height);
    sky.addColorStop(0, "#2980b9"); sky.addColorStop(1, "#6dd5fa");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Vẽ thảm cỏ
    ctx.fillStyle = "#2ecc71"; ctx.fillRect(0, canvas.height - 50, canvas.width, 50);
}

function loop() {
    if (isGameOver) {
        ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "white"; ctx.font = "25px Arial"; ctx.textAlign = "center";
        ctx.fillText("CHẠM ĐỂ CHƠI LẠI", canvas.width/2, canvas.height/2);
        return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawEnv();

    // Tạo ống mới
    if (frame % config.spawnRate === 0) pipes.push(new Pipe());

    for (let i = pipes.length - 1; i >= 0; i--) {
        pipes[i].update();
        pipes[i].draw();
        
        // Va chạm
        if (bird.x + 35 > pipes[i].x && bird.x - 35 < pipes[i].x + config.pipeWidth) {
            if (bird.y - 35 < pipes[i].topH || bird.y + 35 > pipes[i].topH + config.pipeGap) {
                isGameOver = true;
            }
        }

        // Ăn điểm
        if (!pipes[i].passed && pipes[i].x < bird.x) {
            pipes[i].passed = true;
            config.score++;
        }
        
        // Xóa ống cũ
        if (pipes[i].x + 100 < 0) pipes.splice(i, 1);
    }

    if (bird.update()) isGameOver = true;
    bird.draw();

    // Vẽ điểm số
    ctx.fillStyle = "white"; ctx.strokeStyle = "black"; ctx.lineWidth = 4;
    ctx.font = "bold 50px Arial"; ctx.textAlign = "center";
    ctx.strokeText(config.score, canvas.width/2, 80);
    ctx.fillText(config.score, canvas.width/2, 80);

    frame++;
    requestAnimationFrame(loop);
}

// Xử lý chạm màn hình iPhone hoặc phím Space
const action = (e) => {
    if (isGameOver) {
        isGameOver = false; bird.y = 300; bird.velocity = 0; pipes = []; config.score = 0; frame = 0; loop();
    } else {
        bird.jump();
    }
    if (e.type === "touchstart") e.preventDefault();
};

window.addEventListener("keydown", (e) => { if(e.code === "Space") action(e); });
window.addEventListener("touchstart", action, { passive: false });

loop();