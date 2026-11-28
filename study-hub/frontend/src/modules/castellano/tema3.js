import { createModule } from '../createModule.js'
import theoryHtml from '../../../../content-packages/topics/castellano/tema3/theory.html?raw'

const TEMA3_QUIZ = [
  {
    question: '¿Cuáles son las vocales ABIERTAS (o fuertes) y cuáles las CERRADAS (o débiles)?',
    options: [
      'Abiertas: A, E, O · Cerradas: I, U',
      'Abiertas: I, U · Cerradas: A, E, O',
      'Abiertas: A, I, U · Cerradas: E, O',
      'Todas las vocales son abiertas',
    ],
    correct: 0,
    hint: 'Al pronunciar A, E, O abrimos la boca; con I, U la cerramos.',
  },
  {
    question: '¿Por qué la palabra «María» o «baúl» lleva tilde y forma un HIATO aunque no cumpla las reglas generales?',
    options: [
      'Porque se juntan una vocal abierta y una cerrada TÓNICA (í, ú), que siempre lleva tilde y rompe el diptongo',
      'Porque todas las palabras con cinco letras llevan tilde',
      'Porque dos vocales cerradas siempre se separan',
      'Porque es un diptongo sin tilde',
    ],
    correct: 0,
    hint: 'Abierta + cerrada tónica (í/ú) = hiato con tilde obligatoria en la cerrada.',
  },
  {
    question: '¿Cómo se separa en sílabas la palabra «teatro» y qué contiene?',
    options: [
      'te-a-tro (Hiato de dos vocales abiertas)',
      'tea-tro (Diptongo de dos vocales abiertas)',
      'te-at-ro (Diptongo creciente)',
      't-ea-tro (No tiene vocales)',
    ],
    correct: 0,
    hint: 'Dos vocales abiertas (e-a) nunca pueden ir en la misma sílaba: forman hiato.',
  },
  {
    question: 'En «Aquellos tres perros tienen mucha hambre», ¿de qué tipo son los determinantes «Aquellos», «tres» y «mucha»?',
    options: [
      'Aquellos = demostrativo (lejos), tres = numeral cardinal, mucha = indefinido',
      'Aquellos = artículo, tres = indefinido, mucha = numeral ordinal',
      'Aquellos = posesivo, tres = demostrativo, mucha = interrogativo',
      'Todos son pronombres personales',
    ],
    correct: 0,
    hint: 'Aquellos indica lejanía, tres cantidad exacta y mucha cantidad imprecisa.',
  },
  {
    question: '¿Cuál es la diferencia fundamental entre un DETERMINANTE y un PRONOMBRE?',
    options: [
      'El determinante acompaña al sustantivo y el pronombre sustituye al sustantivo',
      'El determinante sustituye al verbo y el pronombre acompaña al adjetivo',
      'No hay ninguna diferencia, son exactamente lo mismo',
      'Los determinantes son invariables y los pronombres no existen',
    ],
    correct: 0,
    hint: 'Si lleva el sustantivo al lado («este libro») es determinante; si va en lugar del nombre («este es mío») es pronombre.',
  },
  {
    question: '¿Cuáles de estos pronombres personales son ÁTONOS (acompañan siempre al verbo)?',
    options: [
      'me, te, se, nos, os, lo, la, le, los, las, les',
      'yo, tú, él, nosotros, vosotros, ellos',
      'mí, conmigo, ti, contigo',
      'este, ese, aquel',
    ],
    correct: 0,
    hint: 'Los átonos no pueden ir solos: me dijo, te vi, nos llamaron.',
  },
  {
    question: 'Los adjetivos «inteligente», «feliz» y «azul» tienen la misma forma para masculino y femenino. Son adjetivos…',
    options: [
      'De una terminación',
      'De dos terminaciones',
      'En grado superlativo',
      'Pronombres personales',
    ],
    correct: 0,
    hint: 'Decimos «niño feliz» y «niña feliz» sin cambiar la terminación.',
  },
  {
    question: 'En la oración «Marta es tan rápida como Lucía», ¿en qué grado está el adjetivo «rápida»?',
    options: [
      'Grado comparativo de igualdad (tan… como)',
      'Grado comparativo de superioridad (más… que)',
      'Grado superlativo',
      'Grado positivo',
    ],
    correct: 0,
    hint: 'La estructura «tan + adjetivo + como» expresa comparativo de igualdad.',
  },
  {
    question: '¿Cuáles son el comparativo y el superlativo irregulares (sintéticos) del adjetivo «bueno»?',
    options: [
      'Comparativo: mejor · Superlativo: óptimo',
      'Comparativo: peor · Superlativo: pésimo',
      'Comparativo: mayor · Superlativo: máximo',
      'Comparativo: superior · Superlativo: supremo',
    ],
    correct: 0,
    hint: 'Bueno → mejor → óptimo; malo → peor → pésimo.',
  },
  {
    question: '¿Cuáles son el comparativo y el superlativo irregulares de «pequeño»?',
    options: [
      'Comparativo: menor · Superlativo: mínimo',
      'Comparativo: mayor · Superlativo: máximo',
      'Comparativo: inferior · Superlativo: ínfimo',
      'Comparativo: peor · Superlativo: pésimo',
    ],
    correct: 0,
    hint: 'Grande → mayor → máximo; pequeño → menor → mínimo.',
  },
]

