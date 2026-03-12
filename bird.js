class Bird {
    constructor() {
        this.x = 80;
        this.y = 300;
        this.faceSize = 130; // Kích thước mặt con trai
        this.bodyW = 100;    // Chiều rộng thân ong
        this.bodyH = 70;     // Chiều cao thân ong
        this.radius = 45;    // Vùng va chạm (để game tính điểm/thua)
        this.velocity = 0;
        this.wingFrame = 0;

        this.image = new Image();
        this.image.src = 'con_trai.png'; // Đảm bảo file ảnh nằm cùng thư mục
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        
        // Hiệu ứng nghiêng khi bay/rơi
        let rotation = Math.min(Math.PI/4, Math.max(-Math.PI/4, this.velocity * 0.1));
        ctx.rotate(rotation);

        // Vẽ cánh ong đang vỗ
        this.wingFrame += 0.3;
        let wingSwing = Math.sin(this.wingFrame) * 25;
        ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
        ctx.beginPath();
        ctx.ellipse(-30, -20 + wingSwing, 35, 15, Math.PI/4, 0, Math.PI*2);
        ctx.fill();

        // Vẽ thân ong vàng sọc đen
        ctx.fillStyle = "#f1c40f";
        ctx.beginPath();
        ctx.ellipse(-25, 5, this.bodyW/2, this.bodyH/2, 0, 0, Math.PI*2);
        ctx.fill();
        ctx.strokeStyle = "black"; ctx.lineWidth = 2; ctx.stroke();
        
        // Các sọc đen trên thân
        ctx.fillStyle = "black";
        for(let i=0; i<3; i++) {
            ctx.beginPath();
            ctx.ellipse(-40 + (i*20), 5, 6, this.bodyH/2 - 4, 0, 0, Math.PI*2);
            ctx.fill();
        }

        // Vẽ khuôn mặt con trai đè lên trên
        ctx.drawImage(this.image, -this.faceSize/2, -this.faceSize/2, this.faceSize, this.faceSize);
        ctx.restore();
    }

    update() {
        this.velocity += config.gravity;
        this.y += this.velocity;
        
        // Kiểm tra nếu chạm đất
        if (this.y + this.radius > canvas.height) return true;
        // Chạm trần
        if (this.y - this.radius < 0) this.y = this.radius;
        return false;
    }

    jump() {
        this.velocity = config.jumpStrength;
    }
}