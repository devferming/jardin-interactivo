import { useEffect, useRef, useState } from 'react';
import { PREGUNTAS, GENERALES, mezclarOpciones } from '../data/retos.js';
import { porId } from '../data/plantas.js';
import { useProgreso } from '../lib/progreso.jsx';
import { barajar, sonar, vibrar } from '../lib/efectos.js';
import { EncabezadoJuego, Confeti } from '../components/Comunes.jsx';

const TOTAL = 10;
const TIEMPO = 20;

const armar = () => barajar([
  ...Object.entries(PREGUNTAS).flatMap(([id, qs]) => qs.map((q) => ({ ...q, planta: porId(id)?.nombre }))),
  ...GENERALES,
]).slice(0, TOTAL).map(mezclarOpciones);

export default function Quiz() {
  const { estado, sumar, guardarJuego } = useProgreso();
  const [qs, setQs] = useState(armar);
  const [n, setN] = useState(0);
  const [t, setT] = useState(TIEMPO);
  const [elegida, setElegida] = useState(null);
  const [aciertos, setAciertos] = useState(0);
  const [racha, setRacha] = useState(0);
  const [puntos, setPuntos] = useState(0);
  const reloj = useRef(null);
  const fin = n >= TOTAL;
  const q = qs[n];

  useEffect(() => {
    if (fin || elegida !== null) return undefined;
    reloj.current = setInterval(() => setT((s) => s - 1), 1000);
    return () => clearInterval(reloj.current);
  }, [n, elegida, fin]);

  useEffect(() => {
    if (t <= 0 && elegida === null && !fin) { setElegida(-1); setRacha(0); sonar(estado.sonido, 'mal'); }
  }, [t]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (fin) { guardarJuego('quiz', aciertos); sumar(Math.round(puntos / 10)); }
  }, [fin]); // eslint-disable-line react-hooks/exhaustive-deps

  const elegir = (k) => {
    if (elegida !== null) return;
    setElegida(k);
    if (k === q.c) {
      const r = racha + 1;
      setRacha(r);
      setAciertos((a) => a + 1);
      setPuntos((p) => p + 50 + t * 5 + (r >= 3 ? 50 : 0));
      sonar(estado.sonido, 'bien'); vibrar(20);
    } else { setRacha(0); sonar(estado.sonido, 'mal'); vibrar(120); }
  };
  const seguir = () => { setN(n + 1); setElegida(null); setT(TIEMPO); };
  const reiniciar = () => { setQs(armar()); setN(0); setElegida(null); setT(TIEMPO); setAciertos(0); setRacha(0); setPuntos(0); };

  return (
    <div className="juego contenedor-estrecho">
      <EncabezadoJuego titulo="Quiz relámpago" subtitulo="Responde rápido: el tiempo suma puntos y las rachas dan bonos.">
        <span className="marcador">{puntos} pts</span>
      </EncabezadoJuego>
      {fin ? (
        <div className="fin-juego">
          <Confeti activo={aciertos >= 8} />
          <h2>{aciertos >= 8 ? '¡Mente relámpago!' : aciertos >= 5 ? '¡Muy bien!' : '¡A seguir aprendiendo!'}</h2>
          <p>{aciertos} de {TOTAL} correctas · {puntos} puntos</p>
          <div className="fila-botones"><button className="btn btn-primario" onClick={reiniciar}>Jugar otra vez</button><a className="btn btn-borde" href="#/juegos">Otros juegos</a></div>
        </div>
      ) : (
        <>
          <div className="quiz-barra">
            <span>Pregunta {n + 1}/{TOTAL}</span>
            {racha >= 2 && <span className="racha">Racha x{racha}</span>}
            <span className={`segundos ${t <= 5 ? 'urgente' : ''}`} aria-live="off">{Math.max(0, t)} s</span>
          </div>
          <div className="tiempo-barra"><span style={{ width: `${(Math.max(0, t) / TIEMPO) * 100}%` }} /></div>
          {q.planta && <span className="eti eti-verde">{q.planta}</span>}
          <h2 className="reto-p">{q.p}</h2>
          <div className="opciones">
            {q.o.map((txt, k) => {
              const cls = elegida === null ? '' : k === q.c ? 'op-bien' : k === elegida ? 'op-mal' : 'op-apagada';
              return <button key={k} className={`opcion ${cls}`} onClick={() => elegir(k)}><span className="op-letra">{'ABCD'[k]}</span>{txt}</button>;
            })}
          </div>
          {elegida !== null && (
            <div className={`retro ${elegida === q.c ? 'retro-bien' : 'retro-mal'}`} role="status">
              <b>{elegida === q.c ? '¡Correcto!' : elegida === -1 ? '¡Se acabó el tiempo!' : 'Incorrecto.'}</b> {q.e}
              <button className="btn btn-primario" onClick={seguir}>{n + 1 < TOTAL ? 'Siguiente' : 'Ver resultado'}</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
