/**
 * MOTOR 9:16 - MODO REALIDAD (JS estándar)
 * Renderiza fondo animado, cámara por escena, transición corta,
 * HUD estilo frontend-design, subtítulos, cierre de TV y sincronía con audio.
 */
import { dibujarPersonaje } from "./personaje.js";

const ESCENAS_POR_DEFECTO = [
  { inicio: 0, fin: 8, titulo: "MODO PULPO", subtitulo: "Tres corazones, sangre azul y brazos con mente propia.", acento: "#38bdf8", expresion: "alerta" },
  { inicio: 8, fin: 24, titulo: "1. SISTEMA DOBLE", subtitulo: "Dos corazones van a las branquias; el tercero se pausa al nadar fuerte.", acento: "#22d3ee", expresion: "tension" },
  { inicio: 24, fin: 41, titulo: "2. SANGRE DE COBRE", subtitulo: "Hemocianina azul: rinde distinto en aguas frías y oscuras.", acento: "#60a5fa", expresion: "asombro" },
  { inicio: 41, fin: 55, titulo: "3. NEURONAS EN TENTÁCULOS", subtitulo: "Casi dos tercios actúan por su cuenta al tocar o probar.", acento: "#a78bfa", expresion: "duda" },
  { inicio: 55, fin: 63, titulo: "MODO REALIDAD", subtitulo: "¿Te daría vértigo? Sígueme para más datos.", acento: "#f43f5e", expresion: "calma" }
];

function normalizarGuion(guion) {
  if (!guion) return { duracion: 63, escenas: ESCENAS_POR_DEFECTO };
  if (Array.isArray(guion.escenas) && guion.escenas.length > 0) {
    const duracion = Number(guion.duracion || guion.escenas[guion.escenas.length - 1].fin || 63);
    return { duracion, escenas: guion.escenas };
  }
  if (Array.isArray(guion)) {
    const duracion = Number(guion[guion.length - 1]?.fin || 63);
    return { duracion, escenas: guion };
  }
  return { duracion: 63, escenas: ESCENAS_POR_DEFECTO };
}

