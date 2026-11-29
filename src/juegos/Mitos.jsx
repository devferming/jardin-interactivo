import { useRef, useState } from 'react';
import { MITOS } from '../data/retos.js';
import { useProgreso } from '../lib/progreso.jsx';
import { barajar, sonar, vibrar } from '../lib/efectos.js';
import Icono from '../components/Icono.jsx';
import { EncabezadoJuego, Confeti } from '../components/Comunes.jsx';

export default function Mitos() {
  const { estado, sumar, sumarJuego } = useProgreso();
  const [mazo, setMazo] = useState(() => barajar(MITOS).slice(0, 10));
  const [n, setN] = useState(0);
  const [resp, setResp] = useState(null);
  const [aciertos, setAciertos] = useState(0);
  const [dx, setDx] = useState(0);
  const inicio = useRef(null);
  const fin = n >= mazo.length;
  const c = mazo[n];

  const responder = (real) => {
    if (resp !== null || fin) return;
    const ok = real === c.real;
    setResp({ real, ok });
    sonar(estado.sonido, ok ? 'bien' : 'mal');
    vibrar(ok ? 20 : 120);
    if (ok) { setAciertos((a) => a + 1); sumar(2); sumarJuego('mitos', 1); }
  };
  const seguir = () => { setN(n + 1); setResp(null); setDx(0); };
  const reiniciar = () => { setMazo(barajar(MITOS).slice(0, 10)); setN(0); setResp(null); setAciertos(0); };

  // Deslizar: izquierda = mito, derecha = realidad
  const down = (e) => { if (resp === null) inicio.current = e.clientX; };
  const move = (e) => { if (inicio.current !== null) setDx(e.clientX - inicio.current); };
  const up = () => {
    if (inicio.current === null) return;
    inicio.current = null;
    if (dx > 90) responder(true); else if (dx < -90) responder(false); else setDx(0);
  };

  return (
    <div className="juego contenedor-estrecho">
      <EncabezadoJuego titulo="¿Mito o realidad?" subtitulo="Desliza la tarjeta o usa los botones.">
        <span className="marcador">{aciertos}/{mazo.length}</span>
      </EncabezadoJuego>
      {fin ? (
        <div className="fin-juego">
          <Confeti activo={aciertos >= 8} />
          <h2>{aciertos >= 8 ? '¡Cazamitos profesional!' : '¡Bien hecho!'}</h2>
          <p>Acertaste {aciertos} de {mazo.length}.</p>
          <div className="fila-botones"><button className="btn btn-primario" onClick={reiniciar}>Jugar otra vez</button><a className="btn btn-borde" href="#/juegos">Otros juegos</a></div>
        </div>
      ) : (
        <>
          <div className="ronda-info">Tarjeta {n + 1} de {mazo.length}</div>
          <div className="zona-mito">
            <span className={`lado lado-izq ${dx < -40 ? 'on' : ''}`}>MITO</span>
            <span className={`lado lado-der ${dx > 40 ? 'on' : ''}`}>REALIDAD</span>
            <div className={`tarjeta-mito ${resp ? (resp.ok ? 'tm-bien' : 'tm-mal') : ''}`}
              style={{ transform: `translateX(${resp ? 0 : dx}px) rotate(${resp ? 0 : dx / 18}deg)` }}
              onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
              <p>{c.t}</p>
              {resp && (
                <div className="tm-respuesta">
                  <b>{c.real ? 'REALIDAD' : 'MITO'}</b>
                  <span>{c.e}</span>
                </div>
              )}
            </div>
          </div>
          {resp === null ? (
            <div className="botones-mito">
              <button className="btn-mito mito" onClick={() => responder(false)}><Icono n="x" size={26} /> Mito</button>
              <button className="btn-mito real" onClick={() => responder(true)}><Icono n="check" size={26} /> Realidad</button>
            </div>
          ) : (
            <button className="btn btn-primario ancho" onClick={seguir}>{resp.ok ? '¡Correcto! ' : ''}Siguiente</button>
          )}
        </>
      )}
    </div>
  );
}
