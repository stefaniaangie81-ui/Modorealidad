/**
 * PERSONAJE PRINCIPAL - MODO REALIDAD
 * Mascota humana de cómic limpio (sin pito, sin estética robótica)
 * Paleta alineada al logo: Azul (#0B72C8), Amarillo/Ámbar (#F5B82E), Oscuro (#1E293B), Piel (#F4A261)
 */

export const PALETA_MASCOTA = {
  contorno: "#111827",
  piel: "#F2A66D",
  cabello: "#5C3A21",
  gorraAzul: "#0B72C8",
  gorraFranja: "#F5B82E",
  chaquetaAzul: "#0E82DF",
  chaquetaOscura: "#095B9E",
  detalleAmarillo: "#F5B82E",
  pantalonOscuro: "#24303F",
  zapatosBase: "#F3F4F6",
  zapatosDetalle: "#0B72C8",
  mochilaAmarilla: "#F5B82E",
  mochilaSombra: "#D99614",
  blanco: "#FFFFFF"
};

/**
 * Dibuja al personaje humano en Canvas 2D.
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} x - Centro X
 * @param {number} y - Base de los pies Y
 * @param {number} escala - Factor de escala (ej. 1.0)
 * @param {string} expresion - 'alerta' | 'duda' | 'tension' | 'calma' | 'asombro' | 'guino'
 * @param {number} tiempo - Tiempo actual en segundos para micro-animación
 */
