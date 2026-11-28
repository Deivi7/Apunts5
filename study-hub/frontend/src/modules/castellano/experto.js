import { createModule } from '../createModule.js'
import theoryHtml from '../../../../content-packages/topics/castellano/experto/theory.html?raw'

export default createModule({
  theoryHtml,
  resources: [],
  documents: [],
  exercisesBySection: {
    verbo_experto: [
      {
        id: 'cas-exp-verb-match',
        type: 'matching',
        title: 'Domina el verbo y su conjugación verbal',
        instructions: 'Empareja cada concepto o forma verbal con su análisis.',
        maxScore: 6,
        config: { xp: 15 },
        content: {
          pairs: [
            { left: 'Raíz (lexema) de «saltábamos»', right: 'salt- (se obtiene quitando -ar al infinitivo saltar)' },
            { left: 'Desinencia (morfema) de «saltábamos»', right: '-ábamos (indica 1ª persona, plural, pasado, indicativo)' },
            { left: 'Modo Indicativo', right: 'Expresa acciones reales (ej. «Hoy estudiamos lengua»)' },
            { left: 'Modo Subjuntivo', right: 'Expresa deseo, duda o posibilidad (ej. «Ojalá apruebe»)' },
            { left: 'Modo Imperativo', right: 'Expresa una orden o mandato (ej. «¡Escuchad con atención!»)' },
            { left: 'Tiempo compuesto («hemos aprendido»)', right: 'Verbo auxiliar haber + participio (-ado / -ido)' },
          ],
        },
      },
      {
        id: 'cas-exp-verb-lab',
        type: 'custom',
        title: 'Laboratorio práctico del Verbo',
        instructions: 'Practica infinitivos, conjugaciones y formas verbales para preparar la actividad de clase.',
        maxScore: 26,
        config: { xp: 25, component: 'VerbLab', hideCheck: true },
        content: { component: 'VerbLab' },
      },
    ],
    poema_estrofas: [
      {
        id: 'cas-exp-est-match',
        type: 'matching',
        title: 'Tipos de estrofas en un poema',
        instructions: 'Empareja cada tipo de estrofa con su número de versos y esquema de rima.',
        maxScore: 6,
        config: { xp: 15 },
        content: {
          pairs: [
            { left: 'Pareado (aa / AA)', right: 'Estrofa de 2 versos que riman entre sí' },
            { left: 'Terceto (ABA)', right: 'Estrofa de 3 versos de arte mayor donde riman el 1º y el 3º' },
            { left: 'Redondilla (abba)', right: '4 versos de arte menor (8 sílabas): riman 1º-4º y 2º-3º' },
            { left: 'Cuarteta (abab)', right: '4 versos de arte menor (8 sílabas): riman 1º-3º y 2º-4º' },
            { left: 'Cuarteto (ABBA)', right: '4 versos de arte mayor (11 sílabas): riman 1º-4º y 2º-3º' },
            { left: 'Serventesio (ABAB)', right: '4 versos de arte mayor (11 sílabas): riman 1º-3º y 2º-4º' },
          ],
        },
      },
      {
        id: 'cas-exp-est-mc',
        type: 'multiple_choice',
        title: 'Poema, rima y estrofas (Preguntas para tu exposición)',
        maxScore: 5,
        config: { xp: 15 },
        content: {
          questions: [
            {
              id: 'pe1',
              prompt: '¿Cómo se llama cada una de las líneas de un poema y cómo se llama la agrupación de varias líneas?',
              options: [
                'Cada línea es un verso y la agrupación de versos es una estrofa',
                'Cada línea es una estrofa y la agrupación es un párrafo',
                'Cada línea es un capítulo',
              ],
              correct: 'Cada línea es un verso y la agrupación de versos es una estrofa',
            },
            {
              id: 'pe2',
              prompt: 'Si dos versos terminan en «montaña» y «cabaña», ¿qué tipo de rima tienen?',
              options: [
                'Rima consonante (se repiten vocales y consonantes desde la última vocal tónica: -aña)',
                'Rima asonante (solo coinciden las vocales)',
                'Versos libres sin rima',
              ],
              correct: 'Rima consonante (se repiten vocales y consonantes desde la última vocal tónica: -aña)',
            },
            {
              id: 'pe3',
              prompt: '¿Cuántas sílabas tienen los versos de ARTE MENOR y con qué letras se indica su esquema de rima?',
              options: [
                '8 sílabas o menos, y se indican con letras minúsculas (a, b…)',
                '9 sílabas o más, y se indican con letras mayúsculas (A, B…)',
                'Más de 20 sílabas',
              ],
              correct: '8 sílabas o menos, y se indican con letras minúsculas (a, b…)',
            },
            {
              id: 'pe4',
              prompt: 'Una estrofa de 2 versos que riman entre sí (aa o AA) se llama…',
              options: ['Pareado', 'Terceto', 'Cuarteto'],
              correct: 'Pareado',
            },
            {
              id: 'pe5',
              prompt: '¿Qué diferencia hay entre una REDONDILLA (abba) y una CUARTETA (abab)?',
              options: [
                'Ambas tienen 4 versos de arte menor, pero en la redondilla riman 1º-4º y 2º-3º (abba) y en la cuarteta riman 1º-3º y 2º-4º (abab)',
                'La redondilla tiene 2 versos y la cuarteta tiene 10 versos',
                'No tienen rima',
              ],
              correct: 'Ambas tienen 4 versos de arte menor, pero en la redondilla riman 1º-4º y 2º-3º (abba) y en la cuarteta riman 1º-3º y 2º-4º (abab)',
            },
          ],
        },
      },
    ],
  },
})
