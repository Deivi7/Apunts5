// Dades i exercicis del tema: Una mica més d'història — L'Edat Antiga (projecte/edat_antiga)
// Cap pista ni sub-enunciat no revela mai la resposta ni passos resolts.

// ============================================================================
// PESTANYA 2: CIVILITZACIONS FLUVIALS (fluvials)
// ============================================================================
export const FLUVIALS_PAIRS = [
  { left: 'Egipte (piràmides i faraons)', right: 'Riu Nil' },
  { left: 'Mesopotàmia (primera escriptura)', right: 'Rius Tigris i Eufrates' },
  { left: 'Civilització Índia (ciutats de rajola i clavegueram)', right: 'Riu Indus' },
  { left: 'Civilització Xina (arròs, seda i tinta)', right: 'Riu Groc' },
]

export const FLUVIALS_BLANKS = [
  {
    id: 'fl-b-1',
    badge: 'Egipte',
    sub: 'Escriu el nom del gran riu africà al voltant del qual va néixer Egipte',
    before: 'La civilització d\'Egipte es va desenvolupar al voltant del riu',
    after: '.',
    answers: ['Nil', 'nil'],
    placeholder: 'Nom del riu',
  },
  {
    id: 'fl-b-2',
    badge: 'Mesopotàmia',
    sub: 'Completa amb el segon riu que banya Mesopotàmia juntament amb el Tigris',
    before: 'Mesopotàmia es va desenvolupar entre els rius Tigris i',
    after: '.',
    answers: ['Eufrates', 'Èufrates', 'eufrates', 'èufrates'],
    placeholder: 'Nom del riu',
  },
  {
    id: 'fl-b-3',
    badge: 'Índia',
    sub: 'Escriu el nom del riu que dóna nom a la civilització Índia',
    before: 'La civilització Índia es va desenvolupar al voltant del riu',
    after: '.',
    answers: ['Indus', 'indus'],
    placeholder: 'Nom del riu',
  },
  {
    id: 'fl-b-4',
    badge: 'Xina',
    sub: 'Escriu el color que dóna nom al gran riu de la civilització Xina',
    before: 'La civilització Xina es va desenvolupar al voltant del riu',
    after: '.',
    answers: ['Groc', 'groc'],
    placeholder: 'Color del riu',
  },
]

export const FLUVIALS_TF = [
  {
    id: 'fl-tf-1',
    statement: 'S\'anomenen civilitzacions fluvials perquè es van desenvolupar a les valls dels grans rius d\'aigua dolça.',
    answer: true,
    explanation: 'Correcte! L\'aigua dolça garantia beguda, terres fèrtils, canals de reg i transport amb barques.',
  },
  {
    id: 'fl-tf-2',
    statement: 'L\'Edat Antiga comença amb el descobriment d\'Amèrica l\'any 1492.',
    answer: false,
    explanation: 'Fals! L\'Edat Antiga comença cap al 3.000 / 3.500 aC amb la invenció de l\'escriptura i acaba el 476 dC amb la caiguda de l\'Imperi Romà.',
  },
  {
    id: 'fl-tf-3',
    statement: 'A Mesopotàmia es va inventar la primera escriptura de la història humana.',
    answer: true,
    explanation: 'Cert! A Mesopotàmia (entre el Tigris i l\'Eufrates) va néixer la primera escriptura.',
  },
  {
    id: 'fl-tf-4',
    statement: 'Quan els grans rius creixien, deixaven un fang ric que feia molt fèrtils les terres de cultiu.',
    answer: true,
    explanation: 'Cert! Aquest fang o llim feia créixer el blat i els cereals amb molta força.',
  },
]

// ============================================================================
// PESTANYA 3: IBERS, CELTES I POBLES COLONITZADORS (pobles)
// ============================================================================
export const POBLES_SEQUENCE = [
  '1r: Els Fenicis arriben des del Pròxim Orient (Líban) i funden Gades (Cadis) al segle IX-VIII aC.',
  '2n: Els Grecs arriben des de Massàlia i funden Empòrion (Empúries) i Rhode (Roses) al segle VI aC.',
  '3r: Els Cartaginesos arriben des del nord d\'Àfrica i funden Qart Hadasht (Cartagena) i Eivissa.',
  '4t: Els Romans desembarquen a Empúries l\'any 218 aC durant les Guerres Púniques.',
]

