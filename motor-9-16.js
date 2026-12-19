/**
 * MOTOR 9:16 - MODO REALIDAD
 * Renderiza subtítulos legibles, etiquetas HUD (frontend-design)
 * y el cierre obligatorio de TV en los últimos 6-8 segundos.
 */

import { dibujarPersonaje } from "./personaje.js";

export function iniciarMotorModoRealidad(canvas, guion) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width;   // Ej. 1080
  const H = canvas.height;  // Ej. 1920
  let inicioMs = performance.now();

  function obtenerEscena(t) {
    return (
      guion.escenas.find((e) => t >= e.inicio && t < e.fin) ||
      guion.escenas[guion.escenas.length - 1]
    );
  }

  function dibujarHUD(escena) {
    if (!escena.hud_etiqueta) return;
    ctx.save();
    ctx.fillStyle = "rgba(11, 22, 34, 0.82)";
    ctx.strokeStyle = "#F5B82E";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(60, 120, W - 120, 130, 18);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#F5B82E";
    ctx.font = "bold 42px system-ui, sans-serif";
    ctx.fillText(escena.hud_etiqueta, 95, 178);

    if (escena.hud_dato) {
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "500 32px system-ui, sans-serif";
      ctx.fillText(escena.hud_dato, 95, 225);
    }
    ctx.restore();
  }

  function dibujarSubtitulo(texto) {
    if (!texto) return;
    ctx.save();
    const boxY = H - 310;
    ctx.fillStyle = "rgba(0, 0, 0, 0.72)";
    ctx.beginPath();
    ctx.roundRect(60, boxY, W - 120, 160, 20);
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 40px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.shadowColor = "rgba(0,0,0,0.9)";
    ctx.shadowBlur = 8;

    const palabras = texto.split(" ");
    let linea1 = "";
    let linea2 = "";
    for (const p of palabras) {
      if ((linea1 + p).length < 34) linea1 += p + " ";
      else linea2 += p + " ";
    }
    ctx.fillText(linea1.trim(), W / 2, boxY + 68);
    if (linea2) ctx.fillText(linea2.trim(), W / 2, boxY + 122);
    ctx.restore();
  }

  function dibujarCierreTV(t, escena) {
    const progreso = Math.min(1, Math.max(0, (t - escena.inicio) / 2.2));
    // Fondo oscuro
    ctx.fillStyle = "#0A1420";
    ctx.fillRect(0, 0, W, H);

    // Línea de luz de TV apagándose
    if (progreso < 0.7) {
      const altoLinea = Math.max(6, (1 - progreso / 0.7) * 520);
      ctx.fillStyle = "#E0F2FE";
      ctx.fillRect(80, H * 0.42 - altoLinea / 2, W - 160, altoLinea);
    }

    // Personaje haciendo guiño
    dibujarPersonaje(ctx, W * 0.5, H * 0.62, 2.2, "guino", t);

    // Sello MODO REALIDAD centrado
    ctx.save();
    ctx.textAlign = "center";
    ctx.fillStyle = "#F5B82E";
    ctx.font = "900 72px system-ui, sans-serif";
    ctx.fillText("MODO", W / 2, H * 0.25);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillText("REALIDAD", W / 2, H * 0.30);
    ctx.restore();
  }

  function loop(ahora) {
    const t = ((ahora - inicioMs) / 1000) % guion.duracion_segundos;
    const escena = obtenerEscena(t);

    // Fondo base
    ctx.fillStyle = "#0F1E2E";
    ctx.fillRect(0, 0, W, H);

    if (escena.tipo === "cierre_tv") {
      dibujarCierreTV(t, escena);
    } else {
      // Escena normal con personaje
      dibujarPersonaje(ctx, W * 0.5, H * 0.70, 2.4, escena.expresion || "calma", t);
      dibujarHUD(escena);
    }

    dibujarSubtitulo(escena.subtitulo);
    requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);
}
