import { useMemo, useState } from 'react';
import { PLANTAS, CATEGORIAS } from '../data/plantas.js';
import { useProgreso } from '../lib/progreso.jsx';
import Icono from '../components/Icono.jsx';
import { FotoPlanta } from '../components/Comunes.jsx';

const quitarTildes = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export default function Jardin() {
  const { estado } = useProgreso();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('todas');
  const [vista, setVista] = useState('mapa');

  const lista = useMemo(() => {
    const t = quitarTildes(q.trim());
    return PLANTAS.filter((p) => {
      if (cat !== 'todas' && !p.categorias.includes(cat)) return false;
      if (!t) return true;
      const texto = quitarTildes([p.nombre, ...p.otrosNombres, p.resumen, ...p.beneficios.map((b) => b.titulo + ' ' + b.texto)].join(' '));
      return texto.includes(t);
    });
  }, [q, cat]);
  const ids = new Set(lista.map((p) => p.id));

  return (
    <div className="contenedor pagina">
      <div className="titulo-pagina">
        <span className="eti eti-verde">Sección A</span>
        <h1>Nuestra huerta medicinal</h1>
        <p>{Object.keys(estado.visitadas).length} de 11 plantas descubiertas. Busca por nombre o por molestia.</p>
      </div>

      <label className="buscador">
        <Icono n="lupa" size={20} />
        <span className="sr">Buscar planta</span>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ej: dolor de estómago, fiebre, hinojo…" />
      </label>

      <div className="chips" role="group" aria-label="Filtrar por uso">
        <button className={`chip ${cat === 'todas' ? 'chip-on' : ''}`} aria-pressed={cat === 'todas'} onClick={() => setCat('todas')}>Todas</button>
        {Object.entries(CATEGORIAS).map(([k, c]) => (
          <button key={k} className={`chip ${cat === k ? 'chip-on' : ''}`} aria-pressed={cat === k} onClick={() => setCat(k)}>{c.nombre}</button>
        ))}
      </div>

      <div className="segmentado" role="group" aria-label="Vista">
        <button aria-pressed={vista === 'mapa'} className={vista === 'mapa' ? 'on' : ''} onClick={() => setVista('mapa')}><Icono n="mapa" size={18} /> Mapa</button>
        <button aria-pressed={vista === 'lista'} className={vista === 'lista' ? 'on' : ''} onClick={() => setVista('lista')}><Icono n="hoja" size={18} /> Lista</button>
      </div>

      {vista === 'mapa' ? (
        <div className="mapa-huerta">
          <div className="mapa-cabecera"><span>Sección A</span><span>Plano ilustrativo</span></div>
          <div className="mapa-camas">
            {PLANTAS.map((p) => (
              <a key={p.id} href={`#/planta/${p.id}`} className={`cama ${ids.has(p.id) ? '' : 'cama-off'}`} style={{ '--c': p.color }}
                aria-label={`${p.nombre}${estado.visitadas[p.id] ? ', visitada' : ''}`}>
                <FotoPlanta planta={p} className="cama-foto" alt="" />
                <span className="cama-num">{String(p.numero).padStart(2, '0')}</span>
                <span className="cama-nombre">{p.nombre}</span>
                {estado.visitadas[p.id] && <span className="cama-sello"><Icono n="check" size={14} /></span>}
              </a>
            ))}
            <div className="cama cama-compost" aria-hidden="true">Compostera</div>
          </div>
          <div className="mapa-pie">Entrada ↓</div>
        </div>
      ) : (
        <div className="lista-plantas">
          {lista.length === 0 && <p className="vacio">No encontramos plantas con esa búsqueda.</p>}
          {lista.map((p) => (
            <a key={p.id} href={`#/planta/${p.id}`} className="fila-planta">
              <FotoPlanta planta={p} className="fila-foto" alt="" />
              <span className="fila-txt">
                <b>{p.nombre}</b>
                <i>{p.cientifico}</i>
                <span>{p.resumen}</span>
              </span>
              {estado.visitadas[p.id] ? <span className="sello-mini"><Icono n="check" size={14} /> Visitada</span> : <Icono n="flecha" size={18} />}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
