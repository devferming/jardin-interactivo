import { useState } from 'react';
import { PLANTAS } from '../data/plantas.js';
import { useProgreso } from '../lib/progreso.jsx';
import Icono from '../components/Icono.jsx';
import { FotoPlanta, Barra } from '../components/Comunes.jsx';

const nivel = (s) => (s >= 200 ? 'Guardián de la huerta' : s >= 120 ? 'Botánico' : s >= 60 ? 'Jardinero' : s >= 20 ? 'Brote' : 'Semilla');

export default function Pasaporte() {
  const { estado, insignias, ponerNombre, reiniciar } = useProgreso();
  const [nombre, setNombre] = useState(estado.nombre);
  const [confirmar, setConfirmar] = useState(false);
  const visitadas = PLANTAS.filter((p) => estado.visitadas[p.id]).length;
  const ganadas = insignias.filter((i) => i.ganada).length;

  return (
    <div className="contenedor pagina">
      <div className="pasaporte-tapa">
        <div className="pt-arriba">
          <span className="eti">Pasaporte botánico · ICAM</span>
          <Icono n="pasaporte" size={26} />
        </div>
        <form className="pt-nombre" onSubmit={(e) => { e.preventDefault(); ponerNombre(nombre.trim()); }}>
          <label htmlFor="nombre-pas">Explorador(a):</label>
          <input id="nombre-pas" value={nombre} onChange={(e) => setNombre(e.target.value)} onBlur={() => ponerNombre(nombre.trim())} placeholder="Escribe tu nombre o apodo" maxLength={30} />
        </form>
        <div className="pt-stats">
          <div><b>{visitadas}/11</b><span>plantas</span></div>
          <div><b>{Object.keys(estado.escaneadas).length}</b><span>QR escaneados</span></div>
          <div><b>{estado.semillas}</b><span>semillas</span></div>
          <div><b>{ganadas}/{insignias.length}</b><span>insignias</span></div>
        </div>
        <div className="pt-nivel">Nivel: <b>{nivel(estado.semillas)}</b></div>
        <Barra valor={visitadas} max={11} color="#F2D27A" />
      </div>

      <section className="bloque">
        <h2>Sellos de plantas</h2>
        <p className="ayuda">Escanea el QR de cada planta en la huerta para ganar su sello dorado. Si la visitas desde la web, ganas el sello verde.</p>
        <div className="sellos">
          {PLANTAS.map((p) => {
            const qr = estado.escaneadas[p.id];
            const vis = estado.visitadas[p.id];
            return (
              <a key={p.id} href={`#/planta/${p.id}`} className={`sello ${qr ? 'sello-oro' : vis ? 'sello-verde' : 'sello-vacio'}`}
                aria-label={`${p.nombre}: ${qr ? 'escaneada en la huerta' : vis ? 'visitada' : 'por descubrir'}`}>
                <span className="sello-circ">{vis ? <FotoPlanta planta={p} className="sello-foto" alt="" /> : '?'}</span>
                <span className="sello-nombre">{vis ? p.nombre : '???'}</span>
              </a>
            );
          })}
        </div>
      </section>

      <section className="bloque">
        <h2>Insignias</h2>
        <div className="insignias">
          {insignias.map((i) => (
            <div key={i.id} className={`insignia ${i.ganada ? 'ganada' : ''}`}>
              <span className="medalla"><Icono n={i.icono} size={24} /></span>
              <b>{i.nombre}</b>
              <span>{i.desc}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="bloque centro">
        <p className="nota">Tu progreso se guarda solo en este dispositivo.</p>
        {!confirmar
          ? <button className="btn btn-borde" onClick={() => setConfirmar(true)}>Empezar de cero</button>
          : (
            <div className="fila-botones">
              <span>¿Seguro? Se borrarán tus sellos e insignias.</span>
              <button className="btn btn-peligro" onClick={() => { reiniciar(); setNombre(''); setConfirmar(false); }}>Sí, borrar</button>
              <button className="btn btn-borde" onClick={() => setConfirmar(false)}>Cancelar</button>
            </div>
          )}
      </section>
    </div>
  );
}
