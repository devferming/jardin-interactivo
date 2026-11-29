import { useEffect, useState } from 'react';

// Enrutador mínimo basado en el hash (#/planta/romero?qr=1).
// Funciona en cualquier hosting estático sin configurar redirecciones,
// así los códigos QR nunca dan "página no encontrada".

function leer() {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [path, query = ''] = raw.split('?');
  const partes = path.split('/').filter(Boolean);
  return { path: '/' + partes.join('/'), partes, query: new URLSearchParams(query) };
}

export function useRuta() {
  const [ruta, setRuta] = useState(leer);
  useEffect(() => {
    const on = () => {
      setRuta(leer());
      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return ruta;
}

export const ir = (to) => { window.location.hash = to; };
export const href = (to) => '#' + to;

// Dirección completa que va dentro de cada QR
export function urlPlanta(base, id) {
  const limpio = base.replace(/#.*$/, '').replace(/\/?$/, '/');
  return `${limpio}#/planta/${id}?qr=1`;
}
