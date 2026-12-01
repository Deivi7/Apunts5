import { createModule } from '../createModule.js'
import { ACCENT_WORDWALL_ZONES, TEMA2_MASTER_QUIZ } from './tema2Data.js'

export default createModule({
  resources: [
    {
      title: 'Genially Tema 2 Català',
      url: 'https://view.genially.com/688f04ef7c44033a35558dac',
    },
    {
      title: 'Wordwall: Accentuació',
      url: 'https://wordwall.net/es/resource/36179166/catal%C3%A0/accentuaci%C3%B3',
    },
  ],
  exercisesBySection: {
    lectura: [
      {
        id: 'cat-t2-lectura',
        type: 'multiple_choice',
        title: 'Una trobada anguniosa — comprensió',
        instructions: 'Consulta el text del panell abans de respondre.',
        maxScore: 5,
        config: { xp: 15 },
        content: {
          questions: [
            {
              id: 'r1',
              prompt: "On havien quedat en Biel i l'Ona?",
              options: [
                "A l'andana del metro",
                'Davant la façana del cinema Cinemix, al costat de la boca del metro',
                'Dins la cafeteria de la plaça',
              ],
              correct: 'Davant la façana del cinema Cinemix, al costat de la boca del metro',
            },
            {
              id: 'r2',
              prompt: 'Per què en Biel no va poder avisar l\'Ona amb el mòbil?',
              options: [
                'Se li havia acabat la bateria',
                'No tenia el número guardat',
                'El metro es va aturar en un túnel fosc sense cobertura',
              ],
              correct: 'El metro es va aturar en un túnel fosc sense cobertura',
            },
            {
              id: 'r3',
              prompt: 'Què significa que la trobada va ser «anguniosa»?',
              options: [
                'Divertida i plena de sorpreses',
                'Incòmoda, de tensió, angoixa i preocupació',
                'Feia molt de fred al cinema',
              ],
              correct: 'Incòmoda, de tensió, angoixa i preocupació',
            },
            {
              id: 'r4',
              prompt: "Com anava vestida l'Ona?",
              options: [
                'Amb orelleres vermelles i anorac',
                'Amb barret de llana blau marí i jaqueta de cuir',
                'Amb paraigua groc i botes verdes',
              ],
              correct: 'Amb orelleres vermelles i anorac',
            },
            {
              id: 'r5',
              prompt: 'Què va trencar la tensió i els va fer riure?',
              options: [
                'Un gelat gegant de regal',
                'Els cabells esboirats d\'en Biel i la bufanda cargolada pel vent',
                'La pel·lícula es va suspendre',
              ],
              correct: 'Els cabells esboirats d\'en Biel i la bufanda cargolada pel vent',
            },
          ],
        },
      },
      {
        id: 'cat-t2-lectura-feel',
        type: 'fill_blank',
        title: 'Sentiment d\'en Biel al metro',
        maxScore: 1,
        config: { xp: 5 },
        content: {
          blanks: [
            {
              id: 'rf1',
              prompt: 'Paraula que descriu el neguit d\'en Biel al túnel (a_______)',
              answer: 'angoixa',
              accept: ['angoixa', 'neguit', 'por', 'ansietat'],
            },
          ],
        },
      },
    ],
    polisemia: [
      {
        id: 'cat-t2-pol-mc',
        type: 'multiple_choice',
        title: 'Context polisèmic',
        maxScore: 4,
        config: { xp: 12 },
        content: {
          questions: [
            {
              id: 'p1',
              prompt: '«Vaig al banc a treure diners.» «Banc» significa…',
              options: ['Seient', 'Entitat financera', 'Muntanya'],
              correct: 'Entitat financera',
            },
            {
              id: 'p2',
              prompt: '«Em sento al banc del parc.» «Banc» significa…',
              options: ['Seient', 'Entitat financera', 'Joc'],
              correct: 'Seient',
            },
            {
              id: 'p3',
              prompt: 'Una paraula polisèmica té…',
              options: ['Un sol sentit', 'Diversos sentits', 'Només antònims'],
              correct: 'Diversos sentits',
            },
            {
              id: 'p4',
              prompt: '«cap» pot significar…',
              options: ['Només part del cos', 'Només peça de roba', 'Diversos sentits segons el context'],
              correct: 'Diversos sentits segons el context',
            },
          ],
        },
      },
      {
        id: 'cat-t2-pol-match',
        type: 'matching',
        title: 'Paraula polisèmica → significat en context',
        maxScore: 3,
        config: { xp: 9 },
        content: {
          pairs: [
            { left: 'clau (eina)', right: 'Obrir una porta' },
            { left: 'clau (música)', right: 'Do major o sol menor' },
            { left: 'cua (animal)', right: 'Part posterior del cos' },
          ],
        },
      },
      {
        id: 'cat-t2-pol-fitxa',
        type: 'custom',
        title: 'Fitxa oficial: Treballem la Polisèmia',
        instructions: 'Context en frases + exercicis 1, 2 i 3 de la fitxa de classe.',
        maxScore: 28,
        config: { xp: 30, component: 'PolisemiaFitxa', hideCheck: true },
        content: { component: 'PolisemiaFitxa' },
      },
    ],
    accentuacio: [
      {
        id: 'cat-t2-acc-wordwall',
        type: 'custom',
        title: 'Wordwall: classifica agudes, planes i esdrúixoles (2 nivells)',
        instructions: 'Nivell 1 (15 paraules) i nivell 2 (21 paraules), com al Wordwall de classe.',
        maxScore: 15,
        config: { xp: 24, component: 'WordwallAccentLab', hideCheck: true },
        content: {
          component: 'WordwallAccentLab',
          levels: [1, 2],
          zones: ACCENT_WORDWALL_ZONES,
        },
      },
      {
        id: 'cat-t2-acc-gen',
        type: 'custom',
        title: 'Pràctica d\'accentuació (Enxaneta 44 — aleatori)',
        instructions: 'Escriu cada paraula amb l\'accent correcte. Fes servir el teclat d\'accents.',
        maxScore: 8,
        config: { xp: 20, component: 'AccentGenerator', hideCheck: true },
        content: { component: 'AccentGenerator' },
      },
      {
        id: 'cat-t2-acc',
        type: 'multiple_choice',
        title: 'Repàs d’accentuació',
        maxScore: 5,
        config: { xp: 15 },
        content: {
          questions: [
            { id: 'a1', prompt: '«camió»', options: ['Aguda', 'Plana', 'Esdrúixola'], correct: 'Aguda' },
            { id: 'a2', prompt: '«tàpia»', options: ['Aguda', 'Plana', 'Esdrúixola'], correct: 'Plana' },
            { id: 'a3', prompt: '«música»', options: ['Aguda', 'Plana', 'Esdrúixola'], correct: 'Esdrúixola' },
            { id: 'a4', prompt: 'Les agudes s\'accentuen quan acaben en…', options: ['Consonant sola', 'Vocal, vocal+s, -en, -in', 'Mai s\'accentuen'], correct: 'Vocal, vocal+s, -en, -in' },
            { id: 'a5', prompt: 'La vocal «a» en català porta accent…', options: ['Tancat (´)', 'Obert (`)', 'Cap'], correct: 'Obert (`)' },
          ],
        },
      },
      {
        id: 'cat-t2-fitxa-orto-fem',
        type: 'fill_blank',
        title: 'Fitxa Ortografia Catalana (Ex. 6): Escriu el femení (vigila els accents!)',
        instructions: 'Escriu el femení de cada paraula de la fitxa oficial de Moodle.',
        maxScore: 9,
        config: { xp: 18, exactAccents: true },
        content: {
          columns: 3,
          compact: true,
          hideHint: true,
          blanks: [
            { id: 'fo1', prompt: 'màgic →', answer: 'màgica', accept: ['màgica'] },
            { id: 'fo2', prompt: 'voluntari →', answer: 'voluntària', accept: ['voluntària'] },
            { id: 'fo3', prompt: 'campió →', answer: 'campiona', accept: ['campiona'] },
            { id: 'fo4', prompt: 'extraordinari →', answer: 'extraordinària', accept: ['extraordinària'] },
            { id: 'fo5', prompt: 'pagès →', answer: 'pagesa', accept: ['pagesa'] },
            { id: 'fo6', prompt: 'històric →', answer: 'històrica', accept: ['històrica'] },
            { id: 'fo7', prompt: 'germà →', answer: 'germana', accept: ['germana'] },
            { id: 'fo8', prompt: 'necessari →', answer: 'necessària', accept: ['necessària'] },
            { id: 'fo9', prompt: 'veí →', answer: 'veïna', accept: ['veïna'] },
          ],
        },
      },
      {
        id: 'cat-t2-fitxa-orto-montseny',
        type: 'fill_blank',
        title: 'Fitxa Ortografia Catalana (Ex. 8): Paraules planes del text del Montseny',
        instructions: 'Escriu només la paraula marcada amb l’accent català correcte (obert ` o tancat ´). També pots fer servir el teclat d’accents.',
        maxScore: 5,
        config: { xp: 15, exactAccents: true },
        content: {
          columns: 2,
          compact: true,
          hideHint: true,
          blanks: [
            {
              id: 'm1',
              prompt: '«un indret magic» → escriu «magic» amb accent:',
              placeholder: 'Escriu la paraula amb accent…',
              answer: 'màgic',
              accept: ['màgic', 'un indret màgic'],
            },
            {
              id: 'm2',
              prompt: '«un antic tunel de pedra» → escriu «tunel» amb accent:',
              placeholder: 'Escriu la paraula amb accent…',
              answer: 'túnel',
              accept: ['túnel', 'un antic túnel de pedra', 'un antic túnel'],
            },
            {
              id: 'm3',
              prompt: '«van trobar un fossil» → escriu «fossil» amb accent:',
              placeholder: 'Escriu la paraula amb accent…',
              answer: 'fòssil',
              accept: ['fòssil', 'van trobar un fòssil', 'un fòssil'],
            },
            {
              id: 'm4',
              prompt: '«Aquest paratge fertil…» → escriu «fertil» amb accent:',
              placeholder: 'Escriu la paraula amb accent…',
              answer: 'fèrtil',
              accept: ['fèrtil', 'aquest paratge fèrtil', 'paratge fèrtil'],
            },
            {
              id: 'm5',
              prompt: '«…i placid és un refugi ideal» → escriu «placid» amb accent:',
              placeholder: 'Escriu la paraula amb accent…',
              answer: 'plàcid',
              accept: ['plàcid', 'i plàcid és un refugi ideal', 'plàcid és un refugi ideal'],
            },
          ],
        },
      },
    ],
    diacritic_diftongs: [
      {
        id: 'cat-t2-dh-match',
        type: 'matching',
        title: 'Diftongs creixents, decreixents i hiats (Genially Tema 2)',
        instructions: 'Emparella cada grup o paraula amb la seva classificació sil·làbica.',
        maxScore: 6,
        config: { xp: 15 },
        content: {
          pairs: [
            { left: 'gua, güe, güi, guo / qua, qüe, qüi, quo (ex: qua-tre, a-igua)', right: 'Diftong creixent' },
            { left: 'ai, ei, oi, ui / au, eu, iu, ou (ex: a-ire, pei-xos, cau-re)', right: 'Diftong decreixent' },
            { left: 'ma-rí-a, pa-ís, ve-í, ra-ïm', right: 'Hiat (vocal forta + vocal feble tònica en síl·labes diferents)' },
            { left: 'te-a-tre, po-e-ta, ca-os', right: 'Hiat (dues vocals fortes a, e, o sempre se separen)' },
            { left: 'i-ogurt, hia-ena, cre-u-ar', right: 'Diftong creixent amb i/u a inici de mot o entre vocals' },
            { left: 'Vocals fortes (obertes) vs. vocals febles (tancades)', right: 'Fortes: A, E, O · Febles: I, U' },
          ],
        },
      },
      {
        id: 'cat-t2-diacritic-match',
        type: 'matching',
        title: 'Els 15 accents diacrítics del català (Genially Tema 2)',
        instructions: 'Emparella cada parella de mots amb el seu significat amb accent diacrític i sense.',
        maxScore: 8,
        config: { xp: 16 },
        content: {
          pairs: [
            { left: 'bé / be', right: 'bé = ben fet, riquesa · be = xai (animal) o nom de lletra' },
            { left: 'déu / deu', right: 'déu = divinitat · deu = número 10, font d’aigua o verb deure' },
            { left: 'és / es', right: 'és = del verb ser · es = pronom feble' },
            { left: 'mà / ma', right: 'mà = part del cos · ma = possessiu (ma mare)' },
            { left: 'més / mes', right: 'més = quantitat (suma) · mes = cadascuna de les 12 parts de l’any' },
            { left: 'món / mon', right: 'món = planeta Terra, univers · mon = possessiu (mon pare)' },
            { left: 'pèl / pel', right: 'pèl = cabell o vellositat · pel = contracció per + el' },
            { left: 'són / son', right: 'són = del verb ser (ells són) · son = ganes de dormir o possessiu' },
          ],
        },
      },
      {
        id: 'cat-t2-diacritic-mc',
        type: 'multiple_choice',
        title: 'Completa amb l’accent diacrític correcte',
        maxScore: 5,
        config: { xp: 15 },
        content: {
          questions: [
            {
              id: 'dia1',
              prompt: 'Tria la frase ben escrita segons l’accent diacrític (té / te):',
              options: [
                'La meva àvia sempre TÉ una tassa de TE verd a la taula.',
                'La meva àvia sempre TE una tassa de TÉ verd a la taula.',
                'La meva àvia sempre te una tassa de te verd a la taula.',
              ],
              correct: 'La meva àvia sempre TÉ una tassa de TE verd a la taula.',
            },
            {
              id: 'dia2',
              prompt: 'Tria la frase ben escrita (sòl / sol):',
              options: [
                'El SOL brilla al cel i escalfa el SÒL (terra) del bosc.',
                'El SÒL brilla al cel i escalfa el SOL del bosc.',
                'Tots dos s’escriuen sempre amb accent obert.',
              ],
              correct: 'El SOL brilla al cel i escalfa el SÒL (terra) del bosc.',
            },
            {
              id: 'dia3',
              prompt: 'Tria la frase ben escrita (sé / se, sí / si):',
              options: [
                'No SÉ SI vindrà, però ell m’ha dit que SÍ.',
                'No SE SÍ vindrà, però ell m’ha dit que SI.',
                'Cap de les paraules porta accent.',
              ],
              correct: 'No SÉ SI vindrà, però ell m’ha dit que SÍ.',
            },
            {
              id: 'dia4',
              prompt: 'Quina diferència hi ha entre «ús» (amb accent) i «us» (sense accent)?',
              options: [
                '«ús» és el nom (l’acció d’usar) i «us» és el pronom feble (us convido)',
                '«ús» és un pronom i «us» és un verb',
                'Signifiquen exactament el mateix',
              ],
              correct: '«ús» és el nom (l’acció d’usar) i «us» és el pronom feble (us convido)',
            },
            {
              id: 'dia5',
              prompt: 'Quan porta accent diacrític la paraula «què»?',
              options: [
                'Quan és pronom interrogatiu/exclamatiu («Què vols?») o va darrere de preposició («De què parles?»)',
                'Sempre que va al principi de qualsevol frase',
                'Mai no porta accent en català',
              ],
              correct: 'Quan és pronom interrogatiu/exclamatiu («Què vols?») o va darrere de preposició («De què parles?»)',
            },
          ],
        },
      },
    ],
    determinants_pronoms: [
      {
        id: 'cat-t2-det-match',
        type: 'matching',
        title: 'Els determinants i els pronoms personals forts (Genially Tema 2)',
        instructions: 'Emparella cada grup amb la seva categoria gramatical.',
        maxScore: 7,
        config: { xp: 16 },
        content: {
          pairs: [
            { left: 'el, la, l’, els, les (definits) / un, una, uns, unes (indefinits) / en, na, n’ (personals)', right: 'Articles' },
            { left: 'aquest, aquesta, aquests, aquestes (prop) / aquell, aquella, aquells, aquelles (lluny)', right: 'Determinants demostratius' },
            { left: 'el meu, la meva, el teu, el nostre (tònics) / mon, ma, ton, ta (àtons)', right: 'Determinants possessius' },
            { left: 'un, dos, tres (cardinals) / primer, segon (ordinals) / mig, terç (partitius) / doble, triple (multiplicatius)', right: 'Determinants numerals' },
            { left: 'molt, poc, bastant, força, massa, gens, tant', right: 'Determinants quantitatius' },
            { left: 'algun, cap, cada, qualsevol, tot, mateix, altre, cert', right: 'Determinants indefinits' },
            { left: 'jo, tu, vostè, ell, ella, nosaltres, vosaltres, vostès, ells, elles', right: 'Pronoms personals forts (substitueixen el nom)' },
          ],
        },
      },
      {
        id: 'cat-t2-det-mc',
        type: 'multiple_choice',
        title: 'Classifica els determinants i pronoms en context',
        maxScore: 5,
        config: { xp: 15 },
        content: {
          questions: [
            {
              id: 'dp1',
              prompt: 'A l’oració «En Joan i na Maria viuen a Mallorca», què són «En» i «na»?',
              options: ['Articles personals', 'Pronoms personals forts', 'Determinants numerals'],
              correct: 'Articles personals',
            },
            {
              id: 'dp2',
              prompt: 'Quants graus de distància tenen els demostratius en català actual («aquest» i «aquell»)?',
              options: [
                'Dos: prop (aquest, aquesta…) i lluny (aquell, aquella…)',
                ' Cinc graus diferents',
                'Cap, són invariables',
              ],
              correct: 'Dos: prop (aquest, aquesta…) i lluny (aquell, aquella…)',
            },
            {
              id: 'dp3',
              prompt: 'A «Tinc força gana i massa son», quina mena de determinants són «força» i «massa»?',
              options: ['Determinants quantitatius', 'Determinants numerals ordinals', 'Articles definits'],
              correct: 'Determinants quantitatius',
            },
            {
              id: 'dp4',
              prompt: 'A «Qualsevol alumne pot llegir algun llibre», «Qualsevol» i «algun» són determinants…',
              options: ['Indefinits', 'Possessius àtons', 'Demostratius'],
              correct: 'Indefinits',
            },
            {
              id: 'dp5',
              prompt: 'A «Nosaltres anirem al cinema amb elles», quina classe de paraules són «Nosaltres» i «elles»?',
              options: [
                'Pronoms personals forts (o tònics)',
                'Determinants articles',
                'Adjectius de dues terminacions',
              ],
              correct: 'Pronoms personals forts (o tònics)',
            },
          ],
        },
      },
    ],
    adjectiu: [
      {
        id: 'cat-t2-adj-fem-gen',
        type: 'custom',
        title: 'Femení de l\'adjectiu (Enxaneta 17 — aleatori)',
        instructions: 'Escriu la forma femenina segons el model.',
        maxScore: 6,
        config: { xp: 18, component: 'AdjGenerator', hideCheck: true },
        content: { component: 'AdjGenerator', mode: 'fem' },
      },
      {
        id: 'cat-t2-adj-pl-gen',
        type: 'custom',
        title: 'Plural complet (Enxaneta 99 — aleatori)',
        instructions: 'Escriu el sintagma en plural amb concordança correcta.',
        maxScore: 5,
        config: { xp: 20, component: 'AdjGenerator', hideCheck: true },
        content: { component: 'AdjGenerator', mode: 'plural' },
      },
      {
        id: 'cat-t2-adj-fill',
        type: 'fill_blank',
        title: 'Concordança de l\'adjectiu',
        maxScore: 4,
        config: { xp: 12 },
        content: {
          blanks: [
            { id: 'j1', prompt: 'Femení de «blanc»', answer: 'blanca' },
            { id: 'j2', prompt: 'Plural de «gran»', answer: 'grans' },
            { id: 'j3', prompt: 'Femení plural de «bonic»', answer: 'boniques' },
            { id: 'j4', prompt: 'Femení de «tranquil» (amb ela geminada)', answer: 'tranquil·la', accept: ['tranquil·la', 'tranquilla'] },
          ],
        },
      },
      {
        id: 'cat-t2-adj-mc',
        type: 'multiple_choice',
        title: 'Adjectius invariables i concordança',
        maxScore: 2,
        config: { xp: 6 },
        content: {
          questions: [
            {
              id: 'adj1',
              prompt: 'Forma correcta:',
              options: ['una noia obedienta', 'una noia obedient', 'una noia obedients'],
              correct: 'una noia obedient',
            },
            {
              id: 'adj2',
              prompt: 'Plural correcte de «el meu amic anglès»:',
              options: ['Els meus amics anglesos', 'Els meus amics angles', 'Els amics anglès'],
              correct: 'Els meus amics anglesos',
            },
          ],
        },
      },
    ],
    mail: [
      {
        id: 'cat-t2-mail-lab',
        type: 'custom',
        title: 'Simulador de correu electrònic',
        instructions: 'Completa destinatari, assumpte i cos. Usa salutació, comiat i signatura. Després envia.',
        maxScore: 25,
        config: { xp: 25, component: 'EmailComposer', hideCheck: true },
        content: { component: 'EmailComposer' },
      },
      {
        id: 'cat-t2-mail-mc',
        type: 'multiple_choice',
        title: 'Protocol del correu electrònic',
        maxScore: 3,
        config: { xp: 9 },
        content: {
          questions: [
            {
              id: 'm1',
              prompt: 'El camp «Assumpte» serveix per…',
              options: ['Escriure el cos sencer', 'Resumir el tema en poques paraules', 'Posar la signatura'],
              correct: 'Resumir el tema en poques paraules',
            },
            {
              id: 'm2',
              prompt: 'Per què no convé escriure tot el mail en MAJÚSCULES?',
              options: [
                'Gasta més bateria',
                'A Internet equival a cridar',
                'El correu no arriba',
              ],
              correct: 'A Internet equival a cridar',
            },
            {
              id: 'm3',
              prompt: 'Abans d\'enviar un mail cal…',
              options: ['Tornar-lo a llegir', 'Esborrar el destinatari', 'Posar-ho tot en majúscules'],
              correct: 'Tornar-lo a llegir',
            },
          ],
        },
      },
    ],
    quiz: [
      {
        id: 'cat-t2-quiz-master',
        type: 'custom',
        title: 'Autoavaluació master (10 preguntes, barrejades)',
        instructions: 'Respon les 10 preguntes. Les opcions es barregen a cada intent.',
        maxScore: 10,
        config: { xp: 20, component: 'MasterQuiz', hideCheck: true },
        content: { component: 'MasterQuiz', questions: TEMA2_MASTER_QUIZ },
      },
    ],
  },
})
