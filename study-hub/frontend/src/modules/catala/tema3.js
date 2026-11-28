import { createModule } from '../createModule.js'
import theoryHtml from '../../../../content-packages/topics/catala/tema3/theory.html?raw'

export default createModule({
  theoryHtml,
  resources: [],
  documents: [],
  exercisesBySection: {
    ortografia: [
      {
        id: 'cat-t3-orto-match',
        type: 'matching',
        title: 'Normes d’ortografia catalana (Tema 3)',
        instructions: 'Emparella cada regla ortogràfica amb els seus exemples oficials.',
        maxScore: 6,
        config: { xp: 15 },
        content: {
          pairs: [
            { left: 'Imperfet dels verbs en -AR (cantava, ballàvem) i darrere de N (canvi, enveja)', right: 'S’escriuen sempre amb V en català' },
            { left: 'Davant de B i P (camp, ombra) i doble MM (immens)', right: 'S’escriuen amb M' },
            { left: 'G i TG davant de E, I (gelat, metge, viatge)', right: 'So palatal sonor davant e, i' },
            { left: 'J i TJ davant de A, O, U (jardí, platja, mitjons)', right: 'So palatal sonor davant a, o, u' },
            { left: 'IG a final de paraula quan deriva en j/g/tj/tg (roig → roja, passeig → passejar)', right: 'Final en -ig' },
            { left: 'SS entre vocals (tassa, passar), C davant e/i (cel) i Ç davant a/o/u o final (plaça, feliç)', right: 'Esse sorda' },
          ],
        },
      },
      {
        id: 'cat-t3-orto-mc',
        type: 'multiple_choice',
        title: 'Repte d’ortografia: B/V, G/J/TG/TJ/TX/IG i S/SS/C/Ç/Z',
        maxScore: 5,
        config: { xp: 15 },
        content: {
          questions: [
            {
              id: 'o1',
              prompt: 'Com s’escriu en català l’imperfet del verb cantar («Quan era petit, ell…») i la paraula darrere de N («…de roba»)?',
              options: [
                'Ell cantava (amb V) i un canvi (amb NV)',
                'Ell cantaba (amb B) i un cambi (amb MB)',
                'Ell cantava i un cambi',
              ],
              correct: 'Ell cantava (amb V) i un canvi (amb NV)',
            },
            {
              id: 'o2',
              prompt: 'Per què «platja» s’escriu amb TJ i «viatge» s’escriu amb TG?',
              options: [
                'Perquè escrivim TJ davant de A, O, U (platja) i TG davant de E, I (viatge)',
                'Perquè les paraules curtes van amb TJ i les llargues amb TG',
                'S’escriuen igual',
              ],
              correct: 'Perquè escrivim TJ davant de A, O, U (platja) i TG davant de E, I (viatge)',
            },
            {
              id: 'o3',
              prompt: 'Per què «passeig» i «roig» acaben en -IG i en canvi «despatx» acaba en -TX?',
              options: [
                'Perquè els derivats de passeig i roig tenen J/G (passejar, roja), mentre que els de despatx tenen TX (despatxar)',
                'Perquè totes les paraules del català acaben en -IG',
                'Perquè són verbs en gerundi',
              ],
              correct: 'Perquè els derivats de passeig i roig tenen J/G (passejar, roja), mentre que els de despatx tenen TX (despatxar)',
            },
            {
              id: 'o4',
              prompt: 'Quina d’aquestes paraules té una ESSE SONORA (que vibra entre vocals)?',
              options: ['casa / rosa (una sola S entre vocals)', 'tassa / passar (doble SS)', 'plaça / cançó (Ç)'],
              correct: 'casa / rosa (una sola S entre vocals)',
            },
            {
              id: 'o5',
              prompt: 'Tria la sèrie de paraules on TOTES estan ben escrites amb H:',
              options: [
                'hivern, herba, hospital, ahir, tothom',
                'ivern, erba, ospital, air',
                'hibern, erva, ospital',
              ],
              correct: 'hivern, herba, hospital, ahir, tothom',
            },
          ],
        },
      },
    ],
    verb: [
      {
        id: 'cat-t3-verb-mc',
        type: 'multiple_choice',
        title: 'El verb en català: les 3 conjugacions, arrel, desinència i formes no personals',
        maxScore: 5,
        config: { xp: 15 },
        content: {
          questions: [
            {
              id: 'v1',
              prompt: 'Quines terminacions d’infinitiu corresponen a cadascuna de les 3 conjugacions en català?',
              options: [
                '1a conjugació: -AR · 2a conjugació: -ER / -RE · 3a conjugació: -IR',
                '1a conjugació: -IR · 2a conjugació: -AR · 3a conjugació: -ER',
                'Tots els verbs acaben en -AR',
              ],
              correct: '1a conjugació: -AR · 2a conjugació: -ER / -RE · 3a conjugació: -IR',
            },
            {
              id: 'v2',
              prompt: 'A quina conjugació pertanyen els verbs «perdre», «batre» i «córrer»?',
              options: ['A la 2a conjugació (-ER / -RE)', 'A la 1a conjugació (-AR)', 'A la 3a conjugació (-IR)'],
              correct: 'A la 2a conjugació (-ER / -RE)',
            },
            {
              id: 'v3',
              prompt: 'En quina lletra acaben sempre els GERUNDIS en català («cantant», «corrent», «dormint»)?',
              options: ['Acaben en -NT (-ant, -ent, -int)', 'Acaben en -NDO', 'Acaben en -AR'],
              correct: 'Acaben en -NT (-ant, -ent, -int)',
            },
            {
              id: 'v4',
              prompt: 'A la forma verbal «cantarem», quina és l’arrel i quin temps indica la desinència «-arem»?',
              options: [
                'Arrel: cant- · Desinència: -arem (1a persona plural, futur)',
                'Arrel: -arem · Desinència: cant- (passat)',
                'És una forma no personal',
              ],
              correct: 'Arrel: cant- · Desinència: -arem (1a persona plural, futur)',
            },
            {
              id: 'v5',
              prompt: 'Quines són les tres formes NO personals del verb «dormir»?',
              options: [
                'Infinitiu: dormir · Gerundi: dormint · Participi: dormit',
                'Jo dormo, tu dorms, ell dorm',
                'Dormia, dormiré, dormís',
              ],
              correct: 'Infinitiu: dormir · Gerundi: dormint · Participi: dormit',
            },
          ],
        },
      },
    ],
  },
})
