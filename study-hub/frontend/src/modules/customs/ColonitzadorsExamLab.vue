<template>
  <div class="ea-colonitzadors-lab">
    <!-- BARRA DE SUB-PESTANYES DEL LABORATORI D'EXAMEN -->
    <div class="ea-lab-tabs no-print">
      <button
        type="button"
        class="ea-lab-tab"
        :class="{ active: activeTab === 'classifier' }"
        @click="activeTab = 'classifier'"
      >
        ⚡ 1. Joc Classificador (18 Reptes)
      </button>
      <button
        type="button"
        class="ea-lab-tab"
        :class="{ active: activeTab === 'written' }"
        @click="activeTab = 'written'"
      >
        📝 2. Preguntes Obertes d'Examen (8)
      </button>
      <button
        type="button"
        class="ea-lab-tab"
        :class="{ active: activeTab === 'cards' }"
        @click="activeTab = 'cards'"
      >
        ⛵ 3. Fitxes Interactives del Dossier
      </button>
      <button
        type="button"
        class="ea-lab-tab"
        :class="{ active: activeTab === 'print' }"
        @click="activeTab = 'print'"
      >
        🖨️ 4. Fitxa Imprimible d'Examen
      </button>
    </div>

    <!-- ==================== TAB 1: JOC CLASSIFICADOR RÀPID ==================== -->
    <div v-if="activeTab === 'classifier'" class="ea-lab-panel no-print">
      <div class="ea-game-topbar">
        <div class="ea-score-pill">🔥 Ratxa: <strong>{{ streak }}</strong></div>
        <div class="ea-score-pill">✅ Encerts: <strong>{{ correctCount }} / {{ challenges.length }}</strong></div>
        <button type="button" class="ea-reset-mini" @click="resetClassifier">🔄 Reiniciar</button>
      </div>

      <div v-if="currentChallenge" class="ea-classifier-stage">
        <div class="ea-challenge-badge">
          Pregunta d'examen · Categòria: <strong>{{ currentChallenge.tag }}</strong>
        </div>
        <h4 class="ea-challenge-prompt">«{{ currentChallenge.prompt }}»</h4>
        <p class="ea-challenge-sub">A quin poble colonitzador (o grup) correspon aquesta característica del Dossier?</p>

        <div class="ea-colon-buttons">
          <button
            v-for="opt in COLON_OPTIONS"
            :key="opt.id"
            type="button"
            class="ea-colon-choice-btn"
            :class="choiceBtnClass(opt.id)"
            :disabled="roundLocked"
            @click="selectColonOption(opt.id)"
          >
            <span class="ea-colon-icon">{{ opt.icon }}</span>
            <strong>{{ opt.label }}</strong>
            <small>{{ opt.sub }}</small>
          </button>
        </div>

        <div v-if="feedbackText" class="ea-feedback-banner" :class="wasRight ? 'ok' : 'ko'">
          <p>{{ feedbackText }}</p>
          <div class="ea-fb-actions">
            <button
              v-if="!wasRight"
              type="button"
              class="ea-btn-retry"
              @click="retryCurrentChallenge"
            >
              🔁 Tornar a intentar aquesta pregunta
            </button>
            <button
              v-if="wasRight"
              type="button"
              class="ea-btn-next"
              @click="nextChallenge"
            >
              ▶️ Següent pregunta diferent →
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- ==================== TAB 2: PREGUNTES OBERTES D'EXAMEN ==================== -->
    <div v-else-if="activeTab === 'written'" class="ea-lab-panel no-print">
      <div class="ea-written-intro">
        <h4>📝 Entrenador de Preguntes Obertes d'Examen (Dossier pàg. 4, 6 i 7)</h4>
        <p>
          Escriu la teva resposta com ho faries a l'examen de dilluns i prem <strong>«Comprovar paraules clau»</strong> per veure quines dades essencials has inclòs i comparar amb la resposta model del Dossier.
        </p>
      </div>

      <div class="ea-written-list">
        <div
          v-for="(item, idx) in EXAM_OPEN_QUESTIONS"
          :key="item.id"
          class="ea-written-card"
        >
          <div class="ea-written-head">
            <span class="ea-q-num">Pregunta {{ idx + 1 }}</span>
            <span class="ea-q-topic">{{ item.badge }}</span>
          </div>
          <h5 class="ea-written-q">{{ item.question }}</h5>
          <p class="ea-written-guide">💡 <em>Guia d'estudi (sense revelar la resposta):</em> {{ item.guide }}</p>

          <textarea
            v-model="userAnswers[item.id]"
            rows="2"
            class="ea-written-textarea"
            placeholder="Escriu aquí la teva resposta per practicar per a l'examen..."
          />

          <div class="ea-written-actions">
            <button
              type="button"
              class="ea-check-keywords-btn"
              @click="checkOpenQuestion(item)"
            >
              ✅ Comprovar paraules clau i veure resposta model
            </button>
            <button
              v-if="revealedModel[item.id]"
              type="button"
              class="ea-hide-model-btn"
              @click="revealedModel[item.id] = false"
            >
              🙈 Amagar resposta model
            </button>
          </div>

          <div v-if="revealedModel[item.id]" class="ea-model-box">
            <div class="ea-keywords-row">
              <span>🔑 Conceptes clau detectats a la teva resposta:</span>
              <span
                v-for="kw in item.keywords"
                :key="kw.label"
                class="ea-kw-chip"
                :class="{ hit: hasKeyword(userAnswers[item.id], kw.matches) }"
              >
                {{ hasKeyword(userAnswers[item.id], kw.matches) ? '✅' : '⚪' }} {{ kw.label }}
              </span>
            </div>
            <div class="ea-model-answer">
              <strong>📘 Resposta Model Oficial del Dossier:</strong>
              <p>{{ item.modelAnswer }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ==================== TAB 3: FITXES INTERACTIVES DEL DOSSIER ==================== -->
    <div v-else-if="activeTab === 'cards'" class="ea-lab-panel no-print">
      <div class="ea-dossier-pills">
        <button
          v-for="p in COLON_PROFILES"
          :key="p.id"
          type="button"
          class="ea-dossier-pill"
          :class="{ active: selectedProfileId === p.id }"
          :style="selectedProfileId === p.id ? { background: p.color, borderColor: p.color, color: '#fff' } : {}"
          @click="selectedProfileId = p.id"
        >
          {{ p.icon }} {{ p.title }}
        </button>
      </div>

      <div v-if="activeProfile" class="ea-profile-card" :style="{ borderTopColor: activeProfile.color }">
        <div class="ea-profile-header">
          <div>
            <span class="ea-order-tag" :style="{ background: activeProfile.color }">{{ activeProfile.orderBadge }}</span>
            <h4>{{ activeProfile.icon }} {{ activeProfile.title }}</h4>
          </div>
          <span class="ea-century-tag">⏳ {{ activeProfile.century }}</span>
        </div>

        <div class="ea-profile-grid">
          <div class="ea-profile-item">
            <strong>📍 D'on provenien (Origen):</strong>
            <p>{{ activeProfile.origin }}</p>
          </div>
          <div class="ea-profile-item">
            <strong>⚓ Zona i Colònies fundades:</strong>
            <p>{{ activeProfile.colonies }}</p>
          </div>
          <div class="ea-profile-item">
            <strong>🎯 Objectiu i activitat principal:</strong>
            <p>{{ activeProfile.purpose }}</p>
          </div>
          <div class="ea-profile-item">
            <strong>✨ Aportacions culturals i tecnològiques:</strong>
            <p>{{ activeProfile.contributions }}</p>
          </div>
          <div class="ea-profile-item" style="grid-column: 1 / -1;">
            <strong>🏺 Patrimoni artístic i restes arqueològiques (Dossier pàg. 7):</strong>
            <p>{{ activeProfile.heritage }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- ==================== TAB 4: FITXA IMPRIMIBLE D'EXAMEN ==================== -->
    <div v-else class="ea-lab-panel">
      <div class="ea-print-controls no-print">
        <div class="ea-print-mode-switch">
          <button
            type="button"
            class="ea-mode-btn"
            :class="{ active: printSheetMode === 'study' }"
            @click="printSheetMode = 'study'"
          >
            📘 Mode Apunts + Solucionari (Per estudiar)
          </button>
          <button
            type="button"
            class="ea-mode-btn"
            :class="{ active: printSheetMode === 'blank' }"
            @click="printSheetMode = 'blank'"
          >
            📝 Mode Examen en Blanc (Per omplir a mà)
          </button>
        </div>
        <button type="button" class="ea-print-btn ea-print-btn--primary" @click="printNow">
          🖨️ Imprimir aquesta Fitxa ara
        </button>
      </div>

      <div class="ea-printable-sheet">
        <header class="ea-sheet-header">
          <div>
            <h2>🏛️ PROJECTE 5è · ELS POBLES COLONITZADORS DEL MEDITERRANI</h2>
            <p>Fenicis, Grecs i Cartaginesos · Resum Oficial i Preguntes d'Examen (Dossier pàg. 1, 4, 6 i 7)</p>
          </div>
          <div class="ea-sheet-meta">
            <span>Nom: ___________________________</span>
            <span>Data: ______________</span>
          </div>
        </header>

        <!-- 1. TAULA COMPARATIVA -->
        <section class="ea-sheet-section">
          <h3>1. Taula Comparativa dels 3 Pobles Colonitzadors (Per ordre d'arribada)</h3>
          <table class="du-table du-table-striped">
            <thead>
              <tr>
                <th>Ordre i Poble</th>
                <th>Origen (D'on venien?)</th>
                <th>Època d'arribada</th>
                <th>Colònies Fundades</th>
                <th>Aportacions i Patrimoni</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1r · Fenicis</strong></td>
                <td>{{ printSheetMode === 'study' ? 'Fenícia (actual Líban, Pròxim Orient)' : '_____________________________' }}</td>
                <td>{{ printSheetMode === 'study' ? 'Segle IX aC (800–750 aC)' : '_____________________' }}</td>
                <td>{{ printSheetMode === 'study' ? 'Sud: Gades (Cadis), Malaca (Màlaga)' : '_____________________________' }}</td>
                <td>{{ printSheetMode === 'study' ? 'Alfabet fenici, torn terrissaire, olivera, espart, salaó. Sarcòfags antropoides de Cadis i Tresor d\'Aliseda.' : '________________________________________________' }}</td>
              </tr>
              <tr>
                <td><strong>2n · Grecs</strong></td>
                <td>{{ printSheetMode === 'study' ? 'Grècia, des de la colònia de Massàlia (Marsella)' : '_____________________________' }}</td>
                <td>{{ printSheetMode === 'study' ? 'Segle VI aC (~600 aC)' : '_____________________' }}</td>
                <td>{{ printSheetMode === 'study' ? 'Litoral: Empòrion (Empúries) i Rhode (Roses)' : '_____________________________' }}</td>
                <td>{{ printSheetMode === 'study' ? 'Moneda, alfabet grec, art clàssic, ceràmica fina, vinya i arada. Ciutat grega d\'Empúries (Neàpolis).' : '________________________________________________' }}</td>
              </tr>
              <tr>
                <td><strong>3r · Cartaginesos</strong></td>
                <td>{{ printSheetMode === 'study' ? 'Cartago (nord d\'Àfrica, actual Tunísia; colònia fenícia)' : '_____________________________' }}</td>
                <td>{{ printSheetMode === 'study' ? 'Segles V–III aC' : '_____________________' }}</td>
                <td>{{ printSheetMode === 'study' ? 'Sud-est i Balears: Qart Hadasht / Cartago Nova (Cartagena) i Ebusus (Eivissa)' : '_____________________________' }}</td>
                <td>{{ printSheetMode === 'study' ? 'Força naval, comercial i militar. Economia minera i metal·lúrgia del bronze i ferro a gran escala. Guerres Púniques.' : '________________________________________________' }}</td>
              </tr>
            </tbody>
          </table>
        </section>

        <!-- 2. LES 4 ÀREES D'APORTACIONS DEL DOSSIER (PÀG. 7) -->
        <section class="ea-sheet-section">
          <h3>2. Les Aportacions dels Pobles Colonitzadors en 4 Àmbits (Pàg. 7 del Dossier)</h3>
          <ul class="ea-sheet-list">
            <li>
              <strong>a) Agricultura i artesania:</strong>
              <span v-if="printSheetMode === 'study'"> Difusió de nous cultius i plantes com <strong>l'olivera i l'espart</strong> (i la vinya), i introducció del <strong>torn terrissaire</strong> (indispensable per a la ceràmica).</span>
              <span v-else> ____________________________________________________________________________________</span>
            </li>
            <li>
              <strong>b) Economia:</strong>
              <span v-if="printSheetMode === 'study'"> Buscaven <strong>metalls (coure, plata, estany i or)</strong> i nous mercats. Van aportar la <strong>moneda</strong> (clau per a l'evolució del comerç).</span>
              <span v-else> ____________________________________________________________________________________</span>
            </li>
            <li>
              <strong>c) Cultura i llengua:</strong>
              <span v-if="printSheetMode === 'study'"> Arribada de <strong>l'alfabet fenici</strong> i, més tard, <strong>del grec</strong>, fonamentals per a l'aparició de l'<strong>escriptura</strong> (com l'escriptura ibèrica).</span>
              <span v-else> ____________________________________________________________________________________</span>
            </li>
            <li>
              <strong>d) Patrimoni artístic:</strong>
              <span v-if="printSheetMode === 'study'"> Els <strong>sarcòfags fenicis antropoides de Cadis</strong>, el <strong>tresor d'Aliseda</strong> i la <strong>ciutat grega d'Empúries</strong>.</span>
              <span v-else> ____________________________________________________________________________________</span>
            </li>
          </ul>
        </section>

        <!-- 3. PREGUNTES D'EXAMEN -->
        <section class="ea-sheet-section">
          <h3>3. Preguntes Clau d'Examen</h3>
          <ol class="ea-sheet-questions">
            <li v-for="item in EXAM_OPEN_QUESTIONS" :key="item.id">
              <strong>{{ item.question }}</strong>
              <p v-if="printSheetMode === 'study'" class="ea-sheet-ans">{{ item.modelAnswer }}</p>
              <div v-else class="ea-sheet-lines">
                <div class="ea-line"></div>
                <div class="ea-line"></div>
              </div>
            </li>
          </ol>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive, onBeforeUnmount } from 'vue'

