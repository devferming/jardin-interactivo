import Icono from '../components/Icono.jsx';

export default function Acerca() {
  return (
    <div className="contenedor-estrecho pagina acerca">
      <div className="titulo-pagina">
        <span className="eti eti-verde">El proyecto</span>
        <h1>Una huerta que enseña</h1>
        <p>Este jardín digital nació en la huerta escolar del Instituto de Ciencias Agroindustriales y del Medio Ambiente (ICAM), construido junto con los estudiantes de grado sexto.</p>
      </div>
      <section className="seccion">
        <h2>¿Para qué existe?</h2>
        <p>Para unir los <b>antecedentes históricos</b>, los <b>usos medicinales</b> y los <b>usos alternativos</b> de las plantas cultivadas en la sección A de la huerta, y para valorar los saberes ancestrales que nuestras familias han transmitido de generación en generación.</p>
      </section>
      <section className="seccion">
        <h2>¿Cómo se construyó?</h2>
        <div className="pasos-proyecto">
          {[
            ['libro', 'Pretest', 'Conocimos lo que ya sabían los estudiantes.'],
            ['abuela', 'Entrevistas', 'Los estudiantes escucharon a sus abuelos.'],
            ['lupa', 'Investigación', 'Revisamos fuentes y organizamos la información de cada planta.'],
            ['hoja', 'Plataforma', 'Diseñamos este jardín interactivo.'],
            ['check', 'Pilotaje', 'Los docentes lo evaluaron con una lista de chequeo.'],
          ].map(([n, t, d]) => (
            <div key={t} className="pp"><Icono n={n} size={22} /><b>{t}</b><span>{d}</span></div>
          ))}
        </div>
      </section>
      <section className="seccion">
        <h2>Equipo</h2>
        <p>Maestría en Educación e Innovación Pedagógica · Universidad del Área Andina · Seminario de Investigación III · Proyecto Innovador III.</p>
        <ul className="equipo">
          <li>Leidy Yurany Ortiz Garzón</li>
          <li>Zenith Yulianis Palencia Pérez</li>
          <li>Zuleima Isabel Redondo García</li>
          <li>Docente: Sindey Carolina Bernal Villamarín</li>
          <li>Estudiantes de grado sexto ICAM</li>
        </ul>
      </section>
      <section className="seccion">
        <div className="cuidado"><Icono n="alerta" size={18} /> <span>La información recoge saberes tradicionales con fines educativos. No reemplaza la consulta médica.</span></div>
      </section>
    </div>
  );
}
