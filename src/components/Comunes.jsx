import { useEffect, useMemo } from 'react';
import Icono from './Icono.jsx';
import { makeQR } from '../lib/qr.js';
import { useProgreso } from '../lib/progreso.jsx';
import { sonar } from '../lib/efectos.js';

// Foto real de la planta o, si aún no hay, una ilustración con sus colores.
export function FotoPlanta({ planta, className = '', blur = 0, alt }) {
  if (planta.foto) {
    return (
      <img className={`foto ${className}`} src={planta.foto} alt={alt ?? `${planta.nombre} en la huerta escolar`}
        style={blur ? { filter: `blur(${blur}px)` } : undefined} loading="lazy" />
    );
  }
  return (
    <div className={`foto foto-ilustrada ${className}`} style={{ background: planta.tono, filter: blur ? `blur(${blur}px)` : undefined }}
      role="img" aria-label={`Ilustración de ${planta.nombre}. Foto pendiente.`}>
      <svg viewBox="0 0 120 120" width="55%" aria-hidden="true">
        <g fill="none" stroke={planta.color} strokeWidth="4" strokeLinecap="round">
          <path d="M60 112V30" />
          <path d="M60 50c-14-2-24-12-26-26 14 2 24 12 26 26zM60 50c14-2 24-12 26-26-14 2-24 12-26 26z" fill={planta.color} fillOpacity=".25" />
          <path d="M60 80c-16-2-28-14-30-30 16 2 28 14 30 30zM60 80c16-2 28-14 30-30-16 2-28 14-30 30z" fill={planta.color} fillOpacity=".25" />
        </g>
      </svg>
      <span className="foto-pendiente">Foto pendiente</span>
    </div>
  );
}

export function Semillas({ n }) {
  return (
    <span className="chip-semillas" aria-label={`${n} semillas`}>
      <Icono n="semilla" size={16} /> {n}
    </span>
  );
}

export function Confeti({ activo }) {
  const piezas = useMemo(() => Array.from({ length: 46 }, (_, i) => ({
    i,
    left: Math.random() * 100,
    delay: Math.random() * 0.4,
    dur: 1.6 + Math.random() * 1.2,
    color: ['#F2D27A', '#2F6B3F', '#E0A526', '#8DB898', '#6B4E9B', '#B4472A'][i % 6],
    rot: Math.random() * 360,
    forma: i % 3,
  })), [activo]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!activo) return null;
  return (
    <div className="confeti" aria-hidden="true">
      {piezas.map((p) => (
        <span key={p.i} style={{ left: `${p.left}%`, background: p.color, animationDelay: `${p.delay}s`, animationDuration: `${p.dur}s`, transform: `rotate(${p.rot}deg)`, borderRadius: p.forma === 0 ? '50%' : p.forma === 1 ? '2px' : '50% 0' }} />
      ))}
    </div>
  );
}

export function AvisoInsignia() {
  const { aviso, cerrarAviso, estado } = useProgreso();
  useEffect(() => {
    if (!aviso) return undefined;
    sonar(estado.sonido, 'premio');
    const t = setTimeout(cerrarAviso, 4200);
    return () => clearTimeout(t);
  }, [aviso]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!aviso) return null;
  return (
    <>
      <Confeti activo />
      <div className="aviso-insignia" role="status">
        <div className="medalla grande"><Icono n={aviso.icono} size={30} /></div>
        <div>
          <div className="aviso-titulo">¡Nueva insignia!</div>
          <div className="aviso-nombre">{aviso.nombre}</div>
        </div>
        <button className="btn-icono" onClick={cerrarAviso} aria-label="Cerrar aviso"><Icono n="x" /></button>
      </div>
    </>
  );
}

export function CodigoQR({ texto, size = 180, titulo }) {
  const qr = useMemo(() => makeQR(texto), [texto]);
  const margen = 4;
  const total = qr.size + margen * 2;
  const d = [];
  qr.modules.forEach((fila, y) => fila.forEach((on, x) => { if (on) d.push(`M${x + margen} ${y + margen}h1v1h-1z`); }));
  return (
    <svg viewBox={`0 0 ${total} ${total}`} width={size} height={size} role="img" aria-label={titulo || `Código QR: ${texto}`}
      shapeRendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
      <rect width={total} height={total} fill="#fff" />
      <path d={d.join('')} fill="#1C2B22" />
    </svg>
  );
}

export function Barra({ valor, max, color }) {
  const pct = Math.round((valor / Math.max(1, max)) * 100);
  return (
    <div className="barra" role="progressbar" aria-valuenow={valor} aria-valuemin={0} aria-valuemax={max}>
      <span style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}

export function EncabezadoJuego({ titulo, subtitulo, children }) {
  return (
    <header className="encabezado-juego">
      <a className="btn-icono claro" href="#/juegos" aria-label="Volver a los juegos"><Icono n="atras" /></a>
      <div className="encabezado-juego-txt">
        <h1>{titulo}</h1>
        {subtitulo && <p>{subtitulo}</p>}
      </div>
      {children}
    </header>
  );
}
