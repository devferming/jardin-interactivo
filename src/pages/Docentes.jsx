import { useState } from 'react';
import { PLANTAS } from '../data/plantas.js';
import { urlPlanta } from '../lib/router.js';
import { makeQR } from '../lib/qr.js';
import Icono from '../components/Icono.jsx';
import { CodigoQR } from '../components/Comunes.jsx';

const baseActual = () => window.location.href.replace(/#.*$/, '');

function descargarSVG(texto, nombre) {
  const qr = makeQR(texto);
  const m = 4, t = qr.size + m * 2;
  let d = '';
  qr.modules.forEach((f, y) => f.forEach((on, x) => { if (on) d += `M${x + m} ${y + m}h1v1h-1z`; }));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${t}" width="1000" height="1000" shape-rendering="crispEdges"><rect width="${t}" height="${t}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  a.download = `qr-${nombre}.svg`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

export default function Docentes() {
  const [base, setBase] = useState(baseActual);
  const esLocal = /localhost|127\.0\.0\.1|192\.168\./.test(base);

  return (
    <div className="contenedor pagina docentes">
      <div className="titulo-pagina no-imprimir">
        <span className="eti eti-verde">Espacio docente</span>
        <h1>Códigos QR de las plantas</h1>
        <p>Cada código lleva directo a la ficha de su planta y le da al estudiante el sello de "escaneado en la huerta".</p>
      </div>

      <div className="panel no-imprimir">
        <label htmlFor="base-url"><b>Dirección pública del sitio</b></label>
        <input id="base-url" className="campo" value={base} onChange={(e) => setBase(e.target.value)} />
        {esLocal && (
          <p className="alerta-suave"><Icono n="alerta" size={18} /> Esta dirección es local. Antes de imprimir, publica el sitio y escribe aquí su dirección definitiva; si no, los QR no funcionarán en los celulares.</p>
        )}
        <div className="fila-botones">
          <button className="btn btn-primario" onClick={() => window.print()}><Icono n="imprimir" size={18} /> Imprimir todos</button>
        </div>
        <p className="ayuda">Al imprimir salen tarjetas listas para recortar y pegar en cada letrero. Usa papel adhesivo y plastifica para protegerlas de la lluvia.</p>
      </div>

      <div className="hoja-qr">
        {PLANTAS.map((p) => {
          const url = urlPlanta(base, p.id);
          return (
            <div key={p.id} className="tarjeta-qr" style={{ '--c': p.color }}>
              <div className="tq-cab"><span>Huerta ICAM · Sección A</span><span>{String(p.numero).padStart(2, '0')}</span></div>
              <h3>{p.nombre}</h3>
              <i>{p.cientifico}</i>
              <CodigoQR texto={url} size={150} titulo={`Código QR de ${p.nombre}`} />
              <span className="tq-pie">¡Escanéame y conóceme!</span>
              <button className="btn btn-mini no-imprimir" onClick={() => descargarSVG(url, p.id)}><Icono n="descargar" size={16} /> SVG</button>
              <span className="tq-url no-imprimir">{url}</span>
            </div>
          );
        })}
      </div>

      <section className="panel no-imprimir">
        <h2>Cómo usar el recurso en clase</h2>
        <ol className="lista-num">
          <li><b>Antes:</b> aplica el pretest (Instrumento 1) para conocer los saberes previos.</li>
          <li><b>En la huerta:</b> los estudiantes escanean los QR y completan su pasaporte botánico.</li>
          <li><b>En el aula:</b> juegos y retos por planta, en grupos o de forma individual.</li>
          <li><b>Después:</b> aplica el postest y compara los resultados.</li>
        </ol>
        <p className="ayuda">El progreso de cada estudiante se guarda solo en su dispositivo; el sitio no recoge datos personales.</p>
      </section>
    </div>
  );
}