const props = defineProps({ exercise: Object })
const emit = defineEmits(['update:modelValue', 'complete'])

const activeTab = ref('classifier')
const printSheetMode = ref('study')
const selectedProfileId = ref('fenicis')

const COLON_OPTIONS = [
  { id: 'fenicis', icon: '🟣', label: '1r · Fenicis', sub: 'Líban · Gades (Cadis) · s. IX aC' },
  { id: 'grecs', icon: '🔵', label: '2n · Grecs', sub: 'Massàlia · Empúries i Roses · s. VI aC' },
  { id: 'cartaginesos', icon: '🔴', label: '3r · Cartaginesos', sub: 'Cartago (Tunísia) · Cartagena i Eivissa' },
  { id: 'tots', icon: '⛵', label: 'Tots 3 Pobles Colonitzadors', sub: 'Objectiu comú al Mediterrani' },
]

const COLON_PROFILES = [
  {
    id: 'fenicis',
    orderBadge: '1r Poble en arribar',
    icon: '🟣',
    title: 'Els Fenicis (Comerciants marítims i artesans)',
    century: 'Segle IX aC (800 – 750 aC)',
    color: '#7c3aed',
    origin: 'Provenien de Fenícia (l\'actual Líban, al Pròxim Orient). Van navegar cap a l\'oest pel Mediterrani.',
    colonies: 'Sud peninsular (Andalusia): van fundar Gades (Cadis) entre els anys 800 i 750 aC, a més de Malaca (Màlaga), Sexi i Abdera.',
    purpose: 'Comerciants marítims i artesans: buscaven metalls (coure, plata, estany i or) i nous mercats comercials.',
    contributions: 'Van introduir l\'olivera, l\'espart, el torn terrissaire (indispensable per a la ceràmica), la salaó de peix i l\'alfabet fenici.',
    heritage: 'Jaciments com Gades (Cadis), els sarcòfags fenicis antropoides de Cadis i el tresor d\'Aliseda.',
  },
  {
    id: 'grecs',
    orderBadge: '2n Poble en arribar',
    icon: '🔵',
    title: 'Els Grecs (Colònies i cultura clàssica)',
    century: 'A partir del segle VI aC (~600 aC)',
    color: '#0284c7',
    origin: 'Procedien de Grècia i van arribar a la Península des de la seva colònia de Massàlia (actual Marsella).',
    colonies: 'Litoral mediterrani (Catalunya i Llevant): destaquen Empòrion (Empúries) i Rhode (Roses).',
    purpose: 'Comerciar amb els pobles ibers de la costa mediterrània i intercanviar metalls i productes agrícoles i artesans.',
    contributions: 'Van aportar l\'ús de la moneda (clau per a l\'evolució del comerç), l\'alfabet grec, l\'art clàssic, la ceràmica fina, l\'arada i el conreu de la vinya.',
    heritage: 'La ciutat grega d\'Empúries (Empòrion / Neàpolis), on encara es conserven temples, l\'àgora i la palestra.',
  },
  {
    id: 'cartaginesos',
    orderBadge: '3r Poble en arribar',
    icon: '🔴',
    title: 'Els Cartaginesos (Força naval, comercial i militar)',
    century: 'Segles V – III aC',
    color: '#dc2626',
    origin: 'Provenien de Cartago (al nord d\'Àfrica, actual Tunísia, que havia estat una colònia fenícia).',
    colonies: 'Es van expandir pel sud, l\'est de la Península i les Balears, fundant Qart Hadasht o Cartago Nova (actual Cartagena) i Ebusus (Eivissa).',
    purpose: 'Gran potència naval, comercial i militar que volia dominar el Mediterrani occidental i les rutes de metalls.',
    contributions: 'Van expandir l\'economia minera i la metal·lúrgia del bronze i del ferro a gran escala, i van fortificar ciutats com Qart Hadasht.',
    heritage: 'Les fortificacions púniques de Qart Hadasht (Cartagena) i la necròpolis d\'Eivissa. Es van enfrontar a Roma a les Guerres Púniques.',
  },
]

