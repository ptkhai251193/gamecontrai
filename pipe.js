class Pipe {
    constructor() {
        this.x = canvas.width;
        // Chiều cao ống trên ngẫu nhiên
        this.topH = Math.random() * (canvas.height - config.pipeGap - 150) + 50;
        this.passed = false;
    }

    draw() {
        // Vẽ ống trên
        this.drawStyledRect(this.x, 0, config.pipeWidth, this.topH, true);
        
        // Vẽ ống dưới
        let botY = this.topH + config.pipeGap;
        this.drawStyledRect(this.x, botY, config.pipeWidth, canvas.height - botY, false);
    }

    drawStyledRect(x, y, w, h, isTop) {
        // Màu gradient tạo khối 3D cho ống
        let grad = ctx.createLinearGradient(x, 0, x + w, 0);
        grad.addColorStop(0, "#1a5e20"); grad.addColorStop(0.5, "#4caf50"); grad.addColorStop(1, "#2e7d32");
        ctx.fillStyle = grad;
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = "black"; ctx.strokeRect(x, y, w, h);
        
        // Vẽ nắp ống thò ra ngoài
        let capH = 25;
        let capY = isTop ? y + h - capH : y;
        ctx.fillRect(x - 5, capY, w + 10, capH);
        ctx.strokeRect(x - 5, capY, w + 10, capH);
    }

    update() {
        this.x -= config.pipeSpeed;
    }
}