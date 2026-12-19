/**
 * PERSONAJE 9:16 - MODO REALIDAD (JS estándar)
 * Pulpo estilizado con respiración, parpadeo, tentáculos animados,
 * reacciones por expresión y pulso de corazones.
 */

const PALETAS = {
  alerta: { cuerpo: "#38bdf8", sombra: "#0284c7", brillo: "#bae6fd", pulso: "#f43f5e" },
  tension: { cuerpo: "#22d3ee", sombra: "#0e7490", brillo: "#a5f3fc", pulso: "#fb7185" },
  asombro: { cuerpo: "#60a5fa", sombra: "#1d4ed8", brillo: "#bfdbfe", pulso: "#38bdf8" },
  duda: { cuerpo: "#a78bfa", sombra: "#6d28d9", brillo: "#ddd6fe", pulso: "#c084fc" },
  calma: { cuerpo: "#f43f5e", sombra: "#be123c", brillo: "#fecdd3", pulso: "#38bdf8" },
  guino: { cuerpo: "#2dd4bf", sombra: "#0f766e", brillo: "#99f6e4", pulso: "#facc15" }
};

function calcularParpadeo(tiempo) {
  const ciclo = tiempo % 4.2;
  if (ciclo > 3.92 && ciclo < 4.04) return 0.12;
  if (ciclo >= 4.04 && ciclo < 4.12) return 0.45;
  return 1;
}

function dibujarTentaculos(ctx, tiempo, expresion, colores) {
  const cantidad = 6;
  const apertura = expresion === "tension" ? 1.18 : expresion === "asombro" ? 1.12 : 1;

  for (let i = 0; i < cantidad; i++) {
    const tNorm = i / (cantidad - 1);
    const lado = tNorm < 0.5 ? -1 : 1;
    const indiceLado = i % 3;
    const baseX = (tNorm - 0.5) * 260 * apertura;
    const baseY = 72;

    const onda = Math.sin(tiempo * (expresion === "tension" ? 5.2 : 3.0) + i * 1.15);
    const ctrl1X = baseX + lado * (45 + indiceLado * 18) + onda * 26;
    const ctrl1Y = baseY + 115 + indiceLado * 14;
    const ctrl2X = baseX + lado * (95 + indiceLado * 22) - onda * 38;
    const ctrl2Y = baseY + 230 + indiceLado * 16;
    const finX = baseX + lado * (120 + indiceLado * 20) + onda * 52;
    const finY = baseY + 325 + Math.cos(tiempo * 2.5 + i) * 18;

    ctx.save();
    ctx.lineCap = "round";
    ctx.strokeStyle = colores.sombra;
    ctx.lineWidth = 42 - indiceLado * 5;
    ctx.beginPath();
    ctx.moveTo(baseX, baseY);
    ctx.bezierCurveTo(ctrl1X, ctrl1Y, ctrl2X, ctrl2Y, finX, finY);
    ctx.stroke();

    // Brillo interno del tentáculo
    ctx.strokeStyle = colores.cuerpo;
    ctx.lineWidth = 22 - indiceLado * 3;
    ctx.beginPath();
    ctx.moveTo(baseX, baseY);
    ctx.bezierCurveTo(ctrl1X, ctrl1Y, ctrl2X, ctrl2Y, finX, finY);
    ctx.stroke();
    ctx.restore();
  }
}