export const POBLES_MC = [
  {
    id: 'pb-mc-1',
    question: 'Quina diferència hi havia entre les cases dels poblats ibers i les dels castres celtes?',
    options: [
      'Els ibers feien cases de planta rectangular i els celtes feien cases de planta circular.',
      'Els ibers vivien en coves subterrànies i els celtes en gratacels de pisos.',
      'Tots dos feien palaus de marbre sense muralles.',
      'Els celtes vivien en vaixells i els ibers en tendes de pell.',
    ],
    answer: 'Els ibers feien cases de planta rectangular i els celtes feien cases de planta circular.',
    explanation: 'Els poblats ibers tenien carrers i cases rectangulars, mentre que els castres celtes tenien cases circulars amb sostre de palla.',
  },
  {
    id: 'pb-mc-2',
    question: 'Quin era l\'objectiu principal pel qual fenicis, grecs i cartaginesos van navegar fins a la Península Ibèrica?',
    options: [
      'Buscaven metalls (coure, plata, estany, or) i nous mercats per comerciar.',
      'Fugien del fred glacial del pol nord.',
      'Venien a construir piràmides al desert.',
      'Volien aprendre a caçar mamuts.',
    ],
    answer: 'Buscaven metalls (coure, plata, estany, or) i nous mercats per comerciar.',
    explanation: 'La Península Ibèrica era molt rica en metalls com plata, coure, estany i or.',
  },
  {
    id: 'pb-mc-3',
    question: 'Quines dues colònies molt importants van fundar els grecs a la costa de Catalunya?',
    options: [
      'Gades (Cadis) i Malaca (Màlaga)',
      'Empòrion (Empúries) i Rhode (Roses)',
      'Cartago Nova (Cartagena) i Ebusus (Eivissa)',
      'Tàrraco (Tarragona) i Ilerda (Lleida)',
    ],
    answer: 'Empòrion (Empúries) i Rhode (Roses)',
    explanation: 'Els grecs van fundar Empòrion (Empúries) i Rhode (Roses) al litoral gironí.',
  },
  {
    id: 'pb-mc-4',
    question: 'Quin poble preromà vivia al centre, nord i oest de la Península, destacava en la ramaderia i els metalls, però NO tenia escriptura ni moneda?',
    options: ['Els Ibers', 'Els Celtes', 'Els Fenicis', 'Els Grecs'],
    answer: 'Els Celtes',
    explanation: 'Els celtes eren una societat rural i guerrera que no va desenvolupar l\'escriptura ni l\'ús de la moneda.',
  },
]

export const POBLES_PAIRS = [
  { left: 'Ibers', right: 'Costa mediterrània, cases rectangulars, escriptura ibèrica i moneda' },
  { left: 'Celtes', right: 'Nord, oest i Messeta, castres amb cases circulars i orfebreria' },
  { left: 'Fenicis', right: 'Procedents del Líban; funden Gades (Cadis) i aporten l\'alfabet fenici' },
  { left: 'Grecs', right: 'Funden Empòrion (Empúries) i Rhode (Roses); aporten la moneda' },
  { left: 'Cartaginesos', right: 'Procedents del nord d\'Àfrica; funden Cartago Nova i Eivissa' },
]

// ============================================================================
// PESTANYA NOVA: POBLES COLONITZADORS — ESPECIAL EXAMEN (colonitzadors)
// ============================================================================
export const COLONITZADORS_SEQUENCE = [
  '1r: Segle IX aC (800–750 aC) — Els Fenicis arriben des de Fenícia (actual Líban) i funden Gades (Cadis) al sud peninsular.',
  '2n: Segle VI aC (~600 aC) — Els Grecs arriben des de la seva colònia de Massàlia (Marsella) i funden Empòrion (Empúries) i Rhode (Roses).',
  '3r: Segles V–III aC — Els Cartaginesos arriben des de Cartago (actual Tunísia) i funden Qart Hadasht (Cartagena) i Eivissa.',
  '4t: Segle V aC — Gràcies al contacte amb fenicis i grecs, els Ibers introdueixen l\'escriptura ibèrica i l\'ús de la moneda.',
  '5è: Any 218 aC — Els Romans desembarquen a Empúries per enfrontar-se als cartaginesos a les Guerres Púniques.',
]

export const COLONITZADORS_COLONIES_PAIRS = [
  { left: 'Fenicis (Origen i època)', right: 'Fenícia (actual Líban, Pròxim Orient) al segle IX aC (800–750 aC)' },
  { left: 'Grecs (Origen i època)', right: 'Procedents de la colònia de Massàlia (Marsella) a partir del segle VI aC' },
  { left: 'Cartaginesos (Origen i època)', right: 'Cartago (nord d\'Àfrica, actual Tunísia i antiga colònia fenícia)' },
  { left: 'Colònia fenícia al sud peninsular', right: 'Gades (actual Cadis)' },
  { left: 'Colònies gregues al litoral català', right: 'Empòrion (Empúries) i Rhode (Roses)' },
  { left: 'Ciutats fundades pels cartaginesos', right: 'Qart Hadasht o Cartago Nova (actual Cartagena) i Eivissa' },
  { left: 'Aportacions en agricultura i artesania', right: 'Cultiu de l\'olivera i l\'espart, i introducció del torn terrissaire' },
  { left: 'Patrimoni artístic dels colonitzadors', right: 'Sarcòfags antropoides de Cadis, tresor d\'Aliseda i ciutat grega d\'Empúries' },
]

