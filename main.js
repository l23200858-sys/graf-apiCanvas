function draw() {
  const canvas = document.getElementById("canvas");
  canvas.width = 900;
  canvas.height = 600;

  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Función para mover dibujos
  function drawAt(offsetX, offsetY, drawFunc) {
    ctx.save();
    ctx.translate(offsetX, offsetY);
    drawFunc();
    ctx.restore();
  }

  // =========================
  // 1. RECTÁNGULO
  // =========================
  drawAt(20, 20, () => {
    ctx.fillRect(25, 25, 100, 100);
    ctx.clearRect(45, 45, 60, 60);
    ctx.strokeRect(50, 50, 50, 50);
  });

  // =========================
  // 2. TRIÁNGULO
  // =========================
  drawAt(250, 20, () => {
    ctx.beginPath();
    ctx.moveTo(75, 50);
    ctx.lineTo(100, 75);
    ctx.lineTo(100, 25);
    ctx.fill();
  });

  // =========================
  // 3. HAPPY FACE
  // =========================
  drawAt(450, 20, () => {
    ctx.beginPath();
    ctx.arc(75, 75, 50, 0, Math.PI * 2, true);
    ctx.moveTo(110, 75);
    ctx.arc(75, 75, 35, 0, Math.PI, false);
    ctx.moveTo(65, 65);
    ctx.arc(60, 65, 5, 0, Math.PI * 2, true);
    ctx.moveTo(95, 65);
    ctx.arc(90, 65, 5, 0, Math.PI * 2, true);
    ctx.stroke();
  });

  // =========================
  // 4. LÍNEAS
  // =========================
  drawAt(20, 220, () => {
    ctx.beginPath();
    ctx.moveTo(25, 25);
    ctx.lineTo(105, 25);
    ctx.lineTo(25, 105);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(125, 125);
    ctx.lineTo(125, 45);
    ctx.lineTo(45, 125);
    ctx.closePath();
    ctx.stroke();
  });

  // =========================
  // 5. ARCOS
  // =========================
  drawAt(250, 220, () => {
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 3; j++) {
        ctx.beginPath();
        const x = 25 + j * 50;
        const y = 25 + i * 50;
        const radius = 20;
        const endAngle = Math.PI + (Math.PI * j) / 2;

        ctx.arc(x, y, radius, 0, endAngle, i % 2 !== 0);

        if (i > 1) ctx.fill();
        else ctx.stroke();
      }
    }
  });

  // =========================
  // 6. CURVAS (cuadráticas)
  // =========================
  drawAt(500, 220, () => {
    ctx.beginPath();
    ctx.moveTo(75, 25);
    ctx.quadraticCurveTo(25, 25, 25, 62.5);
    ctx.quadraticCurveTo(25, 100, 50, 100);
    ctx.quadraticCurveTo(50, 120, 30, 125);
    ctx.quadraticCurveTo(60, 120, 65, 100);
    ctx.quadraticCurveTo(125, 100, 125, 62.5);
    ctx.quadraticCurveTo(125, 25, 75, 25);
    ctx.stroke();
  });

  // =========================
  // 7. COMBINACIÓN DE FIGURAS (Bezier + líneas)
  // =========================
  drawAt(700, 200, () => {
    roundedRect(ctx, 12, 12, 150, 150, 15);
    roundedRect(ctx, 19, 19, 150, 150, 9);

    ctx.beginPath();
    ctx.moveTo(83, 116);
    ctx.lineTo(83, 102);
    ctx.bezierCurveTo(83, 94, 89, 88, 97, 88);
    ctx.bezierCurveTo(105, 88, 111, 94, 111, 102);
    ctx.lineTo(111, 116);
    ctx.fill();
  });
}

// Rectángulo redondeado
function roundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x, y + radius);
  ctx.arcTo(x, y + height, x + radius, y + height, radius);
  ctx.arcTo(x + width, y + height, x + width, y + height - radius, radius);
  ctx.arcTo(x + width, y, x + width - radius, y, radius);
  ctx.arcTo(x, y, x, y + radius, radius);
  ctx.stroke();
}