// Preguntas de los retos (punto 10 de la lista de pendientes).
// correcta = índice de la opción correcta (0 a 3).
// dimension: relaciona la pregunta con las dimensiones del pretest/postest
//   1 conocimientos previos · 2 historia y saberes · 3 usos medicinales · 4 usos alternativos

export const PREGUNTAS = {
  canelon: [
    { dimension: 1, p: '¿Qué otros nombres recibe el canelón?', o: ['Canelo o congona', 'Cidrón o luisa', 'Limoncillo', 'Hierba de limón'], c: 0, e: 'En distintas regiones lo llaman canelo o congona.' },
    { dimension: 3, p: 'Tradicionalmente, ¿para qué molestia se usa el canelón?', o: ['Para curar fracturas', 'Para el dolor de muela y de estómago', 'Para ver mejor', 'Para crecer más rápido'], c: 1, e: 'Sus hojas se usan para aliviar dolores de estómago, de cabeza y de muela.' },
    { dimension: 2, p: '¿Cómo se preparaban sus hojas antiguamente?', o: ['Fritas en aceite', 'En infusiones y cocimientos', 'Congeladas', 'Quemadas como carbón'], c: 1, e: 'Se preparaban en infusiones y cocimientos para el estómago, la diarrea y los resfriados.' },
  ],
  hinojo: [
    { dimension: 2, p: '¿Qué famosa carrera lleva el nombre de un campo de hinojo?', o: ['La Vuelta a Colombia', 'La maratón', 'El Tour de Francia', 'Los 100 metros'], c: 1, e: 'En griego "márathon" significa hinojo. La batalla de Maratón dio nombre a la carrera.' },
    { dimension: 3, p: '¿Para qué se usa tradicionalmente el hinojo?', o: ['Para los gases y la digestión', 'Para pegar papel', 'Para teñir la ropa de azul', 'Para dormir de día'], c: 0, e: 'Es digestivo y antigases: alivia la pesadez y los cólicos.' },
    { dimension: 4, p: '¿Qué parte del hinojo se usa como condimento?', o: ['La raíz', 'Las semillas', 'Las espinas', 'La corteza'], c: 1, e: 'Sus semillas, con aroma a anís, dan sabor a comidas y bebidas.' },
  ],
  cidron: [
    { dimension: 1, p: '¿A qué huelen las hojas del cidrón?', o: ['A ajo', 'A limón', 'A chocolate', 'A pescado'], c: 1, e: 'Tienen aceites aromáticos con olor a limón.' },
    { dimension: 3, p: '¿En qué momento es buena idea tomar agua de cidrón?', o: ['Antes de una carrera', 'En la noche, para descansar', 'Para despertarse rápido', 'Nunca'], c: 1, e: 'Es relajante y se usa para favorecer el sueño.' },
    { dimension: 2, p: '¿De dónde es nativo el cidrón?', o: ['De Sudamérica', 'De la Antártida', 'De Japón', 'De Groenlandia'], c: 0, e: 'Es originario de Sudamérica (Argentina, Chile, Perú).' },
  ],
  hierbabuena: [
    { dimension: 1, p: '¿Cómo son las hojas de la hierbabuena?', o: ['Largas como cintas', 'Arrugadas y de borde dentado', 'Como agujas', 'Redondas y lisas'], c: 1, e: 'Sus hojas son arrugadas, verdes y con el borde en dientes.' },
    { dimension: 3, p: '¿Para qué se toma la hierbabuena después de comer?', o: ['Para la digestión', 'Para tener fiebre', 'Para engordar', 'Para dormir de día'], c: 0, e: 'Ayuda a aliviar la pesadez, los gases y las náuseas.' },
    { dimension: 4, p: '¿Cuál es un uso alternativo de la hierbabuena?', o: ['Hacer ladrillos', 'Dar sabor a bebidas y comidas', 'Pintar paredes', 'Hacer papel'], c: 1, e: 'Se usa en limonadas, salsas y ensaladas.' },
  ],
  romero: [
    { dimension: 2, p: '¿Por qué los estudiantes griegos usaban coronas de romero?', o: ['Para protegerse del sol', 'Porque creían que ayudaba a la memoria', 'Para parecer atletas', 'Para espantar perros'], c: 1, e: 'Creían que su aroma ayudaba a recordar lo aprendido.' },
    { dimension: 2, p: '¿Qué significa "ros marinus", el nombre latino del romero?', o: ['Rosa del mar', 'Rocío del mar', 'Roca marina', 'Río marino'], c: 1, e: 'Significa "rocío del mar", porque crece cerca de las costas.' },
    { dimension: 3, p: '¿Cómo se usa el alcohol de romero?', o: ['Se toma en vaso', 'En frotes sobre músculos adoloridos', 'En los ojos', 'Se inhala fuerte'], c: 1, e: 'Es solo de uso externo: frotes para dolores musculares.' },
  ],
  calentura: [
    { dimension: 1, p: '¿Qué significa la palabra "calentura"?', o: ['Frío', 'Fiebre', 'Hambre', 'Sueño'], c: 1, e: 'Calentura es una forma tradicional de decir fiebre.' },
    { dimension: 3, p: '¿Cómo se usaba la calentura?', o: ['En baños con el agua de sus hojas', 'En ensaladas', 'Como chicle', 'En jugos de fruta'], c: 0, e: 'Con sus hojas cocinadas se hacían baños para la fiebre.' },
    { dimension: 2, p: '¿Con qué se mezclaban sus hojas machacadas para los golpes?', o: ['Con leche condensada', 'Con ron, alcohol o limón', 'Con gaseosa', 'Con arena'], c: 1, e: 'Las hojas se machacaban y mezclaban con ron, alcohol o limón.' },
  ],
  toronjil: [
    { dimension: 2, p: '¿Qué significa "Melissa", el nombre científico del toronjil?', o: ['Miel', 'Abeja', 'Flor', 'Verde'], c: 1, e: 'Melissa significa abeja en griego: a las abejas les encantan sus flores.' },
    { dimension: 3, p: 'El toronjil se usa tradicionalmente para…', o: ['Calmar los nervios y dormir mejor', 'Correr más rápido', 'Crecer el pelo', 'Ver en la oscuridad'], c: 0, e: 'Es una de las aromáticas más usadas para la calma y el sueño.' },
    { dimension: 2, p: '¿Qué famosa bebida crearon los monjes carmelitas con toronjil?', o: ['La limonada de coco', 'El Agua del Carmen', 'El café', 'La aguapanela'], c: 1, e: 'En 1611 crearon el "Agua del Carmen", con toronjil como ingrediente principal.' },
  ],
  mejorana: [
    { dimension: 1, p: '¿De qué hierba de cocina es prima la mejorana?', o: ['Del cilantro', 'Del orégano', 'Del perejil', 'De la cebolla'], c: 1, e: 'Las dos pertenecen al género Origanum.' },
    { dimension: 2, p: 'En la antigua Roma, la mejorana era símbolo de…', o: ['Guerra', 'Felicidad', 'Tristeza', 'Lluvia'], c: 1, e: 'Se hacían coronas de mejorana para los novios como símbolo de felicidad.' },
    { dimension: 4, p: '¿Cuál es el uso más común de la mejorana hoy?', o: ['Como condimento de cocina', 'Como combustible', 'Como pegante', 'Como tinta'], c: 0, e: 'Es una hierba aromática muy usada para sazonar.' },
  ],
  altamisa: [
    { dimension: 1, p: '¿Cómo son las flores de la altamisa de nuestra huerta?', o: ['Rojas y grandes', 'Amarillas como botones', 'Azules en espiga', 'No tiene flores'], c: 1, e: 'Tiene pequeñas flores amarillas redondas, como botones.' },
    { dimension: 3, p: '¿Cómo se usa tradicionalmente la altamisa?', o: ['En baños y emplastos', 'En jugos para niños', 'En helados', 'En el café'], c: 0, e: 'Es de uso externo: baños y paños para dolores y golpes.' },
    { dimension: 4, p: '¿Qué uso alternativo tiene la altamisa en la huerta?', o: ['Atraer mosquitos', 'Repeler insectos y plagas', 'Dar sombra a los árboles', 'Hacer cercas'], c: 1, e: 'Su olor fuerte ayuda a alejar algunos insectos.' },
  ],
  salvia: [
    { dimension: 2, p: '¿Qué significa "salvia" en latín?', o: ['Saltar', 'Salvar o curar', 'Sal', 'Selva'], c: 1, e: 'Viene de "salvare": salvar o curar.' },
    { dimension: 3, p: '¿Cómo se usa la salvia para la garganta?', o: ['En gárgaras', 'En gotas para los oídos', 'Frotada en los pies', 'En helado'], c: 0, e: 'Se hacen gárgaras con la infusión tibia y luego se escupe.' },
    { dimension: 4, p: '¿Qué animales atraen las flores de la salvia?', o: ['Tiburones', 'Colibríes y abejas', 'Serpientes', 'Murciélagos vampiro'], c: 1, e: 'Sus flores moradas atraen polinizadores como colibríes y abejas.' },
  ],
  limonaria: [
    { dimension: 1, p: '¿A qué familia de plantas pertenece la limonaria?', o: ['A los pastos, como el maíz', 'A los cactus', 'A los helechos', 'A los hongos'], c: 0, e: 'Es de la familia de los pastos, como el maíz, el arroz y la caña.' },
    { dimension: 4, p: '¿Qué uso alternativo tiene la limonaria?', o: ['Repeler mosquitos', 'Hacer zapatos', 'Fabricar vidrio', 'Pintar uñas'], c: 0, e: 'Su aroma a limón ayuda a alejar algunos mosquitos.' },
    { dimension: 3, p: '¿Cuándo se toma la limonaria caliente con miel?', o: ['En días de gripa', 'Antes de nadar', 'Para quemarse', 'Nunca'], c: 0, e: 'Tradicionalmente se toma caliente cuando hay resfriado.' },
  ],
};