export const COLONITZADORS_BLANKS = [
  {
    id: 'col-b-1',
    badge: 'Fenicis · Origen',
    sub: 'Escriu el nom del país actual del Pròxim Orient d\'on provenien els fenicis',
    before: 'Els fenicis provenien de Fenícia, que correspon a l\'actual país del',
    after: ', al Pròxim Orient.',
    answers: ['Líban', 'Liban', 'líban', 'liban'],
    placeholder: 'País actual',
  },
  {
    id: 'col-b-2',
    badge: 'Fenicis · Colònia',
    sub: 'Escriu el nom antic (o actual) de la famosa colònia que els fenicis van fundar al sud entre el 800 i el 750 aC',
    before: 'Al sud peninsular, entre els anys 800 i 750 aC, els fenicis van fundar la colònia de',
    after: '.',
    answers: ['Gades', 'Cadis', 'gades', 'cadis', 'Gadir', 'gadir'],
    placeholder: 'Colònia del sud',
  },
  {
    id: 'col-b-3',
    badge: 'Grecs · Procedència',
    sub: 'Escriu el nom antic (o actual) de la colònia del sud de França des d\'on van venir els grecs',
    before: 'Els grecs que van arribar al litoral mediterrani al segle VI aC procedien de la seva colònia de',
    after: '.',
    answers: ['Massàlia', 'Massalia', 'Marsella', 'massàlia', 'massalia', 'marsella'],
    placeholder: 'Colònia d\'origen',
  },
  {
    id: 'col-b-4',
    badge: 'Grecs · Catalunya',
    sub: 'Completa amb la segona colònia grega de l\'Empordà juntament amb Rhode (Roses)',
    before: 'Al litoral mediterrani català, els grecs van fundar Rhode (Roses) i la ciutat d\'',
    after: '.',
    answers: ['Empòrion', 'Emporion', 'Empúries', 'Empuries', 'empòrion', 'emporion', 'empúries', 'empuries'],
    placeholder: 'Colònia grega',
  },
  {
    id: 'col-b-5',
    badge: 'Cartaginesos · Origen',
    sub: 'Escriu el nom del país actual del nord d\'Àfrica on es trobava la ciutat de Cartago',
    before: 'Els cartaginesos provenien de Cartago, al nord d\'Àfrica, a l\'actual país de',
    after: '.',
    answers: ['Tunísia', 'Tunisia', 'tunísia', 'tunisia'],
    placeholder: 'País nord-africà',
  },
  {
    id: 'col-b-6',
    badge: 'Cartaginesos · Ciutat',
    sub: 'Escriu el nom actual de la ciutat que els cartaginesos van fundar amb el nom de Qart Hadasht (Cartago Nova)',
    before: 'Els cartaginesos es van expandir pel sud i l\'est fundant Qart Hadasht o Cartago Nova, que és l\'actual ciutat de',
    after: '.',
    answers: ['Cartagena', 'cartagena'],
    placeholder: 'Ciutat actual',
  },
  {
    id: 'col-b-7',
    badge: 'Economia',
    sub: 'Escriu l\'element econòmic clau que van aportar els colonitzadors per millorar el comerç',
    before: 'En l\'àmbit de l\'economia, els pobles colonitzadors van aportar l\'ús de la',
    after: ', clau per a l\'evolució del comerç.',
    answers: ['moneda', 'Moneda'],
    placeholder: 'Element comercial',
  },
  {
    id: 'col-b-8',
    badge: 'Artesania',
    sub: 'Escriu el nom de l\'eina giratòria introduïda pels colonitzadors per fabricar ceràmica',
    before: 'Per al desenvolupament de la ceràmica, els colonitzadors van introduir el',
    after: 'terrissaire.',
    answers: ['torn', 'Torn'],
    placeholder: 'Eina de ceràmica',
  },
]

