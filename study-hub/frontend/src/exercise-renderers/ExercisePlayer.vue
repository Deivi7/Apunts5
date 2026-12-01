<template>
  <div class="vue-panel ex-player">
    <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 0.75rem; flex-wrap: wrap; margin-bottom: 0.75rem;">
      <div>
        <h3>{{ exercise.title }}</h3>
        <p v-if="exercise.instructions" class="panel-desc" style="margin-bottom: 0;">
          {{ exercise.instructions }}
        </p>
      </div>
      <div style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap;">
        <span v-if="hasSavedState" class="ex-saved-pill" title="Guardado en este navegador">💾 Guardado</span>
        <span class="ex-type-pill">{{ typeLabel }}</span>
        <button
          type="button"
          class="btn-clear-ex"
          title="Borrar resultados guardados de este ejercicio"
          @click="clearExerciseStorage"
        >
          🗑️ Borrar resultados
        </button>
      </div>
    </div>

    <component
      :is="renderer"
      :key="`${exercise.id}-${resetKey}`"
      :exercise="exercise"
      :model-value="answers"
      :grade-result="lastResult"
      @update:model-value="onAnswers"
      @submit="onSubmit"
      @complete="onComplete"
    />

    <div v-if="showCheckButton" class="exercise-actions">
      <button
        v-if="!lastResult"
        type="button"
        class="btn-check-answer"
        @click="onSubmit"
      >
        Comprobar
      </button>
      <button
        v-else
        type="button"
        class="btn-secondary-quiet"
        @click="onRetry"
      >
        Reintentar
      </button>
      <button
        type="button"
        class="btn-secondary-quiet"
        @click="clearExerciseStorage"
      >
        🗑️ Borrar resultados
      </button>
      <button v-if="hint" type="button" class="btn-secondary-quiet" @click="showHint = !showHint">Pista</button>
    </div>
    <div v-else-if="hint" class="exercise-actions">
      <button type="button" class="btn-secondary-quiet" @click="showHint = !showHint">Pista</button>
    </div>

    <p v-if="showHint && hint" class="feedback-msg" style="color: var(--accent-amber, #f59e0b);">💡 {{ hint }}</p>
    <p v-if="feedback" class="feedback-msg" :class="lastResult?.isCorrect ? 'feedback-ok' : 'feedback-bad'">
      {{ feedback }}
    </p>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { resolveRenderer } from './registry'
import { gradeExercise } from '@/grading/registry'
import { useLocalSessionStore } from '@/stores/localSession'
import { useSound } from '@/composables/useSound'

const TYPE_LABELS = {
  multiple_choice: 'Opción múltiple',
  true_false: 'Verdadero / Falso',
  fill_blank: 'Completar',
  matching: 'Emparejar',
  match_pairs: 'Emparejar',
  ordering: 'Ordenar',
  order_sequence: 'Ordenar',
  memory: 'Memoria',
  custom: 'Actividad',
}

const props = defineProps({
  exercise: { type: Object, required: true },
})

const emit = defineEmits(['graded', 'complete'])

const renderer = computed(() => resolveRenderer(props.exercise.type))
const typeLabel = computed(
  () => TYPE_LABELS[props.exercise.type] || props.exercise.content?.component || props.exercise.type,
)
const answers = ref({})
const feedback = ref('')
const lastResult = ref(null)
const showHint = ref(false)
const resetKey = ref(0)
const hint = computed(() => props.exercise.config?.hint || props.exercise.content?.hint || '')
const localSession = useLocalSessionStore()
const { play } = useSound()

const storageKey = computed(() => `study-hub:ex:${props.exercise.id}`)

const hasSavedState = computed(() => {
  if (lastResult.value || feedback.value) return true
  const a = answers.value
  return a && typeof a === 'object' && Object.keys(a).length > 0
})

function loadFromStorage() {
  if (typeof window === 'undefined' || !window.localStorage) return false
  try {
    const raw = window.localStorage.getItem(storageKey.value)
    if (!raw) return false
    const parsed = JSON.parse(raw)
    answers.value = parsed?.answers && typeof parsed.answers === 'object' ? parsed.answers : {}
    lastResult.value = parsed?.lastResult || null
    feedback.value = parsed?.feedback || ''
    return true
  } catch {
    return false
  }
}

function saveToStorage() {
  if (typeof window === 'undefined' || !window.localStorage) return
  try {
    const hasAnswers = answers.value && typeof answers.value === 'object' && Object.keys(answers.value).length > 0
    if (!hasAnswers && !lastResult.value && !feedback.value) {
      window.localStorage.removeItem(storageKey.value)
      return
    }
    window.localStorage.setItem(
      storageKey.value,
      JSON.stringify({
        answers: answers.value,
        lastResult: lastResult.value,
        feedback: feedback.value,
        updatedAt: Date.now(),
      }),
    )
  } catch {
    // ignore storage errors
  }
}

