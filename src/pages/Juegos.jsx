import { useProgreso } from '../lib/progreso.jsx';
import Icono from '../components/Icono.jsx';

export const JUEGOS_LISTA = [
  { id: 'quien-soy', nombre: '¿Quién soy?', desc: 'Adivina la planta con pistas mientras la foto se aclara.', icono: 'lupa', color: '#2F6B3F', tono: '#D6E8D3', insignia: 'detective' },
  { id: 'memoria', nombre: 'Memoria botánica', desc: 'Encuentra las parejas de foto y nombre.', icono: 'cartas', color: '#6B4E9B', tono: '#E6DDF3', insignia: 'memoria' },
  { id: 'botiquin', nombre: 'El botiquín de la huerta', desc: 'Atiende a tus vecinos con la planta correcta… o envíalos al médico.', icono: 'cruz', color: '#B4472A', tono: '#F6DCD3', insignia: 'curandero' },
  { id: 'mitos', nombre: '¿Mito o realidad?', desc: 'Decide rápido: ¿es verdad o es un mito?', icono: 'rayo', color: '#8A5E00', tono: '#F6E9B8', insignia: 'cazamitos' },
  { id: 'recetas', nombre: 'Chef herbolario', desc: 'Ordena los pasos para preparar cada aromática.', icono: 'taza', color: '#3E5F8A', tono: '#D8E2F0', insignia: 'chef' },
  { id: 'sopa', nombre: 'Sopa de plantas', desc: 'Encuentra los nombres escondidos.', icono: 'ojo', color: '#1F8A5B', tono: '#CDEBDD', insignia: 'letras' },
  { id: 'quiz', nombre: 'Quiz relámpago', desc: '10 preguntas contra el reloj. ¡Haz rachas!', icono: 'reloj', color: '#1C2B22', tono: '#E6ECDF', insignia: 'relampago' },
];

export default function Juegos() {
  const { insignias, estado } = useProgreso();
  const ganada = (id) => insignias.find((i) => i.id === id)?.ganada;
  return (
    <div className="contenedor pagina">
      <div className="titulo-pagina">
        <span className="eti eti-verde">Aprende jugando</span>
        <h1>Juegos de la huerta</h1>
        <p>Cada juego te da semillas y una insignia para tu pasaporte. Llevas <b>{estado.semillas}</b> semillas.</p>
      </div>
      <div className="rejilla-juegos grande">
        {JUEGOS_LISTA.map((j) => (
          <a key={j.id} href={`#/juegos/${j.id}`} className="tarjeta-juego" style={{ '--c': j.color, '--t': j.tono }}>
            <span className="tj-icono"><Icono n={j.icono} size={28} /></span>
            <span className="tj-nombre">{j.nombre}</span>
            <span className="tj-desc">{j.desc}</span>
            <span className={`tj-insignia ${ganada(j.insignia) ? 'on' : ''}`}>
              <Icono n={ganada(j.insignia) ? 'estrella' : 'semilla'} size={14} /> {ganada(j.insignia) ? 'Insignia ganada' : 'Gana su insignia'}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