export const COLONITZADORS_TF = [
  {
    id: 'col-tf-1',
    statement: 'Fenicis, grecs i cartaginesos van arribar a les costes mediterrànies exactament per aquest ordre.',
    answer: true,
    explanation: 'Cert! Primer van arribar els fenicis (s. IX aC), després els grecs (s. VI aC) i finalment els cartaginesos.',
  },
  {
    id: 'col-tf-2',
    statement: 'L\'objectiu principal dels pobles colonitzadors era econòmic i comercial: buscaven metalls (coure, plata, estany i or) i nous mercats.',
    answer: true,
    explanation: 'Cert! Venien atrets per la riquesa minera de la Península (coure, plata, estany i or) i per obrir nous mercats comercials.',
  },
  {
    id: 'col-tf-3',
    statement: 'Els fenicis procedien de Marsella i van fundar Empúries i Roses al segle VI aC.',
    answer: false,
    explanation: 'Fals! Aquests van ser els grecs (procedents de Massàlia/Marsella). Els fenicis venien de Fenícia (actual Líban) i van fundar Gades (Cadis) al segle IX aC.',
  },
  {
    id: 'col-tf-4',
    statement: 'Els canvis i aportacions dels pobles colonitzadors es van produir principalment a la franja mediterrània i a la vall del Guadalquivir.',
    answer: true,
    explanation: 'Cert! Tal com indica la pàgina 7 del Dossier, la franja mediterrània i la vall del Guadalquivir van ser les zones més transformades.',
  },
  {
    id: 'col-tf-5',
    statement: 'Els pobles colonitzadors van difondre nous cultius i plantes com l\'olivera i l\'espart, i van introduir el torn terrissaire per a la ceràmica.',
    answer: true,
    explanation: 'Cert! Són les grans aportacions en agricultura i artesania recollides a la pàgina 7 del Dossier.',
  },
  {
    id: 'col-tf-6',
    statement: 'Els celtes del nord i de l\'interior van ser el poble que més va comerciar amb els fenicis i grecs, adoptant la moneda i l\'escriptura.',
    answer: false,
    explanation: 'Fals! Van ser els ibers (a la costa mediterrània) qui van comerciar amb fenicis i grecs i van adoptar la moneda i l\'escriptura; els celtes gairebé no comerciaven ni tenien moneda ni escriptura.',
  },
  {
    id: 'col-tf-7',
    statement: 'Els sarcòfags fenicis antropoides de Cadis, el tresor d\'Aliseda i la ciutat grega d\'Empúries són tres grans exemples del patrimoni artístic dels colonitzadors.',
    answer: true,
    explanation: 'Cert! Són exactament les tres grans troballes i jaciments que destaca el Dossier a l\'apartat de Patrimoni artístic.',
  },
  {
    id: 'col-tf-8',
    statement: 'Els cartaginesos provenien de Cartago (actual Tunísia, al nord d\'Àfrica) i van fundar Qart Hadasht o Cartago Nova (actual Cartagena).',
    answer: true,
    explanation: 'Cert! I també van fundar Eivissa i van destacar com a força naval, comercial i militar.',
  },
]