function dibujarCorazonesHUD(ctx, tiempo, expresion, colores) {
  const activos = expresion === "tension" ? 1 : expresion === "alerta" ? 2 : 3;
  const latido = 1 + Math.sin(tiempo * 7.5) * 0.14;

  ctx.save();
  ctx.translate(0, -238);
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 56;
    const encendido = i < activos;
    const escala = encendido ? latido : 0.85;

    ctx.save();
    ctx.translate(x, 0);
    ctx.scale(escala, escala);
    ctx.fillStyle = encendido ? colores.pulso : "rgba(148, 163, 184, 0.25)";
    ctx.beginPath();
    ctx.moveTo(0, 12);
    ctx.bezierCurveTo(-22, -10, -26, -30, 0, -14);
    ctx.bezierCurveTo(26, -30, 22, -10, 0, 12);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

function dibujarOjos(ctx, tiempo, expresion, aperturaParpadeo) {
  const esGuino = expresion === "guino";
  const radioX = expresion === "asombro" ? 38 : 33;
  const radioY = (expresion === "asombro" ? 42 : 34) * aperturaParpadeo;
  const offsetX = 68;
  const offsetY = -12;

  const miradaX = Math.sin(tiempo * 1.9) * 9;
  const miradaY = Math.cos(tiempo * 1.4) * 5;

  const posiciones = [
    { x: -offsetX, y: offsetY, guiando: false },
    { x: offsetX, y: offsetY, guiando: esGuino }
  ];

  for (const ojo of posiciones) {
    ctx.save();
    ctx.translate(ojo.x, ojo.y);

    if (ojo.guiando) {
      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 8;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(0, 4, 24, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    } else {
      ctx.fillStyle = "#f8fafc";
      ctx.beginPath();
      ctx.ellipse(0, 0, radioX, Math.max(4, radioY), 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.arc(miradaX, miradaY, Math.min(18, radioY * 0.55), 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(miradaX - 6, miradaY - 6, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Cejas reactivas
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    const incl = expresion === "tension" || expresion === "alerta" ? (ojo.x < 0 ? 0.28 : -0.28) : 0;
    ctx.rotate(incl);
    ctx.beginPath();
    ctx.moveTo(-26, -radioY - 14);
    ctx.lineTo(26, -radioY - 14);
    ctx.stroke();

    ctx.restore();
  }
}

function dibujarBoca(ctx, expresion) {
  ctx.save();
  ctx.translate(0, 56);
  ctx.strokeStyle = "#0f172a";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";

  if (expresion === "asombro") {
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.ellipse(0, 4, 15, 22, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (expresion === "duda") {
    ctx.beginPath();
    ctx.moveTo(-24, 6);
    ctx.quadraticCurveTo(0, -10, 26, 4);
    ctx.stroke();
  } else if (expresion === "tension") {
    ctx.beginPath();
    ctx.moveTo(-26, 4);
    ctx.lineTo(26, 4);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(0, -8, 26, 0.2, Math.PI - 0.2);
    ctx.stroke();
  }
  ctx.restore();
}

export function dibujarPersonaje(ctx, estado = {}) {
  const tiempo = Number(estado.tiempo || 0);
  const expresion = estado.expresion || "alerta";
  const x = Number(estado.x || 540);
  const y = Number(estado.y || 980);
  const escala = Number(estado.escala || 1);

  const colores = PALETAS[expresion] || PALETAS.alerta;
  const aperturaParpadeo = calcularParpadeo(tiempo);

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(escala, escala);

  // Halo trasero
  const halo = ctx.createRadialGradient(0, -40, 40, 0, -40, 320);
  halo.addColorStop(0, `${colores.cuerpo}44`);
  halo.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, -40, 320, 0, Math.PI * 2);
  ctx.fill();

  // Tentáculos
  dibujarTentaculos(ctx, tiempo, expresion, colores);

  // Manto / cabeza del pulpo
  const gradManto = ctx.createLinearGradient(0, -210, 0, 120);
  gradManto.addColorStop(0, colores.brillo);
  gradManto.addColorStop(0.35, colores.cuerpo);
  gradManto.addColorStop(1, colores.sombra);

  ctx.fillStyle = gradManto;
  ctx.beginPath();
  ctx.moveTo(-155, 55);
  ctx.bezierCurveTo(-195, -145, -110, -215, 0, -215);
  ctx.bezierCurveTo(110, -215, 195, -145, 155, 55);
  ctx.quadraticCurveTo(0, 115, -155, 55);
  ctx.closePath();
  ctx.fill();

  // Indicador superior de corazones
  dibujarCorazonesHUD(ctx, tiempo, expresion, colores);

  // Rostro
  dibujarOjos(ctx, tiempo, expresion, aperturaParpadeo);
  dibujarBoca(ctx, expresion);

  ctx.restore();
}
