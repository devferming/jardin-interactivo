import { useEffect, useState } from 'react';
import { PLANTAS } from '../data/plantas.js';
import { useProgreso } from '../lib/progreso.jsx';
import { barajar, sonar, vibrar } from '../lib/efectos.js';
import { FotoPlanta, EncabezadoJuego, Confeti } from '../components/Comunes.jsx';
import Icono from '../components/Icono.jsx';

function repartir() {
  const elegidas = barajar(PLANTAS.filter((p) => p.foto)).slice(0, 6);
  return barajar(elegidas.flatMap((p) => [
    { key: p.id + '-f', id: p.id, tipo: 'foto', p },
    { key: p.id + '-n', id: p.id, tipo: 'nombre', p },
  ]));
}

export default function Memoria() {
  const { estado, sumar, guardarJuego } = useProgreso();
  const [cartas, setCartas] = useState(repartir);
  const [abiertas, setAbiertas] = useState([]);
  const [hechas, setHechas] = useState([]);
  const [mov, setMov] = useState(0);
  const [ultima, setUltima] = useState(null);
  const fin = hechas.length === 6;

  useEffect(() => {
    if (abiertas.length !== 2) return undefined;
    const [a, b] = abiertas.map((k) => cartas[k]);
    setMov((m) => m + 1);
    if (a.id === b.id) {
      setHechas((h) => [...h, a.id]);
      setUltima(a.p);
      setAbiertas([]);
      sonar(estado.sonido, 'bien');
      vibrar(20);
      return undefined;
    }
    const t = setTimeout(() => { setAbiertas([]); sonar(estado.sonido, 'mal'); }, 850);
    return () => clearTimeout(t);
  }, [abiertas]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (fin) { guardarJuego('memoria', true); sumar(Math.max(5, 25 - (mov - 6) * 2)); }
  }, [fin]); // eslint-disable-line react-hooks/exhaustive-deps

  const tocar = (k) => {
    if (abiertas.length === 2 || abiertas.includes(k) || hechas.includes(cartas[k].id)) return;
    sonar(estado.sonido, 'clic');
    setAbiertas([...abiertas, k]);
  };
  const reiniciar = () => { setCartas(repartir()); setAbiertas([]); setHechas([]); setMov(0); setUltima(null); };

  return (
    <div className="juego contenedor-estrecho">
      <EncabezadoJuego titulo="Memoria botánica" subtitulo="Une cada foto con su nombre.">
        <span className="marcador">{mov} jugadas</span>
      </EncabezadoJuego>
      <Confeti activo={fin} />
      {fin && (
        <div className="fin-juego">
          <h2>¡Memoria de romero!</h2>
          <p>Encontraste las 6 parejas en {mov} jugadas.</p>
          <div className="fila-botones"><button className="btn btn-primario" onClick={reiniciar}>Jugar otra vez</button><a className="btn btn-borde" href="#/juegos">Otros juegos</a></div>
        </div>
      )}
      <div className="tablero-memoria">
        {cartas.map((c, k) => {
          const visible = abiertas.includes(k) || hechas.includes(c.id);
          return (
            <button key={c.key} className={`carta ${visible ? 'volteada' : ''} ${hechas.includes(c.id) ? 'emparejada' : ''}`}
              onClick={() => tocar(k)} aria-label={visible ? (c.tipo === 'foto' ? `Foto de ${c.p.nombre}` : c.p.nombre) : 'Carta boca abajo'}>
              <span className="carta-int">
                <span className="carta-dorso"><Icono n="hoja" size={28} /></span>
                <span className="carta-cara" style={{ '--c': c.p.color, '--t': c.p.tono }}>
                  {c.tipo === 'foto' ? <FotoPlanta planta={c.p} alt="" /> : <span className="carta-nombre">{c.p.nombre}</span>}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      {ultima && !fin && <p className="dato-mini" role="status"><b>{ultima.nombre}:</b> {ultima.resumen}</p>}
    </div>
  );
}