export const COLONITZADORS_EXAM_MC = [
  {
    id: 'col-mc-1',
    question: 'Segons l\'esquema de la pàgina 1 del Dossier, quins dos grans grups formen els Poblats Pre-romans?',
    options: [
      'Els poblats de la Península Ibèrica (Ibers i Celtes) i els pobles colonitzadors (Grecs, Fenicis i Cartaginesos).',
      'Els Egipte i Mesopotàmia d\'una banda, i Índia i Xina de l\'altra.',
      'Els romans patricis i els romans plebeus.',
      'Els visigots i els musulmans d\'Al-Àndalus.',
    ],
    answer: 'Els poblats de la Península Ibèrica (Ibers i Celtes) i els pobles colonitzadors (Grecs, Fenicis i Cartaginesos).',
    explanation: 'A la portada del Dossier, els Poblats Pre-romans agrupen els poblats de la Península Ibèrica (Ibers i Celtes) i els Pobles Colonitzadors (Fenicis, Grecs i Cartaginesos).',
  },
  {
    id: 'col-mc-2',
    question: 'En quin ordre cronològic van arribar els tres pobles colonitzadors a les costes mediterrànies?',
    options: [
      '1r Fenicis (segle IX aC), 2n Grecs (segle VI aC) i 3r Cartaginesos.',
      '1r Grecs, 2n Romans i 3r Fenicis.',
      '1r Cartaginesos, 2n Fenicis i 3r Grecs.',
      '1r Celtes, 2n Romans i 3r Cartaginesos.',
    ],
    answer: '1r Fenicis (segle IX aC), 2n Grecs (segle VI aC) i 3r Cartaginesos.',
    explanation: 'Fenicis, grecs i cartaginesos van arribar exactament per aquest ordre (recorda el truc alfabètic F - G - C).',
  },
  {
    id: 'col-mc-3',
    question: 'Quin era el propòsit principal dels pobles colonitzadors i quins quatre metalls buscaven a la Península Ibèrica?',
    options: [
      'Era un propòsit econòmic i comercial: buscaven nous mercats i metalls com coure, plata, estany i or.',
      'Buscaven únicament fusta dels boscos del nord per fer cabanes circulars.',
      'Venien només a fer turisme a les muntanyes dels Pirineus.',
      'Buscaven carbó i petroli per a les fàbriques.',
    ],
    answer: 'Era un propòsit econòmic i comercial: buscaven nous mercats i metalls com coure, plata, estany i or.',
    explanation: 'El Dossier destaca que el seu propòsit era econòmic i comercial: buscaven metalls (coure, plata, estany i or) i altres productes.',
  },
  {
    id: 'col-mc-4',
    question: 'D\'on provenien els fenicis i quina important colònia van fundar al sud peninsular entre els anys 800 i 750 aC?',
    options: [
      'Provenien de Fenícia (l\'actual Líban, al Pròxim Orient) i van fundar Gades (Cadis).',
      'Provenien de Massàlia (Marsella) i van fundar Empòrion (Empúries).',
      'Provenien de Cartago (Tunísia) i van fundar Cartago Nova (Cartagena).',
      'Provenien de Roma i van fundar Tàrraco (Tarragona).',
    ],
    answer: 'Provenien de Fenícia (l\'actual Líban, al Pròxim Orient) i van fundar Gades (Cadis).',
    explanation: 'Els fenicis venien de Fenícia (actual Líban), van arribar al segle IX aC i van fundar Gades (Cadis) entre el 800 i el 750 aC.',
  },
  {
    id: 'col-mc-5',
    question: 'D\'on procedien els grecs que van arribar al litoral mediterrani a partir del segle VI aC i quines colònies van fundar?',
    options: [
      'Procedien de la seva colònia de Massàlia (Marsella) i van fundar Empòrion (Empúries) i Rhode (Roses).',
      'Procedien d\'Egipte pel riu Nil i van fundar Gades (Cadis).',
      'Procedien del centre d\'Europa i van fundar castres circulars a Galícia.',
      'Procedien de Cartago i van fundar Eivissa.',
    ],
    answer: 'Procedien de la seva colònia de Massàlia (Marsella) i van fundar Empòrion (Empúries) i Rhode (Roses).',
    explanation: 'Els grecs van venir des de Massàlia (Marsella) al segle VI aC i van fundar Empòrion (Empúries) i Rhode (Roses).',
  },
  {
    id: 'col-mc-6',
    question: 'D\'on provenien els cartaginesos i quina ciutat van fundar al sud-est peninsular?',
    options: [
      'Provenien de Cartago (al nord d\'Àfrica, actual Tunísia i colònia fenícia) i van fundar Qart Hadasht o Cartago Nova (actual Cartagena).',
      'Provenien de Grècia i van fundar Rhode (Roses).',
      'Provenien del Líban i van fundar Barcino (Barcelona).',
      'Provenien de la Xina i van fundar Ilerda (Lleida).',
    ],
    answer: 'Provenien de Cartago (al nord d\'Àfrica, actual Tunísia i colònia fenícia) i van fundar Qart Hadasht o Cartago Nova (actual Cartagena).',
    explanation: 'Els cartaginesos venien de Cartago (actual Tunísia) i van fundar Qart Hadasht / Cartago Nova (Cartagena) i Eivissa.',
  },
  {
    id: 'col-mc-7',
    question: 'En quines dues zones de la Península es van produir principalment els canvis aportats pels pobles colonitzadors?',
    options: [
      'A la franja mediterrània i a la vall del Guadalquivir.',
      'A la costa cantàbrica i als cims dels Pirineus.',
      'A Galícia i a les muntanyes d\'Astúries.',
      'Exclusivament al centre de la Messeta.',
    ],
    answer: 'A la franja mediterrània i a la vall del Guadalquivir.',
    explanation: 'Segons la pàgina 7 del Dossier, els canvis es van produir principalment a la franja mediterrània i a la vall del Guadalquivir.',
  },
  {
    id: 'col-mc-8',
    question: 'Quines van ser les aportacions dels pobles colonitzadors en l\'àmbit de l\'Agricultura i l\'artesania?',
    options: [
      'La difusió de nous cultius i plantes com l\'olivera i l\'espart (i la vinya), i la introducció del torn terrissaire per a la ceràmica.',
      'La invenció de la pólvora, la brúixola i la impremta.',
      'La construcció d\'aqüeductes de formigó i amfiteatres per a gladiadors.',
      'L\'ús exclusiu de la pedra tallada com al Paleolític.',
    ],
    answer: 'La difusió de nous cultius i plantes com l\'olivera i l\'espart (i la vinya), i la introducció del torn terrissaire per a la ceràmica.',
    explanation: 'L\'olivera, l\'espart (més la vinya i l\'arada) i el torn terrissaire van revolucionar l\'agricultura i l\'artesania.',
  },
  {
    id: 'col-mc-9',
    question: 'Què van aportar els pobles colonitzadors en els àmbits de l\'Economia i de la Cultura i llengua?',
    options: [
      'En economia van aportar la moneda (clau pel comerç), i en cultura i llengua l\'alfabet fenici i més tard el grec (fonamentals per a l\'aparició de l\'escriptura).',
      'En economia van prohibir els mercats i en llengua van imposar l\'anglès.',
      'En economia van eliminar els metalls i en llengua van inventar els jeroglífics egipcis.',
      'No van fer cap aportació ni a l\'economia ni a l\'escriptura.',
    ],
    answer: 'En economia van aportar la moneda (clau pel comerç), i en cultura i llengua l\'alfabet fenici i més tard el grec (fonamentals per a l\'aparició de l\'escriptura).',
    explanation: 'La moneda i els alfabets fenici i grec van transformar el comerç i van fer néixer l\'escriptura a la Península.',
  },
  {
    id: 'col-mc-10',
    question: 'Quines tres grans troballes i jaciments destaca el Dossier dins del Patrimoni artístic dels pobles colonitzadors?',
    options: [
      'Els sarcòfags fenicis antropoides de Cadis, el tresor d\'Aliseda i la ciutat grega d\'Empúries.',
      'Les piràmides de Kheops, la Gran Muralla Xina i el Colosseu de Roma.',
      'L\'aqüeducte de Segòvia, l\'arc de Berà i el teatre de Mèrida.',
      'Les coves d\'Altamira, els dòlmens megalítics i els castres celtes.',
    ],
    answer: 'Els sarcòfags fenicis antropoides de Cadis, el tresor d\'Aliseda i la ciutat grega d\'Empúries.',
    explanation: 'A la pàgina 7 del Dossier es destaquen exactament els sarcòfags fenicis antropoides de Cadis, el tresor d\'Aliseda i la ciutat grega d\'Empúries.',
  },
]

