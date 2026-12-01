<template>
  <div class="ex-shell fill-blank-lab" :class="[`cols-${columns}`, { compact }]">
    <p v-if="showHint" class="match-hint fill-blank-hint">
      {{ hintText }}
    </p>
    <div v-if="accentKeys.length" class="fill-accent-bar" aria-label="Teclat d'accents">
      <span class="fill-accent-label">Teclat d'accents:</span>
      <button
        v-for="ch in accentKeys"
        :key="ch"
        type="button"
        class="fill-accent-key"
        @mousedown.prevent
        @click="insertAccent(ch)"
      >
        {{ ch === '·' ? '· (l·l)' : ch }}
      </button>
    </div>
    <div class="fill-blank-grid" :style="gridStyle">
      <label
        v-for="(blank, idx) in blanks"
        :key="blank.id || idx"
        class="ex-block fill-blank-row"
        :class="rowClass(blank.id || idx)"
      >
        <span class="ex-prompt fill-blank-prompt">
          <span class="fill-blank-num">{{ idx + 1 }}.</span>
          <template v-if="blank.badge">
            <span class="fill-blank-badge">{{ blank.badge }}</span>
          </template>
          <span class="fill-blank-q">{{ blankPrompt(blank) }}</span>
          <template v-if="blank.sub">
            <span class="fill-blank-sub">{{ blank.sub }}</span>
          </template>
          <span
            v-if="statusOf(blank.id || idx)"
            class="fill-status"
            :data-ok="statusOf(blank.id || idx).ok"
          >
            {{ statusOf(blank.id || idx).label }}
          </span>
        </span>
        <input
          :ref="(el) => setInputRef(blank.id || idx, el)"
          class="input-hub fill-blank-input"
          :class="{
            'is-ok': statusOf(blank.id || idx)?.ok === true,
            'is-bad': statusOf(blank.id || idx)?.ok === false,
          }"
          :value="model[blank.id || idx] || ''"
          :placeholder="blank.placeholder || '…'"
          autocomplete="off"
          @focus="activeBlankId = blank.id || idx"
          @input="set(blank.id || idx, $event.target.value)"
        >
      </label>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const DEFAULT_ACCENT_KEYS = ['à', 'è', 'é', 'í', 'ò', 'ó', 'ú', 'ï', 'ü', 'ç', '·']

const props = defineProps({
  exercise: { type: Object, required: true },
  modelValue: { type: Object, default: () => ({}) },
  gradeResult: { type: Object, default: null },
})
const emit = defineEmits(['update:modelValue'])

const blanks = computed(() => props.exercise.content?.blanks || [])
const model = computed(() => props.modelValue || {})
const details = computed(() => props.gradeResult?.details?.blanks || {})

const accentKeys = computed(() => {
  const custom = props.exercise.config?.accentKeyboard || props.exercise.content?.accentKeyboard
  if (Array.isArray(custom)) return custom
  if (custom === true || props.exercise.config?.exactAccents || props.exercise.content?.exactAccents) {
    return DEFAULT_ACCENT_KEYS
  }
  return []
})

const inputRefs = new Map()
const activeBlankId = ref(null)

function setInputRef(id, el) {
  if (el) inputRefs.set(id, el)
  else inputRefs.delete(id)
}

function insertAccent(ch) {
  const fallbackId = blanks.value[0]?.id ?? 0
  const id = activeBlankId.value ?? fallbackId
  const el = inputRefs.get(id)
  const current = String(model.value[id] || '')
  if (!el) {
    set(id, current + ch)
    return
  }
  const start = el.selectionStart ?? current.length
  const end = el.selectionEnd ?? current.length
  const next = current.slice(0, start) + ch + current.slice(end)
  set(id, next)
  el.focus()
  const pos = start + ch.length
  requestAnimationFrame(() => el.setSelectionRange(pos, pos))
}

/** 1–4 columnas (content.columns | config.columns). */
const columns = computed(() => {
  const raw = props.exercise.content?.columns ?? props.exercise.config?.columns ?? 1
  const n = Number(raw)
  if (!Number.isFinite(n) || n < 1) return 1
  return Math.min(4, Math.floor(n))
})