const activeProfile = computed(
  () => COLON_PROFILES.find((p) => p.id === selectedProfileId.value) || COLON_PROFILES[0],
)

const challenges = [
  {
    id: 'c1',
    tag: 'Origen i època',
    prompt: 'Provenien de Fenícia (l\'actual Líban, al Pròxim Orient) i van arribar al segle IX aC.',
    answer: 'fenicis',
    explanation: 'Els fenicis provenien de Fenícia (actual Líban) i van ser els primers a arribar al segle IX aC.',
  },
  {
    id: 'c2',
    tag: 'Colònies',
    prompt: 'Van navegar cap a l\'oest per fundar colònies al sud peninsular com Gades (Cadis) entre els anys 800 i 750 aC.',
    answer: 'fenicis',
    explanation: 'Gades (Cadis) va ser fundada pels fenicis entre els anys 800 i 750 aC.',
  },
  {
    id: 'c3',
    tag: 'Origen i ruta',
    prompt: 'Procedents de la seva colònia de Massàlia (Marsella), van arribar al litoral mediterrani a partir del segle VI aC.',
    answer: 'grecs',
    explanation: 'Els grecs van arribar des de la seva colònia de Massàlia (Marsella) al segle VI aC.',
  },
  {
    id: 'c4',
    tag: 'Colònies a Catalunya',
    prompt: 'Al litoral mediterrani català van fundar les colònies d\'Empòrion (Empúries) i Rhode (Roses).',
    answer: 'grecs',
    explanation: 'Empòrion (Empúries) i Rhode (Roses) són les dues grans colònies gregues de Catalunya.',
  },
  {
    id: 'c5',
    tag: 'Origen africà',
    prompt: 'Provenien de Cartago (al nord d\'Àfrica, actual Tunísia i antiga colònia fenícia).',
    answer: 'cartaginesos',
    explanation: 'Els cartaginesos provenien de Cartago (actual Tunísia, al nord d\'Àfrica).',
  },
  {
    id: 'c6',
    tag: 'Ciutats fundades',
    prompt: 'Es van expandir pel sud i l\'est de la Península i Balears, fundant Qart Hadasht (Cartago Nova, actual Cartagena) i Eivissa.',
    answer: 'cartaginesos',
    explanation: 'Els cartaginesos van fundar Qart Hadasht / Cartago Nova (Cartagena) i Eivissa.',
  },
  {
    id: 'c7',
    tag: 'Objectiu econòmic',
    prompt: 'Van arribar a la costa mediterrània amb un objectiu comercial i econòmic: buscaven metalls (coure, plata, estany i or) i nous mercats.',
    answer: 'tots',
    explanation: 'Fenicis, grecs i cartaginesos compartien aquest propòsit econòmic: buscar metalls (coure, plata, estany, or) i nous mercats.',
  },
  {
    id: 'c8',
    tag: 'Agricultura i artesania',
    prompt: 'Comerciants marítims i artesans que van introduir l\'olivera, l\'espart, el torn terrissaire i l\'alfabet fenici.',
    answer: 'fenicis',
    explanation: 'Segons la pàgina 7 del Dossier, els fenicis van introduir l\'olivera, l\'espart, el torn terrissaire i l\'alfabet fenici.',
  },
  {
    id: 'c9',
    tag: 'Economia i cultura clàssica',
    prompt: 'Van aportar les monedes (clau pel comerç), l\'alfabet grec, l\'art clàssic i la ceràmica fina.',
    answer: 'grecs',
    explanation: 'Els grecs van aportar la moneda, l\'alfabet grec, l\'art clàssic i la ceràmica fina.',
  },
  {
    id: 'c10',
    tag: 'Força naval i mineria',
    prompt: 'Força naval, comercial i militar que va expandir l\'economia minera i la metal·lúrgia del bronze i ferro a gran escala.',
    answer: 'cartaginesos',
    explanation: 'Els cartaginesos eren una potència naval i militar que va expandir la mineria i metal·lúrgia del bronze i ferro a gran escala.',
  },
  {
    id: 'c11',
    tag: 'Patrimoni artístic',
    prompt: 'Destaquen les seves restes arqueològiques com els sarcòfags antropoides de Cadis i el tresor d\'Aliseda.',
    answer: 'fenicis',
    explanation: 'Els sarcòfags antropoides de Cadis i el tresor d\'Aliseda són joies del patrimoni d\'origen fenici.',
  },
  {
    id: 'c12',
    tag: 'Patrimoni artístic',
    prompt: 'Ens van deixar el jaciment de la ciutat d\'Empúries (Neàpolis), amb àgora, temples i palestra.',
    answer: 'grecs',
    explanation: 'La Neàpolis d\'Empúries és el gran jaciment grec de Catalunya.',
  },
  {
    id: 'c13',
    tag: 'Conflicte militar',
    prompt: 'Eren els grans rivals de Roma pel control del Mediterrani occidental i es van enfrontar a les Guerres Púniques.',
    answer: 'cartaginesos',
    explanation: 'Els cartaginesos (amb el general Anníbal) es van enfrontar als romans a les Guerres Púniques.',
  },
  {
    id: 'c14',
    tag: 'Impacte territorial',
    prompt: 'Els seus canvis i aportacions es van produir principalment a la franja mediterrània i a la vall del Guadalquivir.',
    answer: 'tots',
    explanation: 'Segons la pàgina 7 del Dossier, els canvis dels pobles colonitzadors es van produir principalment a la franja mediterrània i a la vall del Guadalquivir.',
  },
]

