<template>
  <div class="montseny-lab">
    <p class="match-hint" style="margin: 0;">
      <strong>Pas 1:</strong> Fes clic sobre totes les <strong>paraules planes</strong> del text (n'hi ha {{ totalPlanes }}) per subratllar-les.<br>
      <strong>Pas 2:</strong> Escriu amb l'accent català correcte les <strong>5 paraules planes</strong> del text que necessiten accent.
    </p>

    <!-- TEXT COMPLET INTERACTIU -->
    <div class="montseny-text-box" role="group" aria-label="Text del Montseny">
      <template v-for="tok in tokens" :key="tok.id">
        <button
          type="button"
          class="montseny-word"
          :class="{
            'is-selected': !!selected[tok.id],
            'is-ok': wordChecked && selected[tok.id] && tok.isPlana,
            'is-bad': wordChecked && selected[tok.id] && !tok.isPlana,
            'is-accented-ok': tok.accentKey && accentStatus[tok.accentKey] === 'ok',
          }"
          @click="toggleWord(tok.id)"
        >{{ displayWord(tok) }}</button>{{ tok.punct }}{{ tok.space ? ' ' : '' }}
      </template>
    </div>

    <!-- PAS 1: COMPROVAR SUBRATLLADES -->
    <div class="montseny-step-bar">
      <button type="button" class="btn-check-answer" @click="checkUnderlines">
        ✔️ Comprovar paraules planes subratllades ({{ selectedCount }})
      </button>
      <button type="button" class="btn-secondary-quiet" @click="clearUnderlines">
        Esborrar subratllat
      </button>
    </div>

    <p v-if="underlineFb" class="feedback-msg" :class="underlineOk ? 'feedback-ok' : 'feedback-bad'">
      {{ underlineFb }}
    </p>

    <!-- PAS 2: ACCENTUAR LES 5 PARAULES PLANES -->
    <div class="montseny-accents-card">
      <h4 class="montseny-sub-title">✍️ Pas 2: Accentua les 5 paraules planes del text que ho necessiten</h4>
      <div class="fill-accent-bar" aria-label="Teclat d'accents">
        <span class="fill-accent-label">Teclat d'accents:</span>
        <button
          v-for="ch in ACCENT_KEYS"
          :key="ch"
          type="button"
          class="fill-accent-key"
          @mousedown.prevent
          @click="insertAccent(ch)"
        >
          {{ ch }}
        </button>
      </div>

      <div class="montseny-inputs-grid">
        <label
          v-for="(item, idx) in ACCENT_ITEMS"
          :key="item.key"
          class="montseny-input-row"
          :class="{
            'row-ok': accentStatus[item.key] === 'ok',
            'row-bad': accentStatus[item.key] === 'bad' || accentStatus[item.key] === 'accent',
          }"
        >
          <span class="montseny-input-label">
            <strong>{{ idx + 1 }}.</strong> {{ item.raw }} →
            <span v-if="accentStatus[item.key]" class="montseny-status" :data-ok="accentStatus[item.key] === 'ok'">
              {{ statusLabel(accentStatus[item.key]) }}
            </span>
          </span>
          <input
            :ref="(el) => setInputRef(item.key, el)"
            v-model="accentInputs[item.key]"
            type="text"
            class="input-hub"
            placeholder="Escriu amb accent…"
            autocomplete="off"
            @focus="activeKey = item.key"
            @input="onInputChange(item.key)"
          >
        </label>
      </div>

      <div class="montseny-step-bar" style="margin-top: 0.75rem;">
        <button type="button" class="btn-check-answer" @click="checkAccents">
          ✔️ Comprovar accents
        </button>
      </div>

      <p v-if="accentFb" class="feedback-msg" :class="accentOk ? 'feedback-ok' : 'feedback-bad'">
        {{ accentFb }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'

const props = defineProps({
  exercise: { type: Object, default: () => ({}) },
  modelValue: { type: Object, default: () => ({}) },
})
const emit = defineEmits(['update:modelValue', 'complete'])

const ACCENT_KEYS = ['à', 'è', 'é', 'í', 'ò', 'ó', 'ú', 'ï', 'ü', 'ç']

const ACCENT_ITEMS = [
  { key: 'm1', raw: 'magic', expected: 'màgic' },
  { key: 'm2', raw: 'tunel', expected: 'túnel' },
  { key: 'm3', raw: 'fossil', expected: 'fòssil' },
  { key: 'm4', raw: 'fertil', expected: 'fèrtil' },
  { key: 'm5', raw: 'placid', expected: 'plàcid' },
]

const RAW_TOKENS = [
  { w: 'Al' },
  { w: 'cor' },
  { w: 'del' },
  { w: 'parc' },
  { w: 'natural' },
  { w: 'del' },
  { w: 'Montseny' },
  { w: "s'amaga", isPlana: true },
  { w: 'un' },
  { w: 'indret' },
  { w: 'magic', isPlana: true, accentKey: 'm1', accented: 'màgic' },
  { w: 'envoltat' },
  { w: 'de' },
  { w: 'castanyers' },
  { w: 'i' },
  { w: 'faigs' },
  { w: 'centenaris', isPlana: true, punct: '.' },
  { w: 'Prop' },
  { w: "d'un" },
  { w: 'antic' },
  { w: 'tunel', isPlana: true, accentKey: 'm2', accented: 'túnel' },
  { w: 'de' },
  { w: 'pedra', isPlana: true, punct: ',' },
  { w: 'un' },
  { w: 'camí' },
  { w: 'estret' },
  { w: 'porta', isPlana: true },
  { w: 'fins' },
  { w: 'a' },
  { w: 'un' },
  { w: 'jaciment' },
  { w: 'on' },
  { w: 'van' },
  { w: 'trobar' },
  { w: 'un' },
  { w: 'fossil', isPlana: true, accentKey: 'm3', accented: 'fòssil' },
  { w: 'molt' },
  { w: 'valuós', punct: '.' },
  { w: 'Aquest' },
  { w: 'paratge', isPlana: true },
  { w: 'fertil', isPlana: true, accentKey: 'm4', accented: 'fèrtil' },
  { w: 'i' },
  { w: 'placid', isPlana: true, accentKey: 'm5', accented: 'plàcid' },
  { w: 'és' },
  { w: 'un' },
  { w: 'refugi', isPlana: true },
  { w: 'ideal' },
  { w: 'per' },
  { w: 'als' },
  { w: 'excursionistes', isPlana: true },
  { w: 'que' },
  { w: 'busquen', isPlana: true },
  { w: 'aire', isPlana: true },
  { w: 'pur', punct: '.', space: false },
]

const tokens = RAW_TOKENS.map((t, i) => ({
  id: `t${i}`,
  w: t.w,
  isPlana: Boolean(t.isPlana),
  accentKey: t.accentKey || null,
  accented: t.accented || null,
  punct: t.punct || '',
  space: t.space !== false,
}))

const totalPlanes = computed(() => tokens.filter((t) => t.isPlana).length)

const selected = reactive({})
const wordChecked = ref(false)
const underlineFb = ref('')
const underlineOk = ref(false)

const accentInputs = reactive({ m1: '', m2: '', m3: '', m4: '', m5: '' })
const accentStatus = reactive({})
const accentFb = ref('')
const accentOk = ref(false)

const inputRefs = new Map()
const activeKey = ref('m1')

const selectedCount = computed(() => Object.values(selected).filter(Boolean).length)

function displayWord(tok) {
  if (tok.accentKey && accentStatus[tok.accentKey] === 'ok' && tok.accented) {
    return tok.accented
  }
  return tok.w
}

function setInputRef(key, el) {
  if (el) inputRefs.set(key, el)
  else inputRefs.delete(key)
}

function normalizeExact(v) {
  return String(v ?? '').trim().toLowerCase().normalize('NFC')
}

function stripAccents(v) {
  return normalizeExact(v).normalize('NFD').replace(/\p{M}/gu, '')
}

function statusLabel(st) {
  if (st === 'ok') return '✓ Correcte'
  if (st === 'accent') return "✗ Revisa l'accent"
  return '✗ Incorrecte'
}

function syncState() {
  emit('update:modelValue', {
    selected: { ...selected },
    wordChecked: wordChecked.value,
    underlineFb: underlineFb.value,
    underlineOk: underlineOk.value,
    accentInputs: { ...accentInputs },
    accentStatus: { ...accentStatus },
    accentFb: accentFb.value,
    accentOk: accentOk.value,
  })
}

onMounted(() => {
  const m = props.modelValue
  if (!m || typeof m !== 'object') return
  if (m.selected) Object.assign(selected, m.selected)
  if (typeof m.wordChecked === 'boolean') wordChecked.value = m.wordChecked
  if (typeof m.underlineFb === 'string') underlineFb.value = m.underlineFb
  if (typeof m.underlineOk === 'boolean') underlineOk.value = m.underlineOk
  if (m.accentInputs) Object.assign(accentInputs, m.accentInputs)
  if (m.accentStatus) Object.assign(accentStatus, m.accentStatus)
  if (typeof m.accentFb === 'string') accentFb.value = m.accentFb
  if (typeof m.accentOk === 'boolean') accentOk.value = m.accentOk
})

function toggleWord(id) {
  selected[id] = !selected[id]
  if (!selected[id]) delete selected[id]
  wordChecked.value = false
  underlineFb.value = ''
  underlineOk.value = false
  syncState()
}

function clearUnderlines() {
  for (const k of Object.keys(selected)) delete selected[k]
  wordChecked.value = false
  underlineFb.value = ''
  underlineOk.value = false
  syncState()
}

function checkUnderlines() {
  wordChecked.value = true
  let foundPlanes = 0
  let wrongPicks = 0
  for (const tok of tokens) {
    if (selected[tok.id]) {
      if (tok.isPlana) foundPlanes += 1
      else wrongPicks += 1
    }
  }
  const missing = totalPlanes.value - foundPlanes
  underlineOk.value = foundPlanes === totalPlanes.value && wrongPicks === 0
  if (underlineOk.value) {
    underlineFb.value = `🎉 Perfecte! Has subratllat totes les ${totalPlanes.value} paraules planes del text sense cap error.`
  } else {
    const parts = [`Has encertat ${foundPlanes} de ${totalPlanes.value} paraules planes`]
    if (missing > 0) parts.push(`te'n falten ${missing}`)
    if (wrongPicks > 0) parts.push(`${wrongPicks} no són planes (marcades en vermell)`)
    underlineFb.value = `❌ ${parts.join(' · ')}.`
  }
  syncState()
  maybeComplete()
}

function insertAccent(ch) {
  const key = activeKey.value || 'm1'
  const el = inputRefs.get(key)
  const current = String(accentInputs[key] || '')
  if (!el) {
    accentInputs[key] = current + ch
    onInputChange(key)
    return
  }
  const start = el.selectionStart ?? current.length
  const end = el.selectionEnd ?? current.length
  accentInputs[key] = current.slice(0, start) + ch + current.slice(end)
  onInputChange(key)
  el.focus()
  const pos = start + ch.length
  requestAnimationFrame(() => el.setSelectionRange(pos, pos))
}

function onInputChange(key) {
  delete accentStatus[key]
  accentFb.value = ''
  accentOk.value = false
  syncState()
}

function checkAccents() {
  let okCount = 0
  for (const item of ACCENT_ITEMS) {
    const given = normalizeExact(accentInputs[item.key])
    const expected = normalizeExact(item.expected)
    if (given === expected) {
      accentStatus[item.key] = 'ok'
      okCount += 1
    } else if (given && stripAccents(given) === stripAccents(expected)) {
      accentStatus[item.key] = 'accent'
    } else {
      accentStatus[item.key] = 'bad'
    }
  }
  accentOk.value = okCount === ACCENT_ITEMS.length
  accentFb.value = accentOk.value
    ? '🎉 Excel·lent! Totes 5 paraules planes estan ben accentuades (i ja apareixen accentuades al text!).'
    : `❌ Has encertat ${okCount} de ${ACCENT_ITEMS.length}. Recorda: a sempre oberta (à), u sempre tancada (ú), fòssil (ò) i fèrtil (è).`
  syncState()
  maybeComplete()
}

function maybeComplete() {
  if (!underlineOk.value || !accentOk.value) return
  const max = props.exercise?.maxScore || 5
  emit('complete', {
    _grade: {
      score: max,
      maxScore: max,
      feedback: '🎉 Text del Montseny completat: 14 paraules planes subratllades i 5 accents correctes!',
    },
  })
}
</script>

<style scoped>
.montseny-lab {
  display: grid;
  gap: 0.9rem;
}

.montseny-text-box {
  background: var(--bg-main);
  border: 1.5px solid var(--primary);
  border-radius: var(--radius-md);
  padding: 1.1rem 1.25rem;
  font-size: 1.05rem;
  line-height: 2.05;
  color: var(--text-main);
}

.montseny-word {
  display: inline;
  background: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  border-radius: 4px;
  padding: 0.08rem 0.22rem;
  margin: 0;
  font: inherit;
  color: inherit;
  cursor: pointer;
  transition: background 0.12s, border-color 0.12s, color 0.12s;
}

.montseny-word:hover {
  background: var(--primary-light);
}

.montseny-word.is-selected {
  background: rgba(2, 132, 199, 0.16);
  border-bottom: 3px solid var(--primary);
  font-weight: 800;
}

.montseny-word.is-ok {
  background: rgba(16, 185, 129, 0.2);
  border-bottom: 3px solid #10b981;
  color: #065f46;
}

.montseny-word.is-bad {
  background: rgba(239, 68, 68, 0.18);
  border-bottom: 3px solid #ef4444;
  color: #991b1b;
  text-decoration: line-through;
}

.montseny-word.is-accented-ok {
  color: #059669;
  font-weight: 900;
}

html.dark .montseny-word.is-ok,
body.dark-mode .montseny-word.is-ok {
  color: #6ee7b7;
}

html.dark .montseny-word.is-bad,
body.dark-mode .montseny-word.is-bad {
  color: #fca5a5;
}

.montseny-step-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
}