export function dibujarPersonaje(ctx, x, y, escala = 1, expresion = "calma", tiempo = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(escala, escala);

  // Respiración / balanceo suave
  const bob = Math.sin(tiempo * 3.2) * 2.5;
  ctx.translate(0, bob);

  ctx.lineWidth = 4;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.strokeStyle = PALETA_MASCOTA.contorno;

  // Sombra en el suelo
  ctx.save();
  ctx.translate(0, -bob);
  ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
  ctx.beginPath();
  ctx.ellipse(0, 2, 42, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // --- MOCHILA (detrás del torso) ---
  ctx.fillStyle = PALETA_MASCOTA.mochilaAmarilla;
  ctx.beginPath();
  ctx.roundRect(-48, -125, 34, 62, 12);
  ctx.fill();
  ctx.stroke();

  // Bolsillo de la mochila
  ctx.fillStyle = PALETA_MASCOTA.mochilaSombra;
  ctx.beginPath();
  ctx.roundRect(-44, -90, 20, 22, 6);
  ctx.fill();
  ctx.stroke();

  // --- PIERNAS Y PANTALÓN ---
  ctx.fillStyle = PALETA_MASCOTA.pantalonOscuro;
  // Pierna izquierda
  ctx.beginPath();
  ctx.roundRect(-22, -62, 18, 46, 5);
  ctx.fill();
  ctx.stroke();
  // Pierna derecha
  ctx.beginPath();
  ctx.roundRect(4, -62, 18, 46, 5);
  ctx.fill();
  ctx.stroke();

  // --- ZAPATOS ---
  const dibujarZapato = (zx) => {
    ctx.fillStyle = PALETA_MASCOTA.zapatosBase;
    ctx.beginPath();
    ctx.roundRect(zx, -20, 28, 16, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETA_MASCOTA.zapatosDetalle;
    ctx.beginPath();
    ctx.roundRect(zx + 4, -14, 14, 5, 2);
    ctx.fill();
  };
  dibujarZapato(-27);
  dibujarZapato(1);

  // --- TORSO (Chaqueta azul con detalles amarillos) ---
  ctx.fillStyle = PALETA_MASCOTA.chaquetaAzul;
  ctx.beginPath();
  ctx.roundRect(-28, -128, 56, 70, 14);
  ctx.fill();
  ctx.stroke();

  // Cremallera central amarilla
  ctx.strokeStyle = PALETA_MASCOTA.detalleAmarillo;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, -126);
  ctx.lineTo(0, -60);
  ctx.stroke();

  // Tirantes amarillos de la mochila
  ctx.strokeStyle = PALETA_MASCOTA.contorno;
  ctx.lineWidth = 3;
  ctx.fillStyle = PALETA_MASCOTA.mochilaAmarilla;
  ctx.beginPath();
  ctx.roundRect(-25, -126, 9, 44, 4);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.roundRect(16, -126, 9, 44, 4);
  ctx.fill();
  ctx.stroke();

  // --- BRAZOS ---
  const anguloBrazo = expresion === "alerta" || expresion === "asombro" ? -0.35 : 0;
  // Brazo izquierdo
  ctx.save();
  ctx.translate(-30, -116);
  ctx.rotate(-anguloBrazo);
  ctx.fillStyle = PALETA_MASCOTA.chaquetaAzul;
  ctx.beginPath();
  ctx.roundRect(-12, 0, 16, 42, 7);
  ctx.fill();
  ctx.stroke();
  // Mano
  ctx.fillStyle = PALETA_MASCOTA.piel;
  ctx.beginPath();
  ctx.arc(-4, 46, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Brazo derecho
  ctx.save();
  ctx.translate(30, -116);
  ctx.rotate(anguloBrazo);
  ctx.fillStyle = PALETA_MASCOTA.chaquetaAzul;
  ctx.beginPath();
  ctx.roundRect(-4, 0, 16, 42, 7);
  ctx.fill();
  ctx.stroke();
  // Mano
  ctx.fillStyle = PALETA_MASCOTA.piel;
  ctx.beginPath();
  ctx.arc(4, 46, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // --- CABEZA ---
  ctx.lineWidth = 4;
  ctx.strokeStyle = PALETA_MASCOTA.contorno;

  // Orejas
  ctx.fillStyle = PALETA_MASCOTA.piel;
  ctx.beginPath();
  ctx.arc(-33, -162, 8, 0, Math.PI * 2);
  ctx.arc(33, -162, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Cara
  ctx.beginPath();
  ctx.arc(0, -164, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Cabello lateral
  ctx.fillStyle = PALETA_MASCOTA.cabello;
  ctx.beginPath();
  ctx.arc(-28, -172, 10, Math.PI * 0.5, Math.PI * 1.6);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(28, -172, 10, -Math.PI * 0.6, Math.PI * 0.5);
  ctx.fill();
  ctx.stroke();

  // --- GORRA / SOMBRERO ---
  // Copa
  ctx.fillStyle = PALETA_MASCOTA.gorraAzul;
  ctx.beginPath();
  ctx.arc(0, -182, 31, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Franja amarilla
  ctx.fillStyle = PALETA_MASCOTA.gorraFranja;
  ctx.beginPath();
  ctx.roundRect(-31, -189, 62, 8, 3);
  ctx.fill();
  ctx.stroke();
  // Ala
  ctx.fillStyle = PALETA_MASCOTA.gorraAzul;
  ctx.beginPath();
  ctx.ellipse(0, -180, 42, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // --- EXPRESIONES (OJOS Y BOCA) ---
  dibujarExpresion(ctx, expresion);

  ctx.restore();
}

function dibujarExpresion(ctx, expresion) {
  ctx.fillStyle = PALETA_MASCOTA.blanco;
  ctx.strokeStyle = PALETA_MASCOTA.contorno;
  ctx.lineWidth = 3;

  // Ojo izquierdo
  ctx.beginPath();
  ctx.arc(-11, -164, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Ojo derecho (o guiño)
  if (expresion === "guino") {
    ctx.beginPath();
    ctx.arc(11, -164, 7, Math.PI * 0.1, Math.PI * 0.9);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(11, -164, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Pupilas
  ctx.fillStyle = PALETA_MASCOTA.contorno;
  const pupilaY = expresion === "alerta" || expresion === "asombro" ? -166 : -164;
  ctx.beginPath();
  ctx.arc(-10, pupilaY, 3.5, 0, Math.PI * 2);
  ctx.fill();
  if (expresion !== "guino") {
    ctx.beginPath();
    ctx.arc(12, pupilaY, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Boca según expresión
  ctx.beginPath();
  if (expresion === "asombro" || expresion === "alerta") {
    ctx.fillStyle = "#8C2F39";
    ctx.arc(0, -146, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (expresion === "tension") {
    ctx.moveTo(-8, -146);
    ctx.lineTo(8, -146);
    ctx.stroke();
    // Gota de sudor
    ctx.fillStyle = "#60A5FA";
    ctx.beginPath();
    ctx.arc(24, -172, 4, 0, Math.PI * 2);
    ctx.fill();
  } else if (expresion === "duda") {
    ctx.moveTo(-7, -145);
    ctx.quadraticCurveTo(0, -150, 8, -146);
    ctx.stroke();
  } else {
    // calma / guino
    ctx.arc(0, -149, 8, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();
  }
}
