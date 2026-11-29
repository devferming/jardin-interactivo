import { useMemo, useState } from 'react';
import { PLANTAS } from '../data/plantas.js';
import { useProgreso } from '../lib/progreso.jsx';
import { barajar, sonar, vibrar } from '../lib/efectos.js';
import Icono from '../components/Icono.jsx';
import { FotoPlanta, EncabezadoJuego, Confeti } from '../components/Comunes.jsx';

const RONDAS = 5;
const BLUR = [26, 16, 7];

function nuevaPartida() {
  const candidatas = barajar(PLANTAS.filter((p) => p.foto)).slice(0, RONDAS);
  return candidatas.map((p) => ({
    p,
    opciones: barajar([p, ...barajar(PLANTAS.filter((o) => o.id !== p.id)).slice(0, 3)]),
  }));
}

export default function QuienSoy() {
  const { estado, sumar, sumarJuego } = useProgreso();
  const [partida, setPartida] = useState(nuevaPartida);
  const [r, setR] = useState(0);
  const [pistas, setPistas] = useState(1);
  const [elegida, setElegida] = useState(null);
  const [puntos, setPuntos] = useState(0);
  const [aciertos, setAciertos] = useState(0);
  const fin = r >= RONDAS;
  const ronda = partida[r];
  const valor = useMemo(() => Math.max(1, 4 - pistas), [pistas]);

  const elegir = (o) => {
    if (elegida) return;
    setElegida(o.id);
    const ok = o.id === ronda.p.id;
    sonar(estado.sonido, ok ? 'bien' : 'mal');
    vibrar(ok ? 20 : 120);
    if (ok) { setPuntos((x) => x + valor); setAciertos((a) => a + 1); sumar(valor * 2); sumarJuego('quienSoy', 1); }
  };
  const siguiente = () => { setR(r + 1); setPistas(1); setElegida(null); };
  const reiniciar = () => { setPartida(nuevaPartida()); setR(0); setPistas(1); setElegida(null); setPuntos(0); setAciertos(0); };

  return (
    <div className="juego contenedor-estrecho">
      <EncabezadoJuego titulo="¿Quién soy?" subtitulo="Pide pistas solo si las necesitas: con menos pistas ganas más puntos.">
        <span className="marcador">{puntos} pts</span>
      </EncabezadoJuego>

      {fin ? (
        <div className="fin-juego">
          <Confeti activo={aciertos >= 4} />
          <h2>{aciertos >= 4 ? '¡Eres un detective verde!' : '¡Buen intento!'}</h2>
          <p>Adivinaste {aciertos} de {RONDAS} plantas y sumaste {puntos} puntos.</p>
          <div className="fila-botones"><button className="btn btn-primario" onClick={reiniciar}>Jugar otra vez</button><a className="btn btn-borde" href="#/juegos">Otros juegos</a></div>
        </div>
      ) : (
        <>
          <div className="ronda-info">Planta {r + 1} de {RONDAS} · vale {valor} {valor === 1 ? 'punto' : 'puntos'}</div>
          <div className="quien-foto">
            <FotoPlanta planta={ronda.p} blur={elegida ? 0 : BLUR[pistas - 1]} alt="Foto misteriosa" />
            {!elegida && <span className="quien-signo" aria-hidden="true">?</span>}
          </div>
          <ul className="pistas">
            {ronda.p.pistas.slice(0, pistas).map((t, k) => <li key={k}><span>Pista {k + 1}</span>{t}</li>)}
          </ul>
          {!elegida && pistas < 3 && <button className="btn btn-borde ancho" onClick={() => { setPistas(pistas + 1); sonar(estado.sonido, 'clic'); }}>Dame otra pista</button>}
          <div className="opciones dos-col">
            {ronda.opciones.map((o) => {
              const cls = !elegida ? '' : o.id === ronda.p.id ? 'op-bien' : o.id === elegida ? 'op-mal' : 'op-apagada';
              return <button key={o.id} className={`opcion ${cls}`} onClick={() => elegir(o)}>{o.nombre}</button>;
            })}
          </div>
          {elegida && (
            <div className={`retro ${elegida === ronda.p.id ? 'retro-bien' : 'retro-mal'}`} role="status">
              <b>{elegida === ronda.p.id ? '¡Correcto!' : `Era ${ronda.p.nombre}.`}</b> {ronda.p.resumen}
              <div className="fila-botones">
                <a className="btn btn-borde" href={`#/planta/${ronda.p.id}`}>Ver ficha</a>
                <button className="btn btn-primario" onClick={siguiente}>{r + 1 < RONDAS ? 'Siguiente' : 'Ver resultado'} <Icono n="flecha" size={18} /></button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
