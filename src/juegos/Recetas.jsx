import { useState } from 'react';
import { PLANTAS } from '../data/plantas.js';
import { useProgreso } from '../lib/progreso.jsx';
import { barajar, sonar, vibrar } from '../lib/efectos.js';
import Icono from '../components/Icono.jsx';
import { FotoPlanta, EncabezadoJuego, Confeti } from '../components/Comunes.jsx';

const nueva = (excluir) => {
  const opciones = PLANTAS.filter((p) => p.id !== excluir);
  const p = opciones[Math.floor(Math.random() * opciones.length)];
  return { p, pasos: barajar(p.preparacion.pasos.map((t, k) => ({ t, k }))) };
};

export default function Recetas() {
  const { estado, sumar, sumarJuego } = useProgreso();
  const [ronda, setRonda] = useState(() => nueva());
  const [orden, setOrden] = useState([]);
  const [error, setError] = useState(null);
  const [errores, setErrores] = useState(0);
  const [hechas, setHechas] = useState(0);
  const listo = orden.length === ronda.pasos.length;

  const tocar = (paso) => {
    if (orden.includes(paso.k) || listo) return;
    if (paso.k === orden.length) {
      const sig = [...orden, paso.k];
      setOrden(sig);
      sonar(estado.sonido, 'clic');
      if (sig.length === ronda.pasos.length) {
        sonar(estado.sonido, 'premio');
        sumar(Math.max(2, 8 - errores * 2));
        sumarJuego('recetas', 1);
        setHechas((h) => h + 1);
      }
    } else {
      setError(paso.k);
      setErrores((e) => e + 1);
      sonar(estado.sonido, 'mal');
      vibrar(120);
      setTimeout(() => setError(null), 500);
    }
  };
  const otra = () => { setRonda(nueva(ronda.p.id)); setOrden([]); setErrores(0); };

  return (
    <div className="juego contenedor-estrecho">
      <EncabezadoJuego titulo="Chef herbolario" subtitulo="Toca los pasos en el orden correcto.">
        <span className="marcador">{hechas} recetas</span>
      </EncabezadoJuego>
      <Confeti activo={listo && errores === 0} />
      <div className="receta-juego" style={{ '--c': ronda.p.color, '--t': ronda.p.tono }}>
        <FotoPlanta planta={ronda.p} className="rj-foto" alt="" />
        <div>
          <span className="eti eti-verde">{ronda.p.preparacion.tipo}</span>
          <h2>{ronda.p.nombre}</h2>
        </div>
      </div>

      <ol className="pasos-ordenados" aria-label="Tu receta">
        {ronda.pasos.map((_, i) => (
          <li key={i} className={orden[i] !== undefined ? 'lleno' : ''}>
            <span className="po-num">{i + 1}</span>
            <span>{orden[i] !== undefined ? ronda.p.preparacion.pasos[orden[i]] : '…'}</span>
          </li>
        ))}
      </ol>

      {!listo ? (
        <div className="pasos-sueltos">
          {ronda.pasos.map((paso) => (
            <button key={paso.k} className={`paso-suelto ${orden.includes(paso.k) ? 'usado' : ''} ${error === paso.k ? 'sacudir' : ''}`}
              onClick={() => tocar(paso)} disabled={orden.includes(paso.k)}>
              {paso.t}
            </button>
          ))}
        </div>
      ) : (
        <div className="retro retro-bien" role="status">
          <b>¡Receta lista!</b> {errores === 0 ? 'Sin un solo error.' : `Con ${errores} ${errores === 1 ? 'error' : 'errores'}.`} Recuerda: siempre con un adulto.
          <div className="fila-botones">
            <a className="btn btn-borde" href={`#/planta/${ronda.p.id}`}>Ver ficha</a>
            <button className="btn btn-primario" onClick={otra}>Otra receta <Icono n="flecha" size={18} /></button>
          </div>
        </div>
      )}
    </div>
  );
}
