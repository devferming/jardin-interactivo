import { useState } from 'react';
import { porId } from '../data/plantas.js';
import { useProgreso } from '../lib/progreso.jsx';
import { barajar, sonar, vibrar } from '../lib/efectos.js';
import Icono from '../components/Icono.jsx';
import { FotoPlanta, EncabezadoJuego, Confeti } from '../components/Comunes.jsx';

// "medico" es una respuesta válida: enseñar cuándo NO usar plantas es parte del aprendizaje.
const CASOS = [
  { quien: 'Sofía', txt: 'Siento la barriga pesada después del almuerzo.', op: ['hinojo', 'altamisa', 'calentura'], ok: 'hinojo', e: 'El hinojo se usa tradicionalmente para la pesadez y los gases. La altamisa y la calentura son de uso externo.' },
  { quien: 'Don Pedro', txt: 'Estoy muy nervioso y no puedo dormir.', op: ['salvia', 'toronjil', 'hinojo'], ok: 'toronjil', e: 'El toronjil es la aromática de la calma. El cidrón también sirve.' },
  { quien: 'Mateo', txt: 'Me raspa la garganta.', op: ['calentura', 'mejorana', 'salvia'], ok: 'salvia', e: 'Con la salvia tibia se hacen gárgaras, y luego se escupe.' },
  { quien: 'La abuela Rosa', txt: 'Me di un golpe en la rodilla trabajando en la huerta.', op: ['cidron', 'calentura', 'limonaria'], ok: 'calentura', e: 'Las hojas machacadas de calentura se aplican por fuera sobre los golpes.' },
  { quien: 'Valentina', txt: 'Tengo fiebre muy alta desde hace tres días.', op: ['calentura', 'medico', 'canelon'], ok: 'medico', e: 'Una fiebre alta que dura varios días necesita atención médica. Las plantas no reemplazan al médico.' },
  { quien: 'Andrés', txt: 'Tengo gripa y quiero algo calientico.', op: ['altamisa', 'romero', 'limonaria'], ok: 'limonaria', e: 'La limonaria caliente con miel es una bebida tradicional en días de gripa.' },
  { quien: 'Camila', txt: 'Tengo gases y retorcijones.', op: ['hierbabuena', 'altamisa', 'salvia'], ok: 'hierbabuena', e: 'La hierbabuena se toma tradicionalmente para los gases y los cólicos.' },
  { quien: 'El bebé de la vecina', txt: 'Tiene 1 año y llora con cólicos fuertes.', op: ['hinojo', 'medico', 'hierbabuena'], ok: 'medico', e: 'En bebés y niños pequeños, cualquier remedio debe indicarlo el médico.' },
  { quien: 'La tía Marta', txt: 'Me duelen los músculos de tanto cargar.', op: ['romero', 'cidron', 'mejorana'], ok: 'romero', e: 'El alcohol de romero se usa en frotes sobre los músculos (solo por fuera).' },
  { quien: 'Luis', txt: 'Me duele una muela.', op: ['limonaria', 'canelon', 'toronjil'], ok: 'canelon', e: 'El canelón se usaba para el dolor de muela… pero también hay que visitar al odontólogo.' },
];

const Medico = () => (
  <span className="op-medico"><Icono n="cruz" size={34} /> Ir al médico</span>
);

export default function Botiquin() {
  const { estado, sumar, guardarJuego } = useProgreso();
  const [casos, setCasos] = useState(() => barajar(CASOS).slice(0, 7));
  const [n, setN] = useState(0);
  const [vidas, setVidas] = useState(3);
  const [elegida, setElegida] = useState(null);
  const [aciertos, setAciertos] = useState(0);
  const fin = n >= casos.length || (vidas === 0 && !elegida);
  const gano = n >= casos.length && vidas > 0;
  const c = casos[n];

  const elegir = (id) => {
    if (elegida) return;
    setElegida(id);
    const ok = id === c.ok;
    sonar(estado.sonido, ok ? 'bien' : 'mal');
    vibrar(ok ? 20 : 150);
    if (ok) { setAciertos((a) => a + 1); sumar(4); } else setVidas((v) => v - 1);
  };
  const seguir = () => {
    if (vidas === 0) { setElegida(null); return; }
    const sig = n + 1;
    setN(sig); setElegida(null);
    if (sig >= casos.length && vidas > 0) guardarJuego('botiquin', true);
  };
  const reiniciar = () => { setCasos(barajar(CASOS).slice(0, 7)); setN(0); setVidas(3); setElegida(null); setAciertos(0); };

  return (
    <div className="juego contenedor-estrecho">
      <EncabezadoJuego titulo="El botiquín de la huerta" subtitulo="Tus vecinos llegan con molestias. ¿Qué les recomiendas?">
        <span className="marcador vidas" aria-label={`${vidas} vidas`}>{[0, 1, 2].map((k) => <span key={k} className={k < vidas ? 'vida' : 'vida off'} />)}</span>
      </EncabezadoJuego>
      {fin ? (
        <div className="fin-juego">
          <Confeti activo={gano} />
          <h2>{gano ? '¡Guardián del botiquín!' : 'Se acabaron las vidas'}</h2>
          <p>Atendiste bien a {aciertos} vecinos. Recuerda: saber cuándo ir al médico también es sabiduría.</p>
          <div className="fila-botones"><button className="btn btn-primario" onClick={reiniciar}>Jugar otra vez</button><a className="btn btn-borde" href="#/juegos">Otros juegos</a></div>
        </div>
      ) : (
        <>
          <div className="ronda-info">Paciente {n + 1} de {casos.length}</div>
          <div className="paciente">
            <span className="paciente-avatar"><Icono n="abuela" size={30} /></span>
            <div className="globo"><b>{c.quien}:</b> “{c.txt}”</div>
          </div>
          <div className="opciones-botiquin">
            {c.op.map((id) => {
              const p = porId(id);
              const cls = !elegida ? '' : id === c.ok ? 'op-bien' : id === elegida ? 'op-mal' : 'op-apagada';
              return (
                <button key={id} className={`frasco ${cls}`} onClick={() => elegir(id)}>
                  {id === 'medico' ? <Medico /> : (<><FotoPlanta planta={p} alt="" /><span className="frasco-nombre">{p.nombre}</span></>)}
                </button>
              );
            })}
          </div>
          {elegida && (
            <div className={`retro ${elegida === c.ok ? 'retro-bien' : 'retro-mal'}`} role="status">
              <b>{elegida === c.ok ? '¡Bien recomendado!' : 'Mmm, no era esa.'}</b> {c.e}
              <button className="btn btn-primario" onClick={seguir}>{vidas === 0 ? 'Ver resultado' : 'Siguiente paciente'}</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
