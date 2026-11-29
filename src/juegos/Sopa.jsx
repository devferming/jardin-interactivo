import { useState } from 'react';
import { PLANTAS } from '../data/plantas.js';
import { useProgreso } from '../lib/progreso.jsx';
import { barajar, sonar, vibrar } from '../lib/efectos.js';
import { EncabezadoJuego, Confeti } from '../components/Comunes.jsx';

const N = 11;
const LETRAS = 'ABCDEFGHIJLMNOPRSTUV';
const DIRS = [[1, 0], [0, 1], [1, 1]];
const limpiar = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z]/g, '');

function crear() {
  const grilla = Array.from({ length: N }, () => new Array(N).fill(''));
  const palabras = [];
  for (const p of barajar(PLANTAS)) {
    if (palabras.length === 7) break;
    const w = limpiar(p.nombre);
    if (w.length > N) continue;
    for (let intento = 0; intento < 200; intento++) {
      const [dx, dy] = DIRS[Math.floor(Math.random() * DIRS.length)];
      const x0 = Math.floor(Math.random() * (N - dx * (w.length - 1)));
      const y0 = Math.floor(Math.random() * (N - dy * (w.length - 1)));
      const celdas = [...w].map((_, i) => [x0 + dx * i, y0 + dy * i]);
      if (celdas.every(([x, y], i) => grilla[y][x] === '' || grilla[y][x] === w[i])) {
        celdas.forEach(([x, y], i) => { grilla[y][x] = w[i]; });
        palabras.push({ w, nombre: p.nombre, celdas: celdas.map(([x, y]) => y * N + x) });
        break;
      }
    }
  }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++)
    if (!grilla[y][x]) grilla[y][x] = LETRAS[Math.floor(Math.random() * LETRAS.length)];
  return { grilla, palabras };
}

export default function Sopa() {
  const { estado, sumar, guardarJuego } = useProgreso();
  const [juego, setJuego] = useState(crear);
  const [inicio, setInicio] = useState(null);
  const [encontradas, setEncontradas] = useState([]);
  const [fallo, setFallo] = useState(false);
  const fin = encontradas.length === juego.palabras.length;
  const marcadas = new Set(juego.palabras.filter((p) => encontradas.includes(p.w)).flatMap((p) => p.celdas));

  const tocar = (idx) => {
    if (fin) return;
    if (inicio === null) { setInicio(idx); sonar(estado.sonido, 'clic'); return; }
    if (inicio === idx) { setInicio(null); return; }
    const hit = juego.palabras.find((p) => !encontradas.includes(p.w)
      && ((p.celdas[0] === inicio && p.celdas[p.celdas.length - 1] === idx) || (p.celdas[0] === idx && p.celdas[p.celdas.length - 1] === inicio)));
    setInicio(null);
    if (hit) {
      const sig = [...encontradas, hit.w];
      setEncontradas(sig);
      sonar(estado.sonido, 'bien');
      vibrar(20);
      sumar(2);
      if (sig.length === juego.palabras.length) { guardarJuego('sopa', true); sumar(10); }
    } else {
      setFallo(true); sonar(estado.sonido, 'mal'); setTimeout(() => setFallo(false), 400);
    }
  };

  return (
    <div className="juego contenedor-estrecho">
      <EncabezadoJuego titulo="Sopa de plantas" subtitulo="Toca la primera y la última letra de cada nombre.">
        <span className="marcador">{encontradas.length}/{juego.palabras.length}</span>
      </EncabezadoJuego>
      <Confeti activo={fin} />
      <div className={`sopa ${fallo ? 'sacudir' : ''}`} style={{ gridTemplateColumns: `repeat(${N}, 1fr)` }} role="grid" aria-label="Sopa de letras">
        {juego.grilla.flat().map((l, idx) => (
          <button key={idx} className={`letra ${marcadas.has(idx) ? 'hallada' : ''} ${inicio === idx ? 'inicio' : ''}`}
            onClick={() => tocar(idx)} aria-label={`Letra ${l}, fila ${Math.floor(idx / N) + 1}, columna ${(idx % N) + 1}`}>{l}</button>
        ))}
      </div>
      <ul className="palabras">
        {juego.palabras.map((p) => <li key={p.w} className={encontradas.includes(p.w) ? 'tachada' : ''}>{p.nombre}</li>)}
      </ul>
      {fin && (
        <div className="fin-juego">
          <h2>¡Ojo de colibrí!</h2>
          <p>Encontraste todas las plantas.</p>
          <div className="fila-botones">
            <button className="btn btn-primario" onClick={() => { setJuego(crear()); setEncontradas([]); }}>Nueva sopa</button>
            <a className="btn btn-borde" href="#/juegos">Otros juegos</a>
          </div>
        </div>
      )}
    </div>
  );
}
