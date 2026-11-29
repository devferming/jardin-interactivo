import { useRuta } from './lib/router.js';
import { useProgreso } from './lib/progreso.jsx';
import Icono from './components/Icono.jsx';
import { AvisoInsignia, Semillas } from './components/Comunes.jsx';
import Inicio from './pages/Inicio.jsx';
import Jardin from './pages/Jardin.jsx';
import Planta from './pages/Planta.jsx';
import Juegos from './pages/Juegos.jsx';
import Pasaporte from './pages/Pasaporte.jsx';
import Docentes from './pages/Docentes.jsx';
import Acerca from './pages/Acerca.jsx';
import Quiz from './juegos/Quiz.jsx';
import Memoria from './juegos/Memoria.jsx';
import QuienSoy from './juegos/QuienSoy.jsx';
import Mitos from './juegos/Mitos.jsx';
import Botiquin from './juegos/Botiquin.jsx';
import Recetas from './juegos/Recetas.jsx';
import Sopa from './juegos/Sopa.jsx';

const JUEGOS = { quiz: Quiz, memoria: Memoria, 'quien-soy': QuienSoy, mitos: Mitos, botiquin: Botiquin, recetas: Recetas, sopa: Sopa };

function Pagina({ ruta }) {
  const [a, b] = ruta.partes;
  if (!a) return <Inicio />;
  if (a === 'jardin') return <Jardin />;
  if (a === 'planta') return <Planta key={b} id={b} desdeQR={ruta.query.get('qr') === '1'} />;
  if (a === 'juegos' && b && JUEGOS[b]) { const J = JUEGOS[b]; return <J />; }
  if (a === 'juegos') return <Juegos />;
  if (a === 'pasaporte') return <Pasaporte />;
  if (a === 'docentes') return <Docentes />;
  if (a === 'acerca') return <Acerca />;
  return (
    <div className="contenedor vacio">
      <h1>Esta página no existe</h1>
      <a className="btn btn-primario" href="#/">Volver al inicio</a>
    </div>
  );
}

const TABS = [
  { to: '/', n: 'casa', t: 'Inicio' },
  { to: '/jardin', n: 'hoja', t: 'Jardín' },
  { to: '/juegos', n: 'juego', t: 'Juegos' },
  { to: '/pasaporte', n: 'pasaporte', t: 'Pasaporte' },
];

export default function App() {
  const ruta = useRuta();
  const { estado, alternarSonido } = useProgreso();
  const activo = (to) => (to === '/' ? ruta.path === '/' : ruta.path.startsWith(to));
  const enJuego = ruta.partes[0] === 'juegos' && ruta.partes[1];

  return (
    <div className="app">
      <a className="saltar" href="#contenido" onClick={(e) => { e.preventDefault(); document.getElementById('contenido')?.focus(); }}>Saltar al contenido</a>
      <header className="barra-superior">
        <a className="marca" href="#/">
          <span className="marca-logo"><Icono n="hoja" size={18} color="#F2D27A" /></span>
          <span>Jardín <b>ICAM</b></span>
        </a>
        <nav className="nav-escritorio" aria-label="Principal">
          {TABS.map((t) => <a key={t.to} href={'#' + t.to} className={activo(t.to) ? 'activo' : ''}>{t.t}</a>)}
          <a href="#/acerca" className={activo('/acerca') ? 'activo' : ''}>El proyecto</a>
        </nav>
        <div className="barra-superior-der">
          <Semillas n={estado.semillas} />
          <button className="btn-icono" onClick={alternarSonido} aria-label={estado.sonido ? 'Silenciar sonidos' : 'Activar sonidos'}>
            <Icono n={estado.sonido ? 'sonido' : 'mudo'} size={20} />
          </button>
        </div>
      </header>

      <main id="contenido" tabIndex={-1} className={enJuego ? 'main main-juego' : 'main'}>
        <Pagina ruta={ruta} />
      </main>

      <footer className="pie">
        <p>Huerta escolar · Sección A · Instituto de Ciencias Agroindustriales y del Medio Ambiente (ICAM)</p>
        <p>Proyecto de grado sexto con la Maestría en Educación e Innovación Pedagógica · Universidad del Área Andina · 2026</p>
        <p><a href="#/acerca">Sobre el proyecto</a> · <a href="#/docentes">Espacio docente y códigos QR</a></p>
        <p className="pie-aviso">La información de este sitio recoge saberes tradicionales y no reemplaza la consulta médica.</p>
      </footer>

      <nav className="nav-movil" aria-label="Principal">
        {TABS.map((t) => (
          <a key={t.to} href={'#' + t.to} className={activo(t.to) ? 'activo' : ''} aria-current={activo(t.to) ? 'page' : undefined}>
            <Icono n={t.n} size={22} />
            <span>{t.t}</span>
          </a>
        ))}
      </nav>
      <AvisoInsignia />
    </div>
  );
}