.montseny-accents-card {
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 1rem;
  background: var(--bg-main);
}

.montseny-sub-title {
  margin: 0 0 0.65rem;
  font-size: 0.95rem;
  font-weight: 800;
  color: var(--primary);
}

.fill-accent-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem;
  margin-bottom: 0.75rem;
}

.fill-accent-label {
  font-size: 0.76rem;
  font-weight: 800;
  color: var(--text-muted);
  margin-right: 0.2rem;
}

.fill-accent-key {
  border: 1px solid var(--border-color);
  background: var(--bg-card);
  color: var(--text-main);
  border-radius: var(--radius-sm);
  padding: 0.28rem 0.55rem;
  font-weight: 800;
  font-size: 0.88rem;
  cursor: pointer;
  font-family: inherit;
}

.fill-accent-key:hover {
  border-color: var(--primary);
  color: var(--primary);
}

.montseny-inputs-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 0.65rem;
}

.montseny-input-row {
  display: grid;
  gap: 0.3rem;
  padding: 0.6rem 0.75rem;
  border-radius: var(--radius-sm);
  border: 1.5px solid var(--border-color);
  background: var(--bg-card);
}

.montseny-input-row.row-ok {
  border-color: #10b981;
  background: rgba(16, 185, 129, 0.08);
}

.montseny-input-row.row-bad {
  border-color: #ef4444;
  background: rgba(239, 68, 68, 0.07);
}

.montseny-input-label {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.86rem;
  font-weight: 700;
}

.montseny-status {
  margin-left: auto;
  font-size: 0.7rem;
  font-weight: 800;
  text-transform: uppercase;
}

.montseny-status[data-ok='true'] {
  color: #059669;
}

.montseny-status[data-ok='false'] {
  color: #dc2626;
}
</style>

