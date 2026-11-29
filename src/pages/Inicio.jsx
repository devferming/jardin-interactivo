import { useState } from 'react';
import { PLANTAS, CATEGORIAS } from '../data/plantas.js';
import { useProgreso } from '../lib/progreso.jsx';
import Icono from '../components/Icono.jsx';
import { FotoPlanta, Barra } from '../components/Comunes.jsx';
import { JUEGOS_LISTA } from './Juegos.jsx';

export default function Inicio() {
  const { estado } = useProgreso();
  const [cat, setCat] = useState('digestion');
  const visitadas = Object.keys(estado.visitadas).length;
  const sugeridas = PLANTAS.filter((p) => p.categorias.includes(cat));
  const destacadas = PLANTAS.filter((p) => p.foto).slice(0, 8);

  return (
    <div className="inicio">
      <section className="hero">
        <div className="hero-fotos" aria-hidden="true">
          {destacadas.slice(0, 5).map((p, i) => <img key={p.id} src={p.foto} alt="" className={`hero-foto hf${i}`} />)}
        </div>
        <div className="hero-txt contenedor">
          <span className="eti">Huerta escolar ICAM · Sección A</span>
          <h1>Jardín Botánico<br />Interactivo</h1>
          <p>Once plantas medicinales, sus historias, los saberes de nuestras familias y un montón de retos para descubrirlas.</p>
          <div className="hero-acciones">
            <a className="btn btn-sol" href="#/jardin">Explorar el jardín <Icono n="flecha" size={20} /></a>
            <a className="btn btn-borde-claro" href="#/juegos">Jugar y aprender</a>
          </div>
          <div className="hero-progreso">
            <div><b>{visitadas}</b> de 11 plantas descubiertas</div>
            <Barra valor={visitadas} max={11} color="#F2D27A" />
          </div>
        </div>
      </section>

      <section className="contenedor bloque">
        <div className="como-funciona">
          {[
            ['qr', 'Escanea', 'Busca el letrero de cada planta en la huerta y escanea su código QR.'],
            ['hoja', 'Descubre', 'Conoce su historia, para qué se usa y cómo se prepara.'],
            ['juego', 'Juega', 'Supera retos, gana semillas y colecciona insignias.'],
          ].map(([n, t, d], i) => (
            <div className="paso" key={t}>
              <span className="paso-num">{i + 1}</span>
              <Icono n={n} size={28} />
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="contenedor bloque">
        <div className="titulo-seccion">
          <h2>El botiquín de la huerta</h2>
          <p>¿Qué molestia quieres conocer? Toca una y mira qué plantas usaban nuestros abuelos.</p>
        </div>
        <div className="chips" role="group" aria-label="Elige una molestia">
          {Object.entries(CATEGORIAS).filter(([k]) => k !== 'aroma').map(([k, c]) => (
            <button key={k} className={`chip ${cat === k ? 'chip-on' : ''}`} aria-pressed={cat === k}
              style={cat === k ? { background: c.color, borderColor: c.color } : undefined} onClick={() => setCat(k)}>
              {c.nombre}
            </button>
          ))}
        </div>
        <div className="fila-scroll">
          {sugeridas.map((p) => (
            <a key={p.id} href={`#/planta/${p.id}`} className="mini-planta">
              <FotoPlanta planta={p} className="mini-foto" />
              <span className="mini-nombre">{p.nombre}</span>
              <span className="mini-uso">{p.beneficios.find((b) => b)?.titulo}</span>
            </a>
          ))}
        </div>
        <p className="nota"><Icono n="info" size={16} /> Son saberes tradicionales. Si una molestia no pasa, hay que ir al médico.</p>
      </section>

      <section className="contenedor bloque">
        <div className="titulo-seccion fila-titulo">
          <div>
            <h2>Juegos para aprender</h2>
            <p>Siete retos para poner a prueba lo que sabes.</p>
          </div>
          <a className="enlace-flecha" href="#/juegos">Ver todos <Icono n="flecha" size={18} /></a>
        </div>
        <div className="rejilla-juegos">
          {JUEGOS_LISTA.slice(0, 4).map((j) => (
            <a key={j.id} href={`#/juegos/${j.id}`} className="tarjeta-juego" style={{ '--c': j.color, '--t': j.tono }}>
              <span className="tj-icono"><Icono n={j.icono} size={26} /></span>
              <span className="tj-nombre">{j.nombre}</span>
              <span className="tj-desc">{j.desc}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="contenedor bloque">
        <div className="titulo-seccion fila-titulo">
          <div>
            <h2>Nuestras plantas</h2>
            <p>Toca una para conocerla.</p>
          </div>
          <a className="enlace-flecha" href="#/jardin">Mapa del jardín <Icono n="flecha" size={18} /></a>
        </div>
        <div className="rejilla-plantas">
          {PLANTAS.map((p) => (
            <a key={p.id} href={`#/planta/${p.id}`} className="tarjeta-planta" style={{ '--c': p.color, '--t': p.tono }}>
              <FotoPlanta planta={p} className="tp-foto" />
              <span className="tp-num">{String(p.numero).padStart(2, '0')}</span>
              {estado.visitadas[p.id] && <span className="tp-sello" aria-label="Visitada"><Icono n="check" size={16} /></span>}
              <span className="tp-nombre">{p.nombre}</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
