import { useEffect, useMemo, useRef, useState } from 'react';
import { PLANTAS, CATEGORIAS, porId } from '../data/plantas.js';
import { PREGUNTAS, mezclarOpciones } from '../data/retos.js';
import { useProgreso } from '../lib/progreso.jsx';
import { sonar, vibrar } from '../lib/efectos.js';
import Icono from '../components/Icono.jsx';
import { FotoPlanta, Confeti } from '../components/Comunes.jsx';

export default function Planta({ id, desdeQR }) {
  const p = porId(id);
  const { estado, visitar, escanear } = useProgreso();
  const [bienvenida, setBienvenida] = useState(false);

  useEffect(() => {
    if (!p) return;
    if (desdeQR && !estado.escaneadas[p.id]) setBienvenida(true);
    if (desdeQR) escanear(p.id);
    visitar(p.id);
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!p) {
    return (
      <div className="contenedor vacio">
        <h1>No encontramos esa planta</h1>
        <a className="btn btn-primario" href="#/jardin">Ir al jardín</a>
      </div>
    );
  }

  const i = PLANTAS.indexOf(p);
  const ant = PLANTAS[(i + PLANTAS.length - 1) % PLANTAS.length];
  const sig = PLANTAS[(i + 1) % PLANTAS.length];

  return (
    <article className="ficha" style={{ '--c': p.color, '--t': p.tono }}>
      {bienvenida && <Bienvenida p={p} cerrar={() => setBienvenida(false)} />}

      <div className="ficha-hero">
        <FotoPlanta planta={p} className="ficha-foto" />
        <a href="#/jardin" className="btn-icono flotante" aria-label="Volver al jardín"><Icono n="atras" /></a>
        <span className="ficha-num">Planta {String(p.numero).padStart(2, '0')} de 11</span>
      </div>

      <div className="ficha-cuerpo contenedor-estrecho">
        <header className="ficha-cabecera">
          <h1>{p.nombre}</h1>
          <p className="cientifico">{p.cientifico}</p>
          {p.otrosNombres.length > 0 && (
            <p className="otros-nombres">También la llaman: {p.otrosNombres.map((n) => <span key={n} className="chip-suave">{n}</span>)}</p>
          )}
          <p className="resumen">{p.resumen}</p>
          <div className="datos-rapidos">
            <div><span>Familia</span><b>{p.familia}</b></div>
            <div><span>Partes que se usan</span><b>{p.partes}</b></div>
          </div>
          <div className="chips chips-izq">
            {p.categorias.map((c) => <span key={c} className="chip-cat" style={{ '--cc': CATEGORIAS[c].color }}>{CATEGORIAS[c].nombre}</span>)}
          </div>
        </header>

        <nav className="indice" aria-label="Secciones de la ficha">
          <a href={`#/planta/${p.id}`} onClick={(e) => { e.preventDefault(); document.getElementById('usos').scrollIntoView({ behavior: 'smooth' }); }}>Usos</a>
          <a href={`#/planta/${p.id}`} onClick={(e) => { e.preventDefault(); document.getElementById('historia').scrollIntoView({ behavior: 'smooth' }); }}>Historia</a>
          <a href={`#/planta/${p.id}`} onClick={(e) => { e.preventDefault(); document.getElementById('prepara').scrollIntoView({ behavior: 'smooth' }); }}>Preparación</a>
          <a href={`#/planta/${p.id}`} onClick={(e) => { e.preventDefault(); document.getElementById('reto').scrollIntoView({ behavior: 'smooth' }); }}>Reto</a>
        </nav>

        <DatoCurioso dato={p.datoCurioso} />

        <section id="usos" className="seccion">
          <h2>¿Para qué se usa?</h2>
          <p className="ayuda">Toca cada tarjeta para descubrir su uso tradicional.</p>
          <div className="rejilla-usos">
            {p.beneficios.map((b, k) => <TarjetaUso key={b.titulo} b={b} k={k} />)}
          </div>
          <h3 className="sub">Otros usos (además de curar)</h3>
          <div className="chips chips-izq">
            {p.usosAlternativos.map((u) => <span key={u} className="chip-sol">{u}</span>)}
          </div>
        </section>

        <section id="historia" className="seccion">
          <h2>Su historia</h2>
          <ol className="linea-tiempo">
            {p.historia.map((h, k) => (
              <li key={k} style={{ animationDelay: `${k * 0.08}s` }}>
                <span className="lt-cuando">{h.cuando}</span>
                <span className="lt-que">{h.texto}</span>
              </li>
            ))}
          </ol>
        </section>

        <Preparacion p={p} />

        <section className="seccion">
          <h2>Lo que saben los abuelos</h2>
          <div className="abuelos">
            <span className="abuelos-icono"><Icono n="abuela" size={28} /></span>
            <div>
              <b>Muy pronto: voces de nuestra comunidad</b>
              <p>Aquí aparecerán los relatos y audios de las entrevistas que los estudiantes de grado sexto hicieron a sus abuelos.</p>
            </div>
          </div>
        </section>

        <section className="seccion">
          <h2>Antes de usarla</h2>
          <div className="cuidados">
            {p.precauciones.map((c) => (
              <div key={c} className="cuidado"><Icono n="alerta" size={18} /> <span>{c}</span></div>
            ))}
            <div className="cuidado"><Icono n="alerta" size={18} /> <span>Pregunta siempre a un adulto antes de consumir cualquier planta.</span></div>
          </div>
        </section>

        <RetoPlanta p={p} />

        <p className="fuente">
          {p.estado === 'investigado'
            ? 'Fuente: investigación de los estudiantes de grado sexto ICAM, 2026.'
            : 'Contenido en revisión por el equipo de investigación de grado sexto ICAM.'}
        </p>

        <nav className="ficha-nav" aria-label="Otras plantas">
          <a href={`#/planta/${ant.id}`}><Icono n="atras" size={18} /> {ant.nombre}</a>
          <a href={`#/planta/${sig.id}`}>{sig.nombre} <Icono n="flecha" size={18} /></a>
        </nav>
      </div>
    </article>
  );
}

function Bienvenida({ p, cerrar }) {
  const { estado } = useProgreso();
  useEffect(() => { sonar(estado.sonido, 'premio'); vibrar(80); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="modal-fondo" role="dialog" aria-modal="true" aria-labelledby="bienv-t">
      <Confeti activo />
      <div className="modal bienvenida" style={{ '--c': p.color }}>
        <div className="bienvenida-foto"><FotoPlanta planta={p} className="bf-img" alt="" /></div>
        <p className="eti eti-verde">¡Código escaneado!</p>
        <h2 id="bienv-t">Encontraste: {p.nombre}</h2>
        <p>{p.datoCurioso.respuesta}</p>
        <div className="premio-linea">
          <span className="sello-grande"><Icono n="check" size={22} /> Sello ganado</span>
          <span className="chip-semillas"><Icono n="semilla" size={16} /> +5</span>
        </div>
        <button className="btn btn-sol ancho" onClick={cerrar} autoFocus>Conocer a {p.nombre} <Icono n="flecha" size={20} /></button>
      </div>
    </div>
  );
}

function DatoCurioso({ dato }) {
  const [vuelta, setVuelta] = useState(false);
  return (
    <button className={`dato-curioso ${vuelta ? 'girada' : ''}`} onClick={() => setVuelta(!vuelta)} aria-pressed={vuelta}>
      <span className="dc-cara dc-frente">
        <span className="dc-eti">¿Sabías qué? · Toca para descubrir</span>
        <span className="dc-txt">{dato.pregunta}</span>
      </span>
      <span className="dc-cara dc-reverso" aria-hidden={!vuelta}>
        <span className="dc-eti">Respuesta</span>
        <span className="dc-txt">{dato.respuesta}</span>
      </span>
    </button>
  );
}

function TarjetaUso({ b, k }) {
  const [ver, setVer] = useState(false);
  return (
    <button className={`uso ${ver ? 'uso-abierto' : ''}`} onClick={() => setVer(!ver)} aria-expanded={ver}>
      <span className="uso-num">{String(k + 1).padStart(2, '0')}</span>
      <span className="uso-titulo">{b.titulo}</span>
      <span className="uso-texto">{ver ? b.texto : 'Toca para ver'}</span>
    </button>
  );
}

function Preparacion({ p }) {
  const [hechos, setHechos] = useState([]);
  const [seg, setSeg] = useState(0);
  const timer = useRef(null);
  const { estado } = useProgreso();
  useEffect(() => () => clearInterval(timer.current), []);
  const iniciar = () => {
    clearInterval(timer.current);
    setSeg(300);
    timer.current = setInterval(() => setSeg((s) => {
      if (s <= 1) { clearInterval(timer.current); sonar(estado.sonido, 'premio'); vibrar(200); return 0; }
      return s - 1;
    }), 1000);
  };
  const listo = hechos.length === p.preparacion.pasos.length;
  const externo = /externo/i.test(p.preparacion.tipo);
  return (
    <section id="prepara" className="seccion">
      <h2>Así se prepara</h2>
      <div className="receta">
        <div className="receta-cab">
          <Icono n="taza" size={24} />
          <div><b>{p.preparacion.tipo}</b><span>Parte usada: {p.partes.toLowerCase()} · siempre con un adulto</span></div>
        </div>
        <ol className="pasos">
          {p.preparacion.pasos.map((t, k) => {
            const on = hechos.includes(k);
            return (
              <li key={k}>
                <button className={`paso-check ${on ? 'on' : ''}`} aria-pressed={on}
                  onClick={() => setHechos(on ? hechos.filter((x) => x !== k) : [...hechos, k])}>
                  <span className="pc-caja">{on ? <Icono n="check" size={16} /> : k + 1}</span>
                  <span>{t}</span>
                </button>
              </li>
            );
          })}
        </ol>
        {!externo && (
          <div className="temporizador">
            <Icono n="reloj" size={20} />
            {seg > 0
              ? <span className="tiempo" aria-live="polite">Reposando… {Math.floor(seg / 60)}:{String(seg % 60).padStart(2, '0')}</span>
              : <span>Temporizador de reposo</span>}
            <button className="btn btn-mini" onClick={iniciar}>{seg > 0 ? 'Reiniciar' : 'Iniciar 5 min'}</button>
          </div>
        )}
        {listo && <p className="receta-lista"><Icono n="check" size={18} /> ¡Preparación completa! Recuerda: con la guía de un adulto.</p>}
      </div>
    </section>
  );
}

function RetoPlanta({ p }) {
  const [ronda, setRonda] = useState(0);
  const preguntas = useMemo(() => (PREGUNTAS[p.id] || []).map(mezclarOpciones), [p.id, ronda]);
  const { estado, guardarReto, sumar } = useProgreso();
  const [n, setN] = useState(0);
  const [elegida, setElegida] = useState(null);
  const [aciertos, setAciertos] = useState(0);
  const [fin, setFin] = useState(false);
  if (!preguntas.length) return null;
  const q = preguntas[n];

  const elegir = (k) => {
    if (elegida !== null) return;
    setElegida(k);
    const ok = k === q.c;
    sonar(estado.sonido, ok ? 'bien' : 'mal');
    vibrar(ok ? 20 : 120);
    if (ok) { setAciertos((a) => a + 1); sumar(3); }
  };
  const seguir = () => {
    if (n + 1 < preguntas.length) { setN(n + 1); setElegida(null); return; }
    setFin(true);
    guardarReto(p.id, aciertos);
  };
  const reiniciar = () => { setN(0); setElegida(null); setAciertos(0); setFin(false); setRonda((r) => r + 1); };

  return (
    <section id="reto" className="seccion reto">
      <Confeti activo={fin && aciertos === preguntas.length} />
      <div className="reto-cab">
        <h2>Reto: {p.nombre}</h2>
        {estado.retos[p.id] === preguntas.length && <span className="sello-mini"><Icono n="estrella" size={14} /> Superado</span>}
      </div>
      {!fin ? (
        <>
          <div className="reto-progreso">Pregunta {n + 1} de {preguntas.length} · +3 semillas por acierto</div>
          <h3 className="reto-p">{q.p}</h3>
          <div className="opciones">
            {q.o.map((t, k) => {
              const estadoOp = elegida === null ? '' : k === q.c ? 'op-bien' : k === elegida ? 'op-mal' : 'op-apagada';
              return (
                <button key={k} className={`opcion ${estadoOp}`} onClick={() => elegir(k)} disabled={elegida !== null && k !== elegida && k !== q.c}>
                  <span className="op-letra">{'ABCD'[k]}</span>{t}
                </button>
              );
            })}
          </div>
          {elegida !== null && (
            <div className={`retro ${elegida === q.c ? 'retro-bien' : 'retro-mal'}`} role="status">
              <b>{elegida === q.c ? '¡Muy bien!' : 'Casi.'}</b> {q.e}
              <button className="btn btn-primario" onClick={seguir}>{n + 1 < preguntas.length ? 'Siguiente' : 'Ver resultado'}</button>
            </div>
          )}
        </>
      ) : (
        <div className="reto-fin">
          <div className="estrellas" aria-label={`${aciertos} de ${preguntas.length} estrellas`}>
            {preguntas.map((_, k) => <Icono key={k} n="estrella" size={40} color={k < aciertos ? '#E0A526' : '#C9D2C4'} />)}
          </div>
          <h3>{aciertos === preguntas.length ? '¡Reto superado!' : aciertos >= 2 ? '¡Muy cerca!' : 'Sigue explorando'}</h3>
          <p>Acertaste {aciertos} de {preguntas.length}.</p>
          <div className="fila-botones">
            <button className="btn btn-borde" onClick={reiniciar}>Intentar otra vez</button>
            <a className="btn btn-primario" href="#/juegos">Más juegos</a>
          </div>
        </div>
      )}
    </section>
  );
}
