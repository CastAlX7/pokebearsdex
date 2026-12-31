"use strict";
/* =====================================================================
   REPRODUCTOR DE GRITOS
   ===================================================================== */
let audio = null;
const BARRAS = 34;
function pararGrito() { if (audio) { audio.pause(); audio = null; } }
function prepararGrito(p) {
  pararGrito();
  const a = audio = document.createElement("audio"), caja = $("#grito"), tiempo = $("#tiempo"), onda = $("#onda");
  const rutas = CONFIG.extAudio.map(x => codificar(carpetaDe(p) + "/AUDIOS/" + p.nombre) + "." + x);
  a.preload = "metadata";
  rutas.forEach((r, i) => {
    const f = document.createElement("source"); f.src = r;
    if (i === rutas.length - 1) f.addEventListener("error", () => { if (audio === a) { caja.classList.add("error"); tiempo.textContent = "Audio no disponible"; $("#botonGrito").disabled = true; } });
    a.append(f);
  });
  // Onda decorativa a partir del nombre; si se puede leer el archivo, se dibuja la real
  let semilla = [...p.nombre].reduce((s, c) => s * 31 + c.charCodeAt(0) >>> 0, 7);
  const alturas = Array.from({ length: BARRAS }, (_, i) => { semilla = (semilla * 1103515245 + 12345) >>> 0; return (.25 + .75 * (semilla >>> 16 & 255) / 255) * Math.sin(Math.PI * (i + 1.5) / (BARRAS + 2)); });
  const dibujar = hs => { onda.innerHTML = hs.map((h, i) => `<i style="--h:${h.toFixed(2)};--n:${i}"></i>`).join(""); };
  dibujar(alturas);
  if (location.protocol.startsWith("http")) ondaReal(rutas).then(hs => { if (hs && audio === a) dibujar(hs); });

  const seg = s => s.toFixed(1).replace(".", ",") + " s";
  const progreso = () => {
    if (audio !== a) return;
    const f = a.duration ? a.currentTime / a.duration : 0;
    [...onda.children].forEach((b, i) => b.classList.toggle("pasada", f > 0 && i / BARRAS <= f));
    if (!a.paused) requestAnimationFrame(progreso);
  };
  a.addEventListener("loadedmetadata", () => { if (audio === a && isFinite(a.duration)) tiempo.textContent = seg(a.duration); });
  a.addEventListener("play", () => { caja.classList.add("sonando"); $("#botonGrito").setAttribute("aria-label", "Pausar el grito"); progreso(); });
  a.addEventListener("pause", () => { if (audio !== a) return; caja.classList.remove("sonando"); $("#botonGrito").setAttribute("aria-label", "Reproducir el grito de " + p.nombre); });
  a.addEventListener("ended", () => { a.currentTime = 0; progreso(); });
}
async function ondaReal(rutas) {
  try {
    let r; for (const u of rutas) { r = await fetch(u); if (r.ok) break; }
    if (!r.ok) return null;
    const datos = (await new OfflineAudioContext(1, 1, 44100).decodeAudioData(await r.arrayBuffer())).getChannelData(0);
    const paso = Math.floor(datos.length / BARRAS), picos = [];
    for (let i = 0; i < BARRAS; i++) { let s = 0; for (let j = i * paso; j < (i + 1) * paso; j += 4) s += datos[j] ** 2; picos.push(Math.sqrt(s / (paso / 4))); }
    const max = Math.max(...picos) || 1;
    return picos.map(x => Math.max(.07, x / max));
  } catch { return null; }
}