// ============================================================================
// PESTANYA 4: ROMANITZACIÓ I HISPÀNIA (romanitzacio)
// ============================================================================
export const ROMA_CITIES_BLANKS = [
  {
    id: 'rc-1',
    badge: 'Tarragona',
    sub: 'Escriu el nom romà de la ciutat de Tarragona',
    before: 'A l\'època romana, la ciutat de Tarragona s\'anomenava',
    after: '.',
    answers: ['Tàrraco', 'Tarraco', 'tàrraco', 'tarraco'],
    placeholder: 'Nom romà',
  },
  {
    id: 'rc-2',
    badge: 'Barcelona',
    sub: 'Escriu el nom romà de la ciutat de Barcelona',
    before: 'A l\'època romana, la ciutat de Barcelona s\'anomenava',
    after: '.',
    answers: ['Barcino', 'barcino'],
    placeholder: 'Nom romà',
  },
  {
    id: 'rc-3',
    badge: 'Girona',
    sub: 'Escriu el nom romà de la ciutat de Girona',
    before: 'A l\'època romana, la ciutat de Girona s\'anomenava',
    after: '.',
    answers: ['Gerunda', 'gerunda'],
    placeholder: 'Nom romà',
  },
  {
    id: 'rc-4',
    badge: 'Lleida',
    sub: 'Escriu el nom romà de la ciutat de Lleida',
    before: 'A l\'època romana, la ciutat de Lleida s\'anomenava',
    after: '.',
    answers: ['Ilerda', 'ilerda'],
    placeholder: 'Nom romà',
  },
  {
    id: 'rc-5',
    badge: 'Inici Conquesta',
    sub: 'Escriu l\'any (aC) en què els romans van desembarcar a Empúries',
    before: 'Els romans van desembarcar a Empúries l\'any',
    after: 'aC.',
    answers: ['218'],
    placeholder: 'Any',
  },
  {
    id: 'rc-6',
    badge: 'Final Conquesta',
    sub: 'Escriu l\'any (aC) en què l\'emperador August va acabar la conquesta',
    before: 'L\'emperador August va acabar la conquesta d\'Hispània l\'any',
    after: 'aC.',
    answers: ['19'],
    placeholder: 'Any',
  },
]