const showCheckButton = computed(() => {
  if (props.exercise.config?.hideCheck) return false
  if (props.exercise.type === 'memory') return false
  const custom = props.exercise.content?.component || props.exercise.config?.component
  if ([
    'AlphabetOrder', 'AlphaOrderLab', 'DragClassify', 'AgesDragLab', 'RomanWorkshopLab',
    'CategorySorterTimed', 'ContextSynonymLab', 'RomanDetectiveLab', 'FlashcardsSpeak', 'MentalSprint',
    'RomanConverter', 'CenturyCalculator', 'MultiplicationBoard', 'DivisionBoard',
    'PemdasGenerator', 'PracticeWorksheet', 'ProblemsLab', 'CoordinateClickMap',
    'RadarCaptureLab', 'CoordGridGenerator', 'MapPointsHub', 'ConstellationCanvas',
    'ContinentsOceansLab', 'WindRoseSpeak', 'TheoryTrueFalse',
    'ComicWorkshop', 'CircuitExplorer', 'SituationsLab', 'RaeSimulator', 'AbbreviationLab',
    'DictTypesLab', 'MasterQuiz', 'PunctuationSorter', 'PunctuationWorkshop',
    'EmailComposer', 'TimedChoiceLab', 'RomanClockLab', 'PrintableRomanSheet',
    'SyllableTonicaLab', 'SyllableSplitLab', 'GenderNumberLab', 'PillChoiceLab',
    'WordChipHuntLab', 'EmatInfiniteLab', 'PapInfiniteTrainer',
    'VerbLab', 'SpaceMissionLab',
    'AccentGenerator', 'AdjGenerator', 'PolisemiaFitxa', 'WordwallAccentLab',
    'MatesExamSimulacreLab', 'MontsenyPlanesLab',
  ].includes(custom)) {
    return false
  }
  return true
})

watch(
  () => props.exercise.id,
  () => {
    showHint.value = false
    if (!loadFromStorage()) {
      answers.value = {}
      feedback.value = ''
      lastResult.value = null
    }
  },
  { immediate: true },
)

function onAnswers(value) {
  answers.value = value
  if (lastResult.value && !lastResult.value.isCorrect) {
    lastResult.value = null
    feedback.value = ''
  }
  saveToStorage()
}

function applyGrade(graded) {
  lastResult.value = graded
  feedback.value = graded.feedback || `${Math.round(graded.score)}/${graded.maxScore}`
  localSession.setFeedback(feedback.value)
  if (graded.isCorrect) {
    play('correct')
    const xp = props.exercise.config?.xp || Math.round(graded.score)
    localSession.addXp(xp)
    localSession.markCompleted(props.exercise.id)
  } else {
    play('error')
    localSession.resetStreak()
  }
  saveToStorage()
  emit('graded', graded)
}

function onSubmit() {
  const graded = gradeExercise(props.exercise, answers.value)
  applyGrade(graded)
}

function onRetry() {
  clearExerciseStorage()
}

function clearExerciseStorage() {
  answers.value = {}
  feedback.value = ''
  lastResult.value = null
  showHint.value = false
  localSession.unmarkCompleted(props.exercise.id)
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.removeItem(storageKey.value)
      const prefix = `${storageKey.value}:`
      const toRemove = []
      for (let i = 0; i < window.localStorage.length; i++) {
        const k = window.localStorage.key(i)
        if (k && k.startsWith(prefix)) toRemove.push(k)
      }
      for (const k of toRemove) window.localStorage.removeItem(k)
    } catch {
      // ignore
    }
  }
  resetKey.value += 1
}

function onComplete(payload) {
  answers.value = { ...answers.value, ...payload }
  if (payload?._grade) {
    applyGrade({
      ...payload._grade,
      isCorrect: (payload._grade.score || 0) >= (payload._grade.maxScore || 1) * 0.99,
    })
  } else {
    onSubmit()
  }
  saveToStorage()
  emit('complete', payload)
}
</script>

<style scoped>
.ex-saved-pill {
  font-size: 0.72rem;
  font-weight: 800;
  padding: 0.2rem 0.55rem;
  border-radius: 999px;
  background: rgba(16, 185, 129, 0.14);
  color: #059669;
}
.btn-clear-ex {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.76rem;
  font-weight: 800;
  padding: 0.28rem 0.65rem;
  border-radius: 999px;
  border: 1px solid rgba(239, 68, 68, 0.35);
  background: rgba(239, 68, 68, 0.08);
  color: #dc2626;
  cursor: pointer;
  font-family: inherit;
  transition: background 0.15s, border-color 0.15s;
}
.btn-clear-ex:hover {
  background: rgba(239, 68, 68, 0.16);
  border-color: #dc2626;
}
</style>
