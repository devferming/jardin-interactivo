// Sonidos cortos generados en el navegador (sin archivos de audio).
let ctx;
function tono(frecuencias, dur = 0.12, tipo = 'sine') {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    let t = ctx.currentTime;
    frecuencias.forEach((f) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = tipo;
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.18, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + dur + 0.02);
      t += dur * 0.8;
    });
  } catch { /* sin audio */ }
}

export const sonidos = {
  bien: () => tono([660, 880], 0.11, 'triangle'),
  mal: () => tono([220, 170], 0.16, 'square'),
  clic: () => tono([520], 0.05, 'triangle'),
  premio: () => tono([523, 659, 784, 1047], 0.13, 'triangle'),
};

export function sonar(activo, nombre) {
  if (activo && sonidos[nombre]) sonidos[nombre]();
}

export function vibrar(ms = 30) {
  try { navigator.vibrate && navigator.vibrate(ms); } catch { /* */ }
}

export function barajar(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