const compact = computed(() => {
  if (props.exercise.content?.compact != null) return !!props.exercise.content.compact
  if (props.exercise.config?.compact != null) return !!props.exercise.config.compact
  return columns.value > 1 || blanks.value.length >= 6
})

const showHint = computed(() => {
  if (props.exercise.content?.hideHint) return false
  if (props.exercise.config?.hideHint) return false
  return !compact.value
})

const hintText = computed(() => {
  return (
    props.exercise.content?.hint
    || props.exercise.config?.hint
    || 'Pulsa Comprobar cuando quieras. Los huecos vacíos cuentan como incorrectos.'
  )
})

const gridStyle = computed(() => ({
  gridTemplateColumns: `repeat(${columns.value}, minmax(0, 1fr))`,
}))

function blankPrompt(blank) {
  if (blank.prompt) return blank.prompt
  const before = (blank.before || '').trim()
  const after = (blank.after || '').trim()
  if (before && after) return `${before} _____ ${after}`
  if (before) return before
  if (after) return `_____ ${after}`
  return ''
}

function set(id, value) {
  emit('update:modelValue', { ...model.value, [id]: value })
}

function statusOf(id) {
  return details.value[id] || null
}

function rowClass(id) {
  const s = statusOf(id)
  if (!s) return ''
  return s.ok ? 'row-ok' : 'row-bad'
}
</script>

<style scoped>
.fill-blank-hint {
  margin-top: 0;
  margin-bottom: 0.75rem;
}

.fill-accent-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem;
  margin-bottom: 0.25rem;
}

.fill-accent-label {
  font-size: 0.76rem;
  font-weight: 800;
  color: var(--text-muted);
  margin-right: 0.25rem;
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
  transition: border-color 0.15s, color 0.15s;
}

.fill-accent-key:hover {
  border-color: var(--primary);
  color: var(--primary);
}

.fill-blank-grid {
  display: grid;
  gap: 0.65rem 0.85rem;
  align-items: start;
}

.fill-blank-row {
  display: grid;
  gap: 0.35rem;
  margin: 0;
  min-width: 0;
}

.fill-blank-prompt {
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.35rem 0.45rem;
  font-size: 0.9rem;
  line-height: 1.35;
}

.fill-blank-num {
  font-weight: 800;
  color: var(--text-muted);
  flex-shrink: 0;
}

.fill-blank-badge {
  display: inline-block;
  padding: 0.14rem 0.48rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 800;
  background: color-mix(in srgb, var(--accent-primary, #4f46e5) 14%, var(--bg-card));
  color: var(--accent-primary, #4f46e5);
  border: 1px solid color-mix(in srgb, var(--accent-primary, #4f46e5) 35%, transparent);
  flex-shrink: 0;
}

.fill-blank-q {
  flex: 1 1 auto;
  min-width: 0;
  font-weight: 600;
}

.fill-blank-sub {
  flex: 1 1 100%;
  font-size: 0.77rem;
  color: var(--text-muted);
  margin-top: -0.1rem;
}

.fill-blank-input {
  width: 100%;
  min-width: 0;
}

.compact .fill-blank-prompt {
  font-size: 0.84rem;
}

.compact .fill-blank-input {
  padding: 0.4rem 0.55rem;
  font-size: 0.92rem;
}

.fill-blank-row.row-ok .input-hub,
.input-hub.is-ok {
  border-color: var(--accent-green, #10b981);
  background: color-mix(in srgb, var(--accent-green, #10b981) 8%, var(--bg-card));
}
.fill-blank-row.row-bad .input-hub,
.input-hub.is-bad {
  border-color: var(--accent-red, #ef4444);
  background: color-mix(in srgb, var(--accent-red, #ef4444) 8%, var(--bg-card));
}
.fill-status {
  font-size: 0.68rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  margin-left: auto;
}
.fill-status[data-ok='true'] { color: var(--accent-green, #059669); }
.fill-status[data-ok='false'] { color: var(--accent-red, #dc2626); }

@media (max-width: 720px) {
  .cols-3 .fill-blank-grid,
  .cols-4 .fill-blank-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  }
}

@media (max-width: 480px) {
  .fill-blank-grid {
    grid-template-columns: 1fr !important;
  }
}
</style>
