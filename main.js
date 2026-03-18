function draw() {
  const canvas = document.getElementById("canvas");
  if (canvas.getContext) {
    const ctx = canvas.getContext("2d");

    // LIMPIAR canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // =========================
    // 1. CUADRADOS (arriba izquierda)
    // =========================
    ctx.fillRect(20, 20, 100, 100);
    ctx.clearRect(40, 40, 60, 60);
    ctx.strokeRect(45, 45, 50, 50);

    // =========================
    // 2. TRIÁNGULO (arriba centro)
    // =========================
    ctx.beginPath();
    ctx.moveTo(200, 20);
    ctx.lineTo(250, 120);
    ctx.lineTo(150, 120);
    ctx.closePath();
    ctx.fill();

    // =========================
    // 3. CARITA (arriba derecha)
    // =========================
    ctx.beginPath();
    ctx.arc(400, 70, 50, 0, Math.PI * 2);
    ctx.moveTo(435, 70);
    ctx.arc(400, 70, 35, 0, Math.PI, false);
    ctx.moveTo(385, 55);
    ctx.arc(380, 55, 5, 0, Math.PI * 2);
    ctx.moveTo(415, 55);
    ctx.arc(420, 55, 5, 0, Math.PI * 2);
    ctx.stroke();

    // =========================
    // 4. ARCOS (centro)
    // =========================
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 3; j++) {
        ctx.beginPath();
        const x = 150 + j * 50;
        const y = 180 + i * 50;
        const radius = 20;
        const endAngle = Math.PI + (Math.PI * j) / 2;

        ctx.arc(x, y, radius, 0, endAngle, i % 2 !== 0);

        if (i > 1) ctx.fill();
        else ctx.stroke();
      }
    }

    // =========================
    // 5. CURVAS (abajo izquierda)
    // =========================
    ctx.beginPath();
    ctx.moveTo(50, 300);
    ctx.quadraticCurveTo(0, 300, 0, 350);
    ctx.quadraticCurveTo(0, 400, 50, 400);
    ctx.quadraticCurveTo(50, 430, 20, 450);
    ctx.quadraticCurveTo(80, 430, 90, 400);
    ctx.quadraticCurveTo(150, 400, 150, 350);
    ctx.quadraticCurveTo(150, 300, 50, 300);
    ctx.stroke();

    // =========================
    // 6. RECTÁNGULOS REDONDEADOS (abajo centro)
    // =========================
    roundedRect(ctx, 200, 300, 100, 100, 15);
    roundedRect(ctx, 320, 300, 100, 100, 20);

    // =========================
    // 7. FIGURA COMPLEJA (abajo derecha)
    // =========================
    ctx.fillStyle = "black";
    ctx.beginPath();
    ctx.moveTo(450, 350);
    ctx.bezierCurveTo(450, 300, 550, 300, 550, 350);
    ctx.lineTo(550, 400);
    ctx.lineTo(450, 400);
    ctx.fill();

    ctx.fillStyle = "white";
    ctx.beginPath();
    ctx.arc(480, 360, 10, 0, Math.PI * 2);
    ctx.arc(520, 360, 10, 0, Math.PI * 2);
    ctx.fill();
  }
}

// Función de rectángulo redondeado
function roundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.arcTo(x + width, y, x + width, y + radius, radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.arcTo(x + width, y + height, x + width - radius, y + height, radius);
  ctx.lineTo(x + radius, y + height);
  ctx.arcTo(x, y + height, x, y + height - radius, radius);
  ctx.lineTo(x, y + radius);
  ctx.arcTo(x, y, x + radius, y, radius);
  ctx.stroke();
}