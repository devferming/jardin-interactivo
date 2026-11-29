// Iconos de trazo, sin dependencias.
const P = {
  casa: <><path d="M3 11l9-7 9 7" /><path d="M5 10v10h14V10" /><path d="M10 20v-6h4v6" /></>,
  hoja: <><path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14z" /><path d="M5 19l8-8" /></>,
  juego: <><rect x="2" y="7" width="20" height="11" rx="5" /><path d="M7 11v4M5 13h4" /><circle cx="16" cy="12" r="1" /><circle cx="18" cy="14" r="1" /></>,
  pasaporte: <><rect x="5" y="3" width="14" height="18" rx="2" /><circle cx="12" cy="10" r="3" /><path d="M9 17h6" /></>,
  flecha: <><path d="M5 12h14" /><path d="M13 6l6 6-6 6" /></>,
  atras: <><path d="M19 12H5" /><path d="M11 6l-6 6 6 6" /></>,
  semilla: <><path d="M12 21c-4-3-6-7-6-11a6 6 0 0 1 12 0c0 4-2 8-6 11z" /><path d="M12 9v6" /></>,
  lupa: <><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></>,
  libro: <><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" /><path d="M4 19V5" /></>,
  cartas: <><rect x="3" y="6" width="11" height="15" rx="2" /><path d="M10 3h9a2 2 0 0 1 2 2v12" /></>,
  rayo: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  cruz: <><rect x="3" y="3" width="18" height="18" rx="4" /><path d="M12 8v8M8 12h8" /></>,
  taza: <><path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" /><path d="M17 11h1a3 3 0 0 1 0 6h-1" /><path d="M8 3c0 2 2 2 2 4M12 3c0 2 2 2 2 4" /></>,
  ojo: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
  qr: <><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3" /></>,
  reloj: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  check: <path d="M5 13l4 4L19 7" />,
  x: <><path d="M6 6l12 12" /><path d="M18 6L6 18" /></>,
  sonido: <><path d="M4 9v6h4l5 4V5L8 9z" /><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12" /></>,
  mudo: <><path d="M4 9v6h4l5 4V5L8 9z" /><path d="M17 9l5 6M22 9l-5 6" /></>,
  imprimir: <><path d="M6 9V3h12v6" /><rect x="3" y="9" width="18" height="8" rx="2" /><path d="M7 14h10v7H7z" /></>,
  descargar: <><path d="M12 3v12" /><path d="M7 10l5 5 5-5" /><path d="M4 21h16" /></>,
  alerta: <><path d="M12 3l10 18H2z" /><path d="M12 10v5M12 18v.01" /></>,
  estrella: <path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1 6.3L12 17.5 6.5 20.4l1-6.3L3 9.7l6.2-.9z" />,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7v.01" /></>,
  mapa: <><path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z" /><path d="M9 4v14M15 6v14" /></>,
  abuela: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></>,
};

export default function Icono({ n, size = 22, color = 'currentColor', grosor = 2, titulo }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={grosor}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden={titulo ? undefined : true} role={titulo ? 'img' : undefined} aria-label={titulo}>
      {P[n] || P.hoja}
    </svg>
  );
}