function dibujarFondoAnimado(ctx, w, h, t, idx, acento) {
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, "#050814");
  grad.addColorStop(0.55, "#0b132b");
  grad.addColorStop(1, "#04060d");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Rejilla sutil con deriva
  ctx.save();
  ctx.strokeStyle = "rgba(148, 163, 184, 0.08)";
  ctx.lineWidth = 1;
  const paso = 90;
  const offsetX = (t * 18 + idx * 35) % paso;
  const offsetY = (t * 12) % paso;
  for (let x = -paso + offsetX; x < w + paso; x += paso) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = -paso + offsetY; y < h + paso; y += paso) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Partículas / burbujas reactivas al tramo
  const totalParticulas = 26;
  for (let i = 0; i < totalParticulas; i++) {
    const seed = (i * 97 + idx * 31) % 1000;
    const px = ((seed * 1.13) % w);
    const vel = 24 + (i % 5) * 11;
    const py = h - (((t * vel + seed * 2.3) % (h + 160)) - 80);
    const radio = 3 + (i % 4) * 2.2;
    const alpha = 0.14 + ((i % 3) * 0.08);

    ctx.fillStyle = i % 4 === 0 ? acento : "rgba(226, 232, 240, 0.55)";
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(px, py, radio, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function dibujarHUD(ctx, w, escena, tiempoActual, duracion, acento) {
  ctx.save();
  // Barra superior
  ctx.fillStyle = "rgba(2, 6, 23, 0.72)";
  ctx.fillRect(48, 56, w - 96, 86);
  ctx.strokeStyle = acento;
  ctx.lineWidth = 3;
  ctx.strokeRect(48, 56, w - 96, 86);

  ctx.fillStyle = "#f8fafc";
  ctx.font = "700 34px system-ui, -apple-system, sans-serif";
  ctx.textBaseline = "middle";
  ctx.fillText(escena.titulo || "MODO REALIDAD", 76, 99);

  // Progreso superior
  const prog = Math.max(0, Math.min(1, tiempoActual / Math.max(1, duracion)));
  ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
  ctx.fillRect(48, 154, w - 96, 10);
  ctx.fillStyle = acento;
  ctx.fillRect(48, 154, (w - 96) * prog, 10);
  ctx.restore();
}

function dibujarSubtitulos(ctx, w, h, texto, acento) {
  if (!texto) return;
  ctx.save();
  const maxWidth = w - 140;
  const palabras = String(texto).split(" ");
  const lineas = [];
  let lineaActual = "";

  ctx.font = "700 44px system-ui, -apple-system, sans-serif";
  for (const palabra of palabras) {
    const prueba = lineaActual ? `${lineaActual} ${palabra}` : palabra;
    if (ctx.measureText(prueba).width > maxWidth && lineaActual) {
      lineas.push(lineaActual);
      lineaActual = palabra;
    } else {
      lineaActual = prueba;
    }
  }
  if (lineaActual) lineas.push(lineaActual);

  const altoLinea = 58;
  const altoCaja = lineas.length * altoLinea + 44;
  const yCaja = h - 360 - altoCaja;

  ctx.fillStyle = "rgba(2, 6, 23, 0.84)";
  ctx.fillRect(54, yCaja, w - 108, altoCaja);
  ctx.strokeStyle = "rgba(255,255,255,0.16)";
  ctx.lineWidth = 2;
  ctx.strokeRect(54, yCaja, w - 108, altoCaja);

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  lineas.forEach((linea, i) => {
    const y = yCaja + 22 + altoLinea * (i + 0.5);
    ctx.fillStyle = i === 0 ? "#ffffff" : "#e2e8f0";
    ctx.fillText(linea, w / 2, y);
  });

  ctx.fillStyle = acento;
  ctx.fillRect(54, yCaja + altoCaja - 6, w - 108, 6);
  ctx.restore();
}

function dibujarCierreTV(ctx, w, h, progresoCierre) {
  const p = Math.max(0, Math.min(1, progresoCierre));
  ctx.save();
  // Barrido tipo apagado/encendido CRT
  const altoVisible = h * (1 - p * 0.82);
  const y = (h - altoVisible) / 2;
  ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
  ctx.fillRect(0, 0, w, y);
  ctx.fillRect(0, y + altoVisible, w, h - (y + altoVisible));

  // Sello final
  ctx.globalAlpha = Math.min(1, p * 1.6);
  ctx.fillStyle = "#020617";
  ctx.fillRect(110, h / 2 - 120, w - 220, 240);
  ctx.strokeStyle = "#f43f5e";
  ctx.lineWidth = 5;
  ctx.strokeRect(110, h / 2 - 120, w - 220, 240);

  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.font = "900 68px system-ui, -apple-system, sans-serif";
  ctx.fillText("MODO REALIDAD", w / 2, h / 2 - 12);

  ctx.fillStyle = "#cbd5e1";
  ctx.font = "600 34px system-ui, -apple-system, sans-serif";
  ctx.fillText("CIERRE DE TRANSMISIÓN", w / 2, h / 2 + 56);
  ctx.restore();
}

export function iniciarMotorModoRealidad(lienzo, guion, opciones = {}) {
  const ctx = lienzo.getContext("2d");
  const W = lienzo.width || 1080;
  const H = lienzo.height || 1920;
  const { duracion, escenas } = normalizarGuion(guion);

  let reproduciendo = false;
  let tiempoReloj = 0;
  let ultimoFrameMs = performance.now();
  let indiceAnterior = -1;
  let flashAlpha = 0;
  let rafId = null;

  const obtenerTiempo = () => {
    const audio = opciones.audioEl;
    if (audio && audio.src && !Number.isNaN(audio.currentTime) && (reproduciendo || audio.currentTime > 0)) {
      tiempoReloj = audio.currentTime;
    }
    return tiempoReloj % duracion;
  };

  const render = (ahoraMs) => {
    const dt = Math.min(0.05, Math.max(0, (ahoraMs - ultimoFrameMs) / 1000));
    ultimoFrameMs = ahoraMs;

    const audio = opciones.audioEl;
    const usaAudio = Boolean(audio && audio.src && !audio.paused);

    if (reproduciendo && !usaAudio) {
      tiempoReloj += dt;
      if (tiempoReloj >= duracion) {
        tiempoReloj = opciones.loop === false ? duracion : 0;
      }
    }

    const t = obtenerTiempo();
    let idx = escenas.findIndex((e) => t >= Number(e.inicio) && t < Number(e.fin));
    if (idx === -1) idx = escenas.length - 1;
    const escena = escenas[idx] || ESCENAS_POR_DEFECTO[0];
    const acento = escena.acento || "#38bdf8";

    if (idx !== indiceAnterior) {
      indiceAnterior = idx;
      flashAlpha = 0.55;
    }

    const inicioEscena = Number(escena.inicio || 0);
    const finEscena = Number(escena.fin || duracion);
    const progresoEscena = Math.max(0, Math.min(1, (t - inicioEscena) / Math.max(0.1, finEscena - inicioEscena)));
    const zoom = 1.0 + progresoEscena * 0.06;

    // 1. Fondo animado
    dibujarFondoAnimado(ctx, W, H, t, idx, acento);

    // 2. Cámara con zoom suave centrado
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.scale(zoom, zoom);
    ctx.translate(-W / 2, -H / 2);

    const respiracion = Math.sin(t * 2.4) * 14;
    const balanceoX = Math.sin(t * 1.3 + idx) * 28;
    const estadoPersonaje = {
      tiempo: t,
      escenaIndex: idx,
      expresion: escena.expresion || "alerta",
      x: W / 2 + balanceoX,
      y: H * 0.52 + respiracion,
      escala: 1 + Math.sin(t * 3.1) * 0.025
    };

    try {
      if (typeof dibujarPersonaje === "function") {
        dibujarPersonaje(ctx, estadoPersonaje);
      }
    } catch {
      // Respaldo mínimo si personaje.js aún usa sintaxis no estándar
      ctx.fillStyle = acento;
      ctx.beginPath();
      ctx.arc(estadoPersonaje.x, estadoPersonaje.y, 120, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 3. Flash corto de transición
    if (flashAlpha > 0.01) {
      ctx.save();
      ctx.fillStyle = `rgba(255, 255, 255, ${flashAlpha})`;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
      flashAlpha *= Math.pow(0.08, dt);
    }

    // 4. HUD + Subtítulos + Cierre TV (últimos 8 s)
    dibujarHUD(ctx, W, escena, t, duracion, acento);
    dibujarSubtitulos(ctx, W, H, escena.subtitulo || escena.locucion || "", acento);

    if (t >= Math.max(0, duracion - 8)) {
      const pCierre = (t - (duracion - 8)) / 8;
      dibujarCierreTV(ctx, W, H, pCierre);
    }

    if (typeof opciones.onTick === "function") {
      opciones.onTick({ tiempo: t, duracion, escenaIndex: idx, escena });
    }

    rafId = requestAnimationFrame(render);
  };

  rafId = requestAnimationFrame(render);

  return {
    play: () => {
      reproduciendo = true;
      ultimoFrameMs = performance.now();
      if (opciones.audioEl && opciones.audioEl.src) {
        opciones.audioEl.play().catch(() => {});
      }
    },
    pause: () => {
      reproduciendo = false;
      if (opciones.audioEl && !opciones.audioEl.paused) {
        opciones.audioEl.pause();
      }
    },
    seek: (segundos) => {
      tiempoReloj = Math.max(0, Math.min(duracion, Number(segundos) || 0));
      if (opciones.audioEl && opciones.audioEl.src) {
        opciones.audioEl.currentTime = tiempoReloj;
      }
    },
    destroy: () => {
      if (rafId) cancelAnimationFrame(rafId);
    }
  };
}