export const ROMANITZACIO_MC = [
  {
    id: 'rom-mc-1',
    question: 'Què és exactament la Romanització?',
    options: [
      'El procés pel qual els pobles conquerits van adoptar la llengua (el llatí), les lleis, la religió i els costums dels romans.',
      'El viatge que feien els emperadors de Roma cap a Egipte.',
      'La construcció de castells medievals durant el feudalisme.',
      'El comerç d\'espècies amb l\'Índia i la Xina.',
    ],
    answer: 'El procés pel qual els pobles conquerits van adoptar la llengua (el llatí), les lleis, la religió i els costums dels romans.',
    explanation: 'La romanització és l\'adaptació dels pobles ibers i celtes a la forma de vida, llengua i lleis romanes.',
  },
  {
    id: 'rom-mc-2',
    question: 'Com es dividia la societat a l\'Imperi Romà?',
    options: [
      'En persones lliures (rics i humils) i esclaus (que no tenien llibertat ni drets i eren propietat d\'una altra persona).',
      'En senyors feudals, cavallers i serfs de la gleva.',
      'En faraons, escribes i sacerdots.',
      'Tots els habitants tenien exactament els mateixos drets i riqueses.',
    ],
    answer: 'En persones lliures (rics i humils) i esclaus (que no tenien llibertat ni drets i eren propietat d\'una altra persona).',
    explanation: 'A Roma hi havia persones lliures (rics i humils) i esclaus (que treballaven al camp, a les mines, a les cases o com a gladiadors).',
  },
  {
    id: 'rom-mc-3',
    question: 'Quins eren els tres conreus més importants de l\'agricultura romana a Hispània i quina famosa salsa de peix s\'exportava?',
    options: [
      'Blat, vinya i olivera (i exportaven garum, salsa de peix).',
      'Patata, tomàquet i blat de moro.',
      'Arròs, canya de sucre i cacau.',
      'Cotó, cafè i te.',
    ],
    answer: 'Blat, vinya i olivera (i exportaven garum, salsa de peix).',
    explanation: 'La trilogia mediterrània (blat, vinya i olivera) i el garum (salsa de peix) eren productes estrella d\'Hispània.',
  },
  {
    id: 'rom-mc-4',
    question: 'Com va evolucionar la religió a l\'Imperi Romà?',
    options: [
      'Inicialment eren politeistes (adoraven Júpiter, Juno i Minerva), però l\'any 380 dC el cristianisme es va convertir en la religió oficial.',
      'Sempre van adorar un sol déu des de la fundació de Roma.',
      'Adoraven únicament els rius i les muntanyes sense construir cap temple.',
      'Van adoptar la religió dels faraons egipcis l\'any 380 dC.',
    ],
    answer: 'Inicialment eren politeistes (adoraven Júpiter, Juno i Minerva), però l\'any 380 dC el cristianisme es va convertir en la religió oficial.',
    explanation: 'Els romans eren politeistes (també tenien els lars a les cases), i l\'any 380 dC el cristianisme va esdevenir la religió oficial de l\'Imperi.',
  },
]

// ============================================================================
// PESTANYA 5: EDIFICIS ROMANS I QUIZ FINAL DE 10 PREGUNTES (edificis)
// ============================================================================
export const EDIFICIS_PAIRS = [
  { left: 'Aqüeducte', right: 'Portar l\'aigua dolça fins a la ciutat per canals sobre arcs' },
  { left: 'Amfiteatre', right: 'Celebrar jocs i lluites entre gladiadors i feres' },
  { left: 'Teatre', right: 'Representar obres teatrals, comèdies i tragèdies' },
  { left: 'Circ', right: 'Celebrar les curses de carros (quadrigues)' },
  { left: 'Termes', right: 'Prendre banys públics i fer gimnàstica' },
  { left: 'Fòrum', right: 'Plaça central de la ciutat envoltada de temples, botigues i la cúria' },
]

export const EDIFICIS_BLANKS = [
  {
    id: 'ed-b-1',
    badge: 'Habitatge ric',
    sub: 'Escriu el nom llatí de les cases unifamiliars luxoses on vivien els romans rics',
    before: 'A les ciutats romanes, les famílies riques vivien en cases luxoses anomenades',
    after: '.',
    answers: ['domus', 'Domus'],
    placeholder: 'Nom de la casa',
  },
  {
    id: 'ed-b-2',
    badge: 'Habitatge humil',
    sub: 'Escriu el nom llatí dels edificis de pisos on vivia la gent més humil',
    before: 'Les persones més humils de la ciutat romana habitaven en edificis de pisos anomenats',
    after: '.',
    answers: ['insulae', 'Insulae'],
    placeholder: 'Nom dels pisos',
  },
  {
    id: 'ed-b-3',
    badge: 'Casa de camp',
    sub: 'Escriu el nom de les grans cases de camp i explotacions agrícoles romanes',
    before: 'Al camp, els propietaris rics tenien grans cases agrícoles anomenades',
    after: '.',
    answers: ['vil·les', 'villes', 'vil·la', 'villa', 'Vil·les', 'Villes'],
    placeholder: 'Nom al camp',
  },
  {
    id: 'ed-b-4',
    badge: 'Xarxa viària',
    sub: 'Escriu el nom dels camins empedrats que unien totes les ciutats de l\'Imperi',
    before: 'Per comunicar les ciutats i facilitar el comerç, els romans van construir una xarxa de',
    after: '.',
    answers: ['calçades', 'Calçades'],
    placeholder: 'Camins de pedra',
  },
]