// Preguntas generales (sirven para pretest/postest y el reto final)
export const GENERALES = [
  { dimension: 1, p: '¿Qué diferencia a una planta medicinal de otras plantas?', o: ['Siempre tiene flores grandes', 'Tiene sustancias que, por tradición o estudios, se usan para cuidar la salud', 'Solo crece en el desierto', 'Es más alta que las demás'], c: 1, e: 'Sus sustancias naturales tienen efectos en el cuerpo y se han usado para la salud.' },
  { dimension: 2, p: '¿Cómo se han transmitido principalmente los saberes sobre plantas medicinales?', o: ['Por la televisión', 'De abuelos y padres a hijos y nietos', 'Solo en libros antiguos', 'Por empresas'], c: 1, e: 'Se transmiten con la observación, la práctica y las enseñanzas en familia.' },
  { dimension: 3, p: '¿Qué debemos tener en cuenta al usar plantas medicinales?', o: ['Todo lo natural se puede tomar sin límite', 'Algunas pueden causar efectos no deseados según la cantidad y la persona', 'Hervirlas mucho las vuelve seguras', 'Secas sirven a cualquier edad'], c: 1, e: 'Natural no siempre significa inofensivo: la cantidad y la persona importan.' },
  { dimension: 4, p: '¿Cómo ayudan las aromáticas a los demás cultivos de la huerta?', o: ['Les roban la luz', 'Sus aromas alejan plagas y atraen polinizadores', 'Les quitan el agua', 'No ayudan en nada'], c: 1, e: 'Sus aromas pueden alejar plagas y atraer abejas y mariposas.' },
];