const currentIdx = ref(0)
const streak = ref(0)
const correctCount = ref(0)
const selectedChoice = ref('')
const roundLocked = ref(false)
const wasRight = ref(false)
const feedbackText = ref('')
let autoTimer = null

const currentChallenge = computed(() => challenges[currentIdx.value] || challenges[0])

function clearAutoTimer() {
  if (autoTimer) {
    clearTimeout(autoTimer)
    autoTimer = null
  }
}

function selectColonOption(optId) {
  if (roundLocked.value) return
  clearAutoTimer()
  selectedChoice.value = optId
  const ok = optId === currentChallenge.value.answer
  wasRight.value = ok
  roundLocked.value = true

  if (ok) {
    streak.value += 1
    correctCount.value += 1
    feedbackText.value = `🎉 Correcte! ${currentChallenge.value.explanation} Passant a la següent pregunta...`

    const max = props.exercise?.maxScore || 20
    if (correctCount.value >= 6) {
      emit('complete', {
        _grade: {
          score: max,
          maxScore: max,
          feedback: 'Excel·lent domini dels Pobles Colonitzadors per a l\'examen!',
        },
      })
    }

    autoTimer = setTimeout(() => {
      nextChallenge()
    }, 1150)
  } else {
    streak.value = 0
    feedbackText.value = `💡 Fixa't bé: ${currentChallenge.value.explanation} Torna a intentar aquesta mateixa pregunta!`
  }
}

