import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { PLANTAS } from '../data/plantas.js';

// Progreso del estudiante, guardado solo en su propio dispositivo (localStorage).
const CLAVE = 'jardin-icam-progreso-v1';
const INICIAL = { nombre: '', visitadas: {}, escaneadas: {}, semillas: 0, retos: {}, juegos: {}, sonido: true };

function cargar() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE));
    return guardado ? { ...INICIAL, ...guardado } : INICIAL;
  } catch {
    return INICIAL;
  }
}

export const INSIGNIAS = [
  { id: 'semilla', nombre: 'Primera semilla', desc: 'Visita tu primera planta', icono: 'semilla', ok: (s) => Object.keys(s.visitadas).length >= 1 },
  { id: 'explorador', nombre: 'Explorador de huerta', desc: 'Escanea 3 códigos QR en la huerta', icono: 'lupa', ok: (s) => Object.keys(s.escaneadas).length >= 3 },
  { id: 'botanico', nombre: 'Botánico experto', desc: 'Visita las 11 plantas', icono: 'hoja', ok: (s) => PLANTAS.every((p) => s.visitadas[p.id]) },
  { id: 'sabio', nombre: 'Sabio de las plantas', desc: 'Gana 3 retos de planta sin errores', icono: 'libro', ok: (s) => Object.values(s.retos).filter((r) => r === 3).length >= 3 },
  { id: 'memoria', nombre: 'Memoria de romero', desc: 'Completa el juego de memoria', icono: 'cartas', ok: (s) => !!s.juegos.memoria },
  { id: 'detective', nombre: 'Detective verde', desc: 'Adivina 5 plantas en "¿Quién soy?"', icono: 'lupa', ok: (s) => (s.juegos.quienSoy || 0) >= 5 },
  { id: 'cazamitos', nombre: 'Cazamitos', desc: 'Acierta 10 en "¿Mito o realidad?"', icono: 'rayo', ok: (s) => (s.juegos.mitos || 0) >= 10 },
  { id: 'curandero', nombre: 'Guardián del botiquín', desc: 'Atiende a todos en el botiquín de la huerta', icono: 'cruz', ok: (s) => !!s.juegos.botiquin },
  { id: 'chef', nombre: 'Chef herbolario', desc: 'Prepara 3 recetas en orden', icono: 'taza', ok: (s) => (s.juegos.recetas || 0) >= 3 },
  { id: 'letras', nombre: 'Ojo de colibrí', desc: 'Termina una sopa de letras', icono: 'ojo', ok: (s) => !!s.juegos.sopa },
  { id: 'relampago', nombre: 'Mente relámpago', desc: 'Logra 8 o más en el quiz relámpago', icono: 'rayo', ok: (s) => (s.juegos.quiz || 0) >= 8 },
];

const Ctx = createContext(null);

export function ProgresoProvider({ children }) {
  const [estado, setEstado] = useState(cargar);
  const [aviso, setAviso] = useState(null);

  useEffect(() => {
    try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch { /* modo privado */ }
  }, [estado]);

  const actualizar = useCallback((fn) => {
    setEstado((prev) => {
      const sig = fn(prev);
      const antes = new Set(INSIGNIAS.filter((i) => i.ok(prev)).map((i) => i.id));
      const nueva = INSIGNIAS.find((i) => i.ok(sig) && !antes.has(i.id));
      if (nueva) setTimeout(() => setAviso(nueva), 400);
      return sig;
    });
  }, []);

  const api = useMemo(() => ({
    estado,
    aviso,
    cerrarAviso: () => setAviso(null),
    visitar: (id) => actualizar((s) => (s.visitadas[id] ? s : { ...s, visitadas: { ...s.visitadas, [id]: Date.now() } })),
    escanear: (id) => actualizar((s) => (s.escaneadas[id] ? s : { ...s, escaneadas: { ...s.escaneadas, [id]: Date.now() }, semillas: s.semillas + 5 })),
    sumar: (n) => actualizar((s) => ({ ...s, semillas: Math.max(0, s.semillas + n) })),
    guardarReto: (id, aciertos) => actualizar((s) => ({ ...s, retos: { ...s.retos, [id]: Math.max(s.retos[id] || 0, aciertos) } })),
    guardarJuego: (clave, valor) => actualizar((s) => {
      const previo = s.juegos[clave];
      const v = typeof valor === 'number' ? Math.max(previo || 0, valor) : valor;
      return { ...s, juegos: { ...s.juegos, [clave]: v } };
    }),
    sumarJuego: (clave, n = 1) => actualizar((s) => ({ ...s, juegos: { ...s.juegos, [clave]: (s.juegos[clave] || 0) + n } })),
    ponerNombre: (nombre) => actualizar((s) => ({ ...s, nombre })),
    alternarSonido: () => actualizar((s) => ({ ...s, sonido: !s.sonido })),
    reiniciar: () => setEstado(INICIAL),
    insignias: INSIGNIAS.map((i) => ({ ...i, ganada: i.ok(estado) })),
  }), [estado, aviso, actualizar]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export const useProgreso = () => useContext(Ctx);
