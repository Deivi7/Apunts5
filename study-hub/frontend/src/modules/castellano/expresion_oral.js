import { createModule } from '../createModule.js'
import theoryHtml from '../../../../content-packages/topics/castellano/expresion_oral/theory.html?raw'

export default createModule({
  theoryHtml,
  resources: [],
  documents: [],
  exercisesBySection: {
    estructura: [
      {
        id: 'cas-eo-ord',
        type: 'ordering',
        title: 'Ordena los 4 pasos del Genially «Expresión Oral: Opinión Personal»',
        instructions: 'Coloca del primer al cuarto paso según la línea temporal oficial.',
        maxScore: 4,
        config: { xp: 12 },
        content: {
          items: [
            'Elegir un tema sobre el que tengas una opinión clara.',
            'Buscar información y pensar al menos 3 argumentos para defender tu tesis.',
            'Organizar la exposición siguiendo la estructura: Tesis, Argumentos con conectores y Conclusión.',
            'Ensayar la exposición en voz alta cuidando la entonación, el volumen, la postura y el contacto visual.',
          ],
          order: [
            'Elegir un tema sobre el que tengas una opinión clara.',
            'Buscar información y pensar al menos 3 argumentos para defender tu tesis.',
            'Organizar la exposición siguiendo la estructura: Tesis, Argumentos con conectores y Conclusión.',
            'Ensayar la exposición en voz alta cuidando la entonación, el volumen, la postura y el contacto visual.',
          ],
        },
      },
      {
        id: 'cas-eo-match',
        type: 'matching',
        title: 'Identifica las partes y conectores de una exposición de opinión personal',
        maxScore: 6,
        config: { xp: 15 },
        content: {
          pairs: [
            { left: '«En mi opinión, todos los colegios deberían tener un huerto escolar.»', right: 'Tesis (idea u opinión que se defiende)' },
            { left: '«En primer lugar, porque aprendemos cómo crecen las verduras en la naturaleza.»', right: 'Argumento 1 (primera razón)' },
            { left: '«Además, fomenta el trabajo en equipo y el respeto al medio ambiente.»', right: 'Argumento 2 (segunda razón con conector de adición)' },
            { left: '«En conclusión, un huerto escolar mejora nuestra educación y nuestra salud.»', right: 'Conclusión (resumen final)' },
            { left: 'En mi opinión / Desde mi punto de vista / Considero que', right: 'Conectores para introducir la tesis' },
            { left: 'En conclusión / En resumen / Por todo ello', right: 'Conectores para cerrar la conclusión' },
          ],
        },
      },
    ],
    oratoria: [
      {
        id: 'cas-eo-mc',
        type: 'multiple_choice',
        title: 'Reto del Orador: cómo hacer una gran exposición oral en clase',
        maxScore: 5,
        config: { xp: 15 },
        content: {
          questions: [
            {
              id: 'o1',
              prompt: 'Según el Genially de Expresión Oral, ¿cuántos argumentos como mínimo conviene preparar para defender tu opinión?',
              options: ['Al menos 3 argumentos', 'Ningún argumento, solo repetir la tesis', 'Veinte poemas en latín'],
              correct: 'Al menos 3 argumentos',
            },
            {
              id: 'o2',
              prompt: '¿Qué elementos de comunicación NO verbal y oral debes cuidar al exponer ante la clase?',
              options: [
                'La entonación, el volumen de voz, la postura corporal y el contacto visual con el público',
                'Taparse la cara con el folio y hablar en voz muy bajita',
                'Mirar solo al suelo y leer a toda velocidad sin respirar',
              ],
              correct: 'La entonación, el volumen de voz, la postura corporal y el contacto visual con el público',
            },
            {
              id: 'o3',
              prompt: 'Si quieres añadir una segunda o tercera razón a favor de tu tesis, ¿qué conector es el más adecuado?',
              options: ['Además / En segundo lugar / Por otra parte', 'Érase una vez', 'Punto final'],
              correct: 'Además / En segundo lugar / Por otra parte',
            },
            {
              id: 'o4',
              prompt: '¿Por qué no es un argumento válido decir simplemente «Porque sí y punto»?',
              options: [
                'Porque un argumento debe aportar una razón, dato o ejemplo coherente que justifique la tesis',
                'Porque es demasiado largo',
                'Porque tiene demasiados tecnicismos',
              ],
              correct: 'Porque un argumento debe aportar una razón, dato o ejemplo coherente que justifique la tesis',
            },
            {
              id: 'o5',
              prompt: '¿Para qué sirve la conclusión al final de tu exposición oral?',
              options: [
                'Para resumir la tesis y los argumentos principales dejando clara tu idea final',
                'Para cambiar de tema y empezar otra exposición distinta',
                'Para pedir perdón por haber hablado',
              ],
              correct: 'Para resumir la tesis y los argumentos principales dejando clara tu idea final',
            },
          ],
        },
      },
    ],
  },
})