// Juego "¿Mito o realidad?"
export const MITOS = [
  { t: 'Si una planta es natural, se puede tomar en cualquier cantidad.', real: false, e: 'Falso. Lo natural también puede hacer daño si se toma en exceso.' },
  { t: 'Algunas plantas, como la calentura y la altamisa, son solo de uso externo.', real: true, e: 'Realidad. Se usan en baños y paños, pero no se toman.' },
  { t: 'El hinojo dio nombre a la carrera de maratón.', real: true, e: 'Realidad. Maratón era un campo de hinojo en Grecia.' },
  { t: 'El aceite esencial de romero se puede tomar como jarabe.', real: false, e: 'Falso. Los aceites esenciales son muy concentrados y no se toman.' },
  { t: 'Las aromáticas pueden atraer abejas y ayudar a la huerta.', real: true, e: 'Realidad. El toronjil, el romero y la salvia atraen polinizadores.' },
  { t: 'Una planta medicinal reemplaza siempre al médico.', real: false, e: 'Falso. Si un malestar no pasa, hay que consultar al médico.' },
  { t: 'La limonaria es de la misma familia que el maíz.', real: true, e: 'Realidad. Ambas son de la familia de los pastos.' },
  { t: 'Los niños deben preparar las aromáticas solos con agua hirviendo.', real: false, e: 'Falso. Un adulto debe manejar el agua caliente.' },
  { t: 'Los saberes sobre plantas se aprenden escuchando a los abuelos.', real: true, e: 'Realidad. Se transmiten de generación en generación.' },
  { t: 'El cidrón y la hierbaluisa son la misma planta.', real: true, e: 'Realidad. Son nombres distintos para Aloysia citrodora.' },
  { t: 'Si una planta huele rico, se puede comer sin preguntar.', real: false, e: 'Falso. Primero hay que identificarla bien y preguntar a un adulto.' },
  { t: 'La salvia para la garganta se usa en gárgaras y luego se escupe.', real: true, e: 'Realidad. Así se usa tradicionalmente.' },
];

// Mezcla las opciones de una pregunta para que la respuesta correcta no quede siempre en el mismo lugar.
export function mezclarOpciones(q) {
  const orden = q.o.map((_, i) => i);
  for (let i = orden.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [orden[i], orden[j]] = [orden[j], orden[i]];
  }
  return { ...q, o: orden.map((i) => q.o[i]), c: orden.indexOf(q.c) };
}