export default createModule({
  theoryHtml,
  resources: [],
  documents: [],
  exercisesBySection: {
    diptongos_hiatos: [
      {
        id: 'cas-t3-dh-dnd',
        type: 'custom',
        title: 'Clasifica: ¿Diptongo o Hiato?',
        instructions: 'Arrastra cada palabra a su columna según si sus vocales van en la misma sílaba (Diptongo) o en sílabas separadas (Hiato).',
        maxScore: 12,
        config: { xp: 20, component: 'DragClassify', hideCheck: true },
        content: {
          component: 'DragClassify',
          zones: [
            { id: 'diptongo', title: '🤝 Diptongo (misma sílaba)', color: '#059669' },
            { id: 'hiato', title: '✂️ Hiato (sílabas distintas)', color: '#7c3aed' },
          ],
          items: [
            { id: 'dh1', label: 'cielo (cie-lo)', zone: 'diptongo' },
            { id: 'dh2', label: 'ciudad (ciu-dad)', zone: 'diptongo' },
            { id: 'dh3', label: 'camión (ca-mión)', zone: 'diptongo' },
            { id: 'dh4', label: 'peine (pei-ne)', zone: 'diptongo' },
            { id: 'dh5', label: 'ruido (rui-do)', zone: 'diptongo' },
            { id: 'dh6', label: 'náutico (náu-ti-co)', zone: 'diptongo' },
            { id: 'dh7', label: 'María (Ma-rí-a)', zone: 'hiato' },
            { id: 'dh8', label: 'baúl (ba-úl)', zone: 'hiato' },
            { id: 'dh9', label: 'teatro (te-a-tro)', zone: 'hiato' },
            { id: 'dh10', label: 'país (pa-ís)', zone: 'hiato' },
            { id: 'dh11', label: 'león (le-ón)', zone: 'hiato' },
            { id: 'dh12', label: 'búho (bú-ho)', zone: 'hiato' },
          ],
        },
      },
      {
        id: 'cas-t3-dh-mc',
        type: 'multiple_choice',
        title: 'Reglas de acentuación en diptongos e hiatos',
        maxScore: 5,
        config: { xp: 15 },
        content: {
          questions: [
            {
              id: 'q1',
              prompt: '«Después» tiene un diptongo (u + e) y lleva tilde en la «e» porque…',
              options: [
                'Es aguda terminada en -s y en los diptongos la tilde va sobre la vocal abierta',
                'Es un hiato de dos vocales abiertas',
                'Todas las palabras con u llevan tilde',
              ],
              correct: 'Es aguda terminada en -s y en los diptongos la tilde va sobre la vocal abierta',
            },
            {
              id: 'q2',
              prompt: '«Cuídate» tiene un diptongo de dos vocales cerradas (u + i) y lleva tilde porque…',
              options: [
                'Es esdrújula y en dos vocales cerradas la tilde se coloca en la segunda vocal',
                'Las dos vocales cerradas forman siempre un hiato',
                'Es aguda terminada en consonante',
              ],
              correct: 'Es esdrújula y en dos vocales cerradas la tilde se coloca en la segunda vocal',
            },
            {
              id: 'q3',
              prompt: '«Maíz» y «caída» llevan tilde en la «í» aunque no sigan las reglas generales porque…',
              options: [
                'Son hiatos de vocal abierta + vocal cerrada tónica (í), que llevan tilde siempre',
                'Son diptongos sin tilde',
                'Son palabras sobresdrújulas',
              ],
              correct: 'Son hiatos de vocal abierta + vocal cerrada tónica (í), que llevan tilde siempre',
            },
            {
              id: 'q4',
              prompt: 'En la palabra «búho», la letra «h» intercalada…',
              options: [
                'No impide que la «ú» tónica y la «o» formen un hiato (bú-ho)',
                'Impide el hiato y quita la tilde',
                'Convierte la palabra en un monosílabo',
              ],
              correct: 'No impide que la «ú» tónica y la «o» formen un hiato (bú-ho)',
            },
            {
              id: 'q5',
              prompt: '«Aéreo» (a-é-re-o) tiene hiatos de vocales abiertas y lleva tilde porque…',
              options: [
                'Los hiatos de dos vocales abiertas siguen las reglas generales y «aéreo» es esdrújula',
                'Tiene vocales cerradas tónicas',
                'Es una palabra aguda',
              ],
              correct: 'Los hiatos de dos vocales abiertas siguen las reglas generales y «aéreo» es esdrújula',
            },
          ],
        },
      },
    ],
    determinantes: [
      {
        id: 'cas-t3-det-match',
        type: 'matching',
        title: 'Los 7 tipos de determinantes (Genially Tema 3)',
        instructions: 'Empareja cada grupo de determinantes con su clase oficial.',
        maxScore: 7,
        config: { xp: 16 },
        content: {
          pairs: [
            { left: 'el, la, los, las / un, una, unos, unas / al, del', right: 'Artículos (determinados, indeterminados y contractos)' },
            { left: 'este, esta (cerca) / ese, esa (media) / aquel, aquella (lejos)', right: 'Demostrativos' },
            { left: 'mi, tu, su, nuestro/a, vuestro/a, mío, tuyo, suyo', right: 'Posesivos' },
            { left: 'dos, cinco, veinte (cardinales) / primero, tercero (ordinales)', right: 'Numerales' },
            { left: 'algún, ningún, muchos, pocos, varios, bastantes, otros', right: 'Indefinidos (cantidad imprecisa)' },
            { left: '¿Qué libro?, ¿Cuántos años?, ¿Cuál camino?', right: 'Interrogativos (acompañan al nombre preguntando)' },
            { left: '¡Qué alegría!, ¡Cuánta gente!', right: 'Exclamativos (acompañan al nombre exclamando)' },
          ],
        },
      },
      {
        id: 'cas-t3-det-mc',
        type: 'multiple_choice',
        title: 'Identifica el determinante en cada oración',
        maxScore: 5,
        config: { xp: 15 },
        content: {
          questions: [
            {
              id: 'd1',
              prompt: 'En «Aquella montaña está cubierta de nieve», «Aquella» es un determinante…',
              options: ['Demostrativo de lejanía', 'Demostrativo de cercanía', 'Posesivo de varios poseedores'],
              correct: 'Demostrativo de lejanía',
            },
            {
              id: 'd2',
              prompt: 'En «Nuestro equipo quedó en segundo lugar», «Nuestro» y «segundo» son…',
              options: [
                'Nuestro = posesivo (varios poseedores) · segundo = numeral ordinal',
                'Nuestro = indefinido · segundo = numeral cardinal',
                'Nuestro = artículo · segundo = demostrativo',
              ],
              correct: 'Nuestro = posesivo (varios poseedores) · segundo = numeral ordinal',
            },
            {
              id: 'd3',
              prompt: 'En «He leído varios cómics y tres novelas», «varios» y «tres» son…',
              options: [
                'varios = indefinido · tres = numeral cardinal',
                'varios = numeral ordinal · tres = indefinido',
                'Ambos son artículos indeterminados',
              ],
              correct: 'varios = indefinido · tres = numeral cardinal',
            },
            {
              id: 'd4',
              prompt: '¿Cuáles son los dos artículos contractos del español y cómo se forman?',
              options: [
                'al (a + el) y del (de + el)',
                'el y la',
                'un y una',
              ],
              correct: 'al (a + el) y del (de + el)',
            },
            {
              id: 'd5',
              prompt: 'En «¡Qué sorpresa tan grande!», «Qué» acompaña al sustantivo «sorpresa», por tanto es un…',
              options: ['Determinante exclamativo', 'Pronombre personal átono', 'Artículo determinado'],
              correct: 'Determinante exclamativo',
            },
          ],
        },
      },
    ],
    pronombres: [
      {
        id: 'cas-t3-pron-dnd',
        type: 'custom',
        title: 'Pronombres personales: ¿Tónicos o Átonos?',
        instructions: 'Arrastra cada pronombre personal a su equipo correspondiente.',
        maxScore: 10,
        config: { xp: 18, component: 'DragClassify', hideCheck: true },
        content: {
          component: 'DragClassify',
          zones: [
            { id: 'tonico', title: '💪 Tónicos (pueden ir solos)', color: '#059669' },
            { id: 'atono', title: '🔗 Átonos (pegados al verbo)', color: '#0284c7' },
          ],
          items: [
            { id: 'p1', label: 'yo / mí / conmigo', zone: 'tonico' },
            { id: 'p2', label: 'tú / ti / contigo', zone: 'tonico' },
            { id: 'p3', label: 'él / ella / usted', zone: 'tonico' },
            { id: 'p4', label: 'nosotros / nosotras', zone: 'tonico' },
            { id: 'p5', label: 'vosotros / ellos / ellas', zone: 'tonico' },
            { id: 'p6', label: 'me (me dijo)', zone: 'atono' },
            { id: 'p7', label: 'te (te llamé)', zone: 'atono' },
            { id: 'p8', label: 'se / lo / la / le', zone: 'atono' },
            { id: 'p9', label: 'nos / os', zone: 'atono' },
            { id: 'p10', label: 'los / las / les', zone: 'atono' },
          ],
        },
      },
      {
        id: 'cas-t3-pron-mc',
        type: 'multiple_choice',
        title: 'Reto de Examen: ¿Es Determinante o es Pronombre?',
        instructions: 'Recuerda: si acompaña a un sustantivo es determinante; si lo sustituye es pronombre.',
        maxScore: 5,
        config: { xp: 15 },
        content: {
          questions: [
            {
              id: 'pr1',
              prompt: 'En «Esta mochila es roja, pero AQUELLA es azul», la palabra «AQUELLA» va sola sustituyendo a «mochila». Es un…',
              options: ['Pronombre demostrativo', 'Determinante demostrativo', 'Adjetivo calificativo'],
              correct: 'Pronombre demostrativo',
            },
            {
              id: 'pr2',
              prompt: 'En «ELLA ME regaló un libro», ¿qué clase de palabras son «ELLA» y «ME»?',
              options: [
                'ELLA = pronombre personal tónico (3ª sing.) · ME = pronombre personal átono (1ª sing.)',
                'ELLA = determinante artículo · ME = determinante posesivo',
                'Ambos son adjetivos superlativos',
              ],
              correct: 'ELLA = pronombre personal tónico (3ª sing.) · ME = pronombre personal átono (1ª sing.)',
            },
            {
              id: 'pr3',
              prompt: 'En «Tengo tres lápices y tú tienes DOS», la palabra «DOS» sustituye a «lápices». Es un…',
              options: ['Pronombre numeral cardinal', 'Determinante numeral cardinal', 'Pronombre indefinido'],
              correct: 'Pronombre numeral cardinal',
            },
            {
              id: 'pr4',
              prompt: 'En «ALGUIEN ha llamado a la puerta», «ALGUIEN» nunca acompaña a un nombre. Es un…',
              options: ['Pronombre indefinido', 'Determinante indefinido', 'Pronombre posesivo'],
              correct: 'Pronombre indefinido',
            },
            {
              id: 'pr5',
              prompt: '¿Por qué lleva tilde «él» cuando es pronombre personal («Él vino ayer») y no lleva tilde en «el perro»?',
              options: [
                'Por la tilde diacrítica: «él» con tilde es pronombre personal y «el» sin tilde es determinante artículo',
                'Porque todos los monosílabos llevan tilde',
                'Es una falta de ortografía',
              ],
              correct: 'Por la tilde diacrítica: «él» con tilde es pronombre personal y «el» sin tilde es determinante artículo',
            },
          ],
        },
      },
    ],
    adjetivo: [
      {
        id: 'cas-t3-adj-match',
        type: 'matching',
        title: 'Comparativos y Superlativos Irregulares (Tabla Oficial Genially Tema 3)',
        instructions: 'Empareja cada adjetivo en grado positivo con su comparativo y su superlativo sintético.',
        maxScore: 6,
        config: { xp: 15 },
        content: {
          pairs: [
            { left: 'Bueno', right: 'Comparativo: Mejor · Superlativo: Óptimo' },
            { left: 'Malo', right: 'Comparativo: Peor · Superlativo: Pésimo' },
            { left: 'Grande', right: 'Comparativo: Mayor · Superlativo: Máximo' },
            { left: 'Pequeño', right: 'Comparativo: Menor · Superlativo: Mínimo' },
            { left: 'Alto', right: 'Comparativo: Superior · Superlativo: Supremo' },
            { left: 'Bajo', right: 'Comparativo: Inferior · Superlativo: Ínfimo' },
          ],
        },
      },
      {
        id: 'cas-t3-adj-mc',
        type: 'multiple_choice',
        title: 'Terminaciones y grados del adjetivo',
        maxScore: 5,
        config: { xp: 15 },
        content: {
          questions: [
            {
              id: 'ad1',
              prompt: '¿Cuál de estos adjetivos es de UNA sola terminación (no cambia entre masculino y femenino)?',
              options: ['amable (niño amable / niña amable)', 'rojo (coche rojo / casa roja)', 'listo (chico listo / chica lista)'],
              correct: 'amable (niño amable / niña amable)',
            },
            {
              id: 'ad2',
              prompt: 'En «Este avión es más veloz que el tren», el adjetivo está en…',
              options: [
                'Grado comparativo de superioridad',
                'Grado comparativo de inferioridad',
                'Grado superlativo',
              ],
              correct: 'Grado comparativo de superioridad',
            },
            {
              id: 'ad3',
              prompt: 'En «La película fue divertidísima y superentretenida», los adjetivos están en…',
              options: ['Grado superlativo', 'Grado positivo', 'Grado comparativo de igualdad'],
              correct: 'Grado superlativo',
            },
            {
              id: 'ad4',
              prompt: 'En «El leopardo es menos pesado que el león», el adjetivo está en…',
              options: [
                'Grado comparativo de inferioridad',
                'Grado comparativo de igualdad',
                'Grado positivo',
              ],
              correct: 'Grado comparativo de inferioridad',
            },
            {
              id: 'ad5',
              prompt: 'Si decimos «Obtuvo un resultado ÓPTIMO», ¿de qué adjetivo es superlativo «óptimo»?',
              options: ['De bueno', 'De grande', 'De alto'],
              correct: 'De bueno',
            },
          ],
        },
      },
    ],
    quiz: [
      {
        id: 'cas-t3-master-quiz',
        type: 'custom',
        title: 'Quiz de Examen: Tema 3 Completo (10 preguntas)',
        instructions: 'Demuestra que dominas diptongos, hiatos, determinantes, pronombres y adjetivos.',
        maxScore: 10,
        config: { xp: 25, component: 'MasterQuiz', hideCheck: true, questionCount: 10 },
        content: {
          component: 'MasterQuiz',
          questions: TEMA3_QUIZ,
          questionCount: 10,
        },
      },
    ],
  },
})