// QUIZZ FINAL DE 10 PREGUNTES (Activitat oficial de la Diapositiva 11 del Genially)
export const EDAT_ANTIGA_QUIZ = [
  {
    q: '1. Quins fets marquen l\'inici i el final de l\'Edat Antiga?',
    options: [
      'Des de la invenció de l\'escriptura (~3.000/3.500 aC) fins a la caiguda de l\'Imperi Romà (476 dC).',
      'Des de l\'aparició del foc fins a la invenció de la roda.',
      'Des de la caiguda de Roma (476 dC) fins al descobriment d\'Amèrica (1492).',
      'Des de la Revolució Francesa (1789) fins a l\'actualitat.',
    ],
    answer: 0,
  },
  {
    q: '2. Quina és la relació correcta entre les 4 primeres civilitzacions fluvials i els seus rius?',
    options: [
      'Egipte (Nil), Mesopotàmia (Tigris i Eufrates), Índia (Indus) i Xina (Riu Groc).',
      'Egipte (Indus), Mesopotàmia (Nil), Índia (Riu Groc) i Xina (Tigris).',
      'Egipte (Ebre), Mesopotàmia (Tajo), Índia (Nil) i Xina (Danubi).',
      'Egipte (Tigris), Mesopotàmia (Indus), Índia (Eufrates) i Xina (Nil).',
    ],
    answer: 0,
  },
  {
    q: '3. On vivien els ibers i com eren els seus poblats?',
    options: [
      'A la costa mediterrània (est i sud), en poblats emmurallats dalt de turons amb cases rectangulars.',
      'Al nord i a l\'oest (Galícia i Astúries), en castres amb cases circulars.',
      'Al nord d\'Àfrica, en tendes nòmades.',
      'A les illes Britàniques, en palaus de marbre.',
    ],
    answer: 0,
  },
  {
    q: '4. Quina d\'aquestes característiques correspon als celtes de la Península Ibèrica?',
    options: [
      'Vivien en castres amb cases circulars, es dedicaven a la ramaderia i als metalls, i no tenien escriptura ni moneda.',
      'Van inventar l\'alfabet fenici i van fundar Cadis.',
      'Vivien a la costa catalana i parlaven llatí abans dels romans.',
      'Construïen aqüeductes i amfiteatres de formigó.',
    ],
    answer: 0,
  },
  {
    q: '5. En quin ordre van arribar els tres pobles colonitzadors del Mediterrani i quines ciutats van fundar?',
    options: [
      '1r Fenicis (Gades/Cadis), 2n Grecs (Empòrion/Empúries i Rhode/Roses), 3r Cartaginesos (Cartago Nova i Eivissa).',
      '1r Cartaginesos, 2n Romans i 3r Fenicis.',
      '1r Grecs (Cadis), 2n Celtes (Empúries) i 3r Ibers (Cartagena).',
      '1r Romans, 2n Grecs i 3r Fenicis.',
    ],
    answer: 0,
  },
  {
    q: '6. Quan i on va començar la conquesta romana d\'Hispània i quan va acabar?',
    options: [
      'Va començar l\'any 218 aC amb el desembarcament a Empúries (Guerres Púniques) i va acabar l\'any 19 aC amb l\'emperador August.',
      'Va començar l\'any 711 dC a Gibraltar i va acabar el 1492 a Granada.',
      'Va començar l\'any 476 dC a Tàrraco i va durar només 5 anys.',
      'Va començar l\'any 19 aC i va acabar l\'any 380 dC.',
    ],
    answer: 0,
  },
  {
    q: '7. Com s\'anomenaven a l\'època romana les quatre capitals catalanes (Tarragona, Barcelona, Girona i Lleida)?',
    options: [
      'Tàrraco, Barcino, Gerunda i Ilerda.',
      'Híspalis, Emèrita, Corduba i Gades.',
      'Tàrraco, Emporiae, Rhode i Cartago Nova.',
      'Barcino, Lusitània, Bètica i Gal·lècia.',
    ],
    answer: 0,
  },
  {
    q: '8. Quins van ser els principals instruments de la Romanització a Hispània?',
    options: [
      'La fundació de ciutats, l\'ús del llatí com a llengua comuna, la xarxa de calçades, el dret romà i el govern de Roma.',
      'L\'abandó de totes les ciutats per anar a viure als boscos.',
      'La prohibició del comerç i de la moneda.',
      'L\'ús exclusiu de l\'escriptura jeroglífica egípcia.',
    ],
    answer: 0,
  },
  {
    q: '9. Quina diferència hi havia a la ciutat romana entre el teatre, l\'amfiteatre i el circ?',
    options: [
      'Al teatre s\'hi representaven comèdies; a l\'amfiteatre hi lluitaven els gladiadors; al circ s\'hi feien les curses de carros.',
      'Al circ hi lluitaven els gladiadors i a l\'amfiteatre s\'hi banyaven.',
      'El teatre servia per portar aigua i el circ era la plaça del mercat.',
      'Tots tres edificis tenien exactament la mateixa forma i funció.',
    ],
    answer: 0,
  },
  {
    q: '10. Quina diferència hi havia entre una domus, una insula i una vil·la romana?',
    options: [
      'La domus era la casa unifamiliar dels rics a la ciutat; la insula era un edifici de pisos per a la gent humil; la vil·la era una gran casa de camp agrícola.',
      'La insula era el temple dels déus i la domus era el bany públic.',
      'La vil·la era un edifici de pisos i la domus era un camí empedrat.',
      'Eren tres noms diferents per anomenar l\'aqüeducte.',
    ],
    answer: 0,
  },
]