function retryCurrentChallenge() {
  clearAutoTimer()
  roundLocked.value = false
  wasRight.value = false
  selectedChoice.value = ''
  feedbackText.value = ''
}

function nextChallenge() {
  clearAutoTimer()
  currentIdx.value = (currentIdx.value + 1) % challenges.length
  roundLocked.value = false
  wasRight.value = false
  selectedChoice.value = ''
  feedbackText.value = ''
}

function resetClassifier() {
  clearAutoTimer()
  currentIdx.value = 0
  streak.value = 0
  correctCount.value = 0
  roundLocked.value = false
  wasRight.value = false
  selectedChoice.value = ''
  feedbackText.value = ''
}

function choiceBtnClass(optId) {
  if (!roundLocked.value) return ''
  if (optId === currentChallenge.value.answer) return 'is-correct'
  if (optId === selectedChoice.value && optId !== currentChallenge.value.answer) return 'is-wrong'
  return ''
}

// ============================================================================
// PREGUNTES OBERTES D'EXAMEN (8 PREGUNTES DEL DOSSIER)
// ============================================================================
const EXAM_OPEN_QUESTIONS = [
  {
    id: 'oq-1',
    badge: 'Ordre i propòsit (Pàg. 6)',
    question: '1. Qui eren els pobles colonitzadors del Mediterrani, en quin ordre van arribar i quin era el seu objectiu principal?',
    guide: 'Esmenta els 3 pobles per ordre d\'arribada, el seu propòsit comercial i els 4 metalls que buscaven.',
    keywords: [
      { label: 'Fenicis (1r)', matches: ['fenici', 'fenicis'] },
      { label: 'Grecs (2n)', matches: ['grec', 'grecs'] },
      { label: 'Cartaginesos (3r)', matches: ['cartagines', 'cartaginès', 'cartaginesos'] },
      { label: 'Comercial / Nous mercats', matches: ['comerci', 'mercat', 'economic', 'econòmic'] },
      { label: 'Metalls (coure, plata, estany, or)', matches: ['metall', 'coure', 'plata', 'estany', 'or'] },
    ],
    modelAnswer: 'Eren cultures del Mediterrani oriental i nord d\'Àfrica que van arribar per aquest ordre: 1r fenicis, 2n grecs i 3r cartaginesos. El seu objectiu principal era econòmic i comercial: buscaven metalls (coure, plata, estany i or) i nous mercats.',
  },
  {
    id: 'oq-2',
    badge: 'Els Fenicis (Pàg. 6 i 7)',
    question: '2. D\'on provenien els fenicis, en quin segle van arribar i quina colònia van fundar al sud peninsular entre el 800 i el 750 aC?',
    guide: 'Indica el país actual d\'origen al Pròxim Orient, el segle d\'arribada i la ciutat andalusa que van fundar.',
    keywords: [
      { label: 'Fenícia / Líban', matches: ['fenicia', 'fenícia', 'liban', 'líban'] },
      { label: 'Segle IX aC (800-750 aC)', matches: ['ix', '800', '750', 'nou'] },
      { label: 'Sud peninsular', matches: ['sud', 'andalusia'] },
      { label: 'Gades (Cadis)', matches: ['gades', 'cadis', 'cádiz', 'gadir'] },
    ],
    modelAnswer: 'Provenien de Fenícia (l\'actual Líban, al Pròxim Orient). Van arribar al segle IX aC i van navegar cap a l\'oest per fundar colònies al sud peninsular com Gades (Cadis) entre els anys 800 i 750 aC.',
  },
  {
    id: 'oq-3',
    badge: 'Els Grecs (Pàg. 6 i 7)',
    question: '3. D\'on procedien els grecs quan van arribar a partir del segle VI aC i quines dues colònies destaquen al litoral català?',
    guide: 'Recorda el nom de la seva colònia de Marsella i les dues ciutats que van fundar a l\'Empordà (Girona).',
    keywords: [
      { label: 'Massàlia (Marsella)', matches: ['massalia', 'massàlia', 'marsella'] },
      { label: 'Segle VI aC', matches: ['vi', 'sis'] },
      { label: 'Empòrion (Empúries)', matches: ['emporion', 'empòrion', 'empuries', 'empúries'] },
      { label: 'Rhode (Roses)', matches: ['rhode', 'roses'] },
    ],
    modelAnswer: 'Procedents de la seva colònia de Massàlia (Marsella), van fundar diverses colònies al litoral mediterrani a partir del segle VI aC, entre les quals destaquen Empòrion (Empúries) i Rhode (Roses).',
  },
  {
    id: 'oq-4',
    badge: 'Els Cartaginesos (Pàg. 6 i 7)',
    question: '4. D\'on provenien els cartaginesos, per on es van expandir i quines ciutats van fundar?',
    guide: 'Indica la ciutat i el país actual del nord d\'Àfrica, les zones d\'expansió i el nom antic i actual de Cartagena (i Eivissa).',
    keywords: [
      { label: 'Cartago (Tunísia, nord d\'Àfrica)', matches: ['cartago', 'tunisia', 'tunísia', 'africa', 'àfrica'] },
      { label: 'Sud i est (i Balears)', matches: ['sud', 'est', 'balears'] },
      { label: 'Qart Hadasht / Cartago Nova (Cartagena)', matches: ['qart', 'cartago nova', 'cartagena'] },
      { label: 'Eivissa', matches: ['eivissa', 'ebusus'] },
    ],
    modelAnswer: 'Provenien de Cartago (al nord d\'Àfrica, actual Tunísia i antiga colònia fenícia) i es van expandir pel sud i l\'est de la Península i les Balears, fundant ciutats com Qart Hadasht o Cartago Nova (actual Cartagena) i Eivissa.',
  },
  {
    id: 'oq-5',
    badge: 'Aportacions: Agricultura, Artesania i Economia (Pàg. 7)',
    question: '5. Quines van ser les aportacions dels pobles colonitzadors en Agricultura i artesania i en Economia?',
    guide: 'Esmenta els dos cultius/plantes del Dossier, la màquina per fer ceràmica i l\'element clau pel comerç.',
    keywords: [
      { label: 'Olivera i espart (i vinya)', matches: ['olivera', 'espart', 'vinya'] },
      { label: 'Torn terrissaire (ceràmica)', matches: ['torn', 'terrissaire', 'ceramica', 'ceràmica'] },
      { label: 'La moneda (comerç)', matches: ['moneda', 'monedes'] },
    ],
    modelAnswer: 'En agricultura i artesania van difondre nous cultius i plantes com l\'olivera i l\'espart (i la vinya) i van introduir el torn terrissaire per a la ceràmica. En economia van aportar la moneda, element clau per a la millora del comerç.',
  },
  {
    id: 'oq-6',
    badge: 'Aportacions: Cultura i Patrimoni Artístic (Pàg. 7)',
    question: '6. Què van aportar en Cultura i llengua i quines 3 grans troballes o jaciments destaquen en el Patrimoni artístic?',
    guide: 'Pensa en els dos alfabets que van portar l\'escriptura i en les 3 restes de Cadis, Aliseda i Catalunya.',
    keywords: [
      { label: 'Alfabet fenici i grec (escriptura)', matches: ['alfabet', 'escriptura'] },
      { label: 'Sarcòfags antropoides de Cadis', matches: ['sarcofag', 'sarcòfag', 'cadis'] },
      { label: 'Tresor d\'Aliseda', matches: ['aliseda', 'tresor'] },
      { label: 'Ciutat grega d\'Empúries', matches: ['empuries', 'empúries', 'neapolis', 'neàpolis'] },
    ],
    modelAnswer: 'En cultura i llengua van portar l\'alfabet fenici i, més tard, el grec, fonamentals per a l\'aparició de l\'escriptura. En patrimoni artístic destaquen els sarcòfags fenicis antropoides de Cadis, el tresor d\'Aliseda i la ciutat grega d\'Empúries.',
  },
  {
    id: 'oq-7',
    badge: 'Influència sobre els Ibers (Pàg. 4)',
    question: '7. Com va transformar el comerç amb fenicis i grecs la societat dels ibers?',
    guide: 'Recorda quines eines agrícoles, conreus, tècniques de conservació del peix, escriptura i moneda van adoptar els ibers.',
    keywords: [
      { label: 'Arada, vinya i olivera', matches: ['arada', 'vinya', 'olivera'] },
      { label: 'Salaó de peix', matches: ['salao', 'salaó', 'peix'] },
      { label: 'Escriptura ibèrica i moneda (s. V aC)', matches: ['escriptura', 'moneda'] },
      { label: 'Torn terrissaire i ferro', matches: ['torn', 'ferro', 'ceramica', 'ceràmica'] },
    ],
    modelAnswer: 'El comerç amb fenicis i grecs va transformar la societat dels ibers: van adoptar l\'arada, el conreu de la vinya i l\'olivera, la conservació de peix mitjançant la salaó, el torn terrissaire, l\'ús de la moneda i l\'escriptura ibèrica (segle V aC).',
  },
  {
    id: 'oq-8',
    badge: 'Zones d\'influència (Pàg. 7)',
    question: '8. En quines dues zones geogràfiques de la Península es van produir principalment els canvis dels pobles colonitzadors?',
    guide: 'Són una franja costanera i la vall d\'un gran riu d\'Andalusia.',
    keywords: [
      { label: 'Franja mediterrània', matches: ['mediterrania', 'mediterrània', 'franja', 'costa'] },
      { label: 'Vall del Guadalquivir', matches: ['guadalquivir', 'vall'] },
    ],
    modelAnswer: 'Els canvis es van produir principalment a la franja mediterrània i a la vall del Guadalquivir.',
  },
]

const userAnswers = reactive({})
const revealedModel = reactive({})

function hasKeyword(text, matches) {
  const clean = String(text || '').toLowerCase()
  return matches.some((m) => clean.includes(m.toLowerCase()))
}

function checkOpenQuestion(item) {
  revealedModel[item.id] = true
}

function printNow() {
  if (typeof window !== 'undefined') {
    window.print()
  }
}

onBeforeUnmount(() => {
  clearAutoTimer()
})
</script>

