<template>
  <div class="ex-shell">
    <p class="match-hint">
      Arrastra cada etiqueta hasta su pareja (o haz clic en una etiqueta del banco y luego en su hueco).
    </p>

    <div class="match-grid">
      <div v-for="pair in pairs" :key="pair.left" class="match-row">
        <div class="match-left" :class="rowStatusClass(pair.left)">
          <span v-if="detailFor(pair.left)" class="ex-result-mark" aria-hidden="true">
            {{ detailFor(pair.left).ok ? '✅' : '❌' }}
          </span>
          <span>{{ pair.left }}</span>
        </div>
        <div
          class="match-drop"
          :class="[
            {
              'drag-over': overLeft === pair.left,
              filled: !!model[pair.left],
              'can-place': !!selectedRight && !model[pair.left],
            },
            rowStatusClass(pair.left),
          ]"
          @dragover.prevent="overLeft = pair.left"
          @dragleave="overLeft = overLeft === pair.left ? '' : overLeft"
          @drop.prevent="dropOn(pair.left)"
          @click="placeSelectedOn(pair.left)"
        >
          <button
            v-if="model[pair.left]"
            type="button"
            class="match-chip in-slot"
            :class="rowStatusClass(pair.left)"
            draggable="true"
            @dragstart="startDrag(model[pair.left], pair.left, $event)"
            @click.stop="clear(pair.left)"
          >
            <span>{{ model[pair.left] }}</span>
            <span aria-hidden="true">✕</span>
          </button>
          <span v-else class="match-hint" style="padding-left: 0.5rem;">
            {{ selectedRight ? 'Haz clic aquí para colocar' : 'Suelta aquí' }}
          </span>
        </div>
      </div>
    </div>

    <div
      class="match-pool"
      @dragover.prevent
      @drop.prevent="dropOnPool"
    >
      <span class="match-hint" style="width: 100%;">Banco de respuestas</span>
      <button
        v-for="right in availableRights"
        :key="right"
        type="button"
        class="match-chip"
        :class="{ dragging: dragging === right, 'is-selected': selectedRight === right }"
        draggable="true"
        @dragstart="startDrag(right, null, $event)"
        @dragend="dragging = ''"
        @click="toggleSelect(right)"
      >
        {{ right }}
      </button>
      <span v-if="!availableRights.length" class="match-hint">Todas las etiquetas están colocadas.</span>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  exercise: { type: Object, required: true },
  modelValue: { type: Object, default: () => ({}) },
  gradeResult: { type: Object, default: null },
})
const emit = defineEmits(['update:modelValue'])

const pairs = computed(() => props.exercise.content?.pairs || [])
const model = computed(() => props.modelValue || {})
const rights = computed(() => {
  const list = pairs.value.map((p) => p.right)
  // shuffle estable por ejercicio
  return [...list].sort((a, b) => String(a).localeCompare(String(b)))
})

const detailMap = computed(() => {
  const map = new Map()
  const list = Array.isArray(props.gradeResult?.details) ? props.gradeResult.details : []
  for (const d of list) {
    map.set(d.left, d)
  }
  return map
})

function detailFor(leftKey) {
  return detailMap.value.get(leftKey) || null
}

function rowStatusClass(leftKey) {
  const d = detailFor(leftKey)
  if (!d) return ''
  return d.ok ? 'is-match-ok' : 'is-match-bad'
}

const used = computed(() => new Set(Object.values(model.value).filter(Boolean)))
const availableRights = computed(() => rights.value.filter((r) => !used.value.has(r)))

const dragging = ref('')
const selectedRight = ref('')
const fromLeft = ref('')
const overLeft = ref('')

function toggleSelect(right) {
  selectedRight.value = selectedRight.value === right ? '' : right
}

function startDrag(right, leftKey, event) {
  dragging.value = right
  selectedRight.value = ''
  fromLeft.value = leftKey || ''
  event.dataTransfer.effectAllowed = 'move'
  event.dataTransfer.setData('text/plain', right)
}

function dropOn(leftKey) {
  const value = dragging.value || selectedRight.value
  if (!value) return
  const next = { ...model.value }
  // Liberar si venía de otro hueco
  if (fromLeft.value && next[fromLeft.value] === value) {
    delete next[fromLeft.value]
  }
  // Si el destino tenía algo, vuelve al banco automáticamente
  next[leftKey] = value
  emit('update:modelValue', next)
  dragging.value = ''
  selectedRight.value = ''
  fromLeft.value = ''
  overLeft.value = ''
}

function placeSelectedOn(leftKey) {
  if (!selectedRight.value) return
  dropOn(leftKey)
}

function dropOnPool() {
  if (!dragging.value || !fromLeft.value) {
    dragging.value = ''
    fromLeft.value = ''
    return
  }
  const next = { ...model.value }
  if (next[fromLeft.value] === dragging.value) delete next[fromLeft.value]
  emit('update:modelValue', next)
  dragging.value = ''
  fromLeft.value = ''
}

function clear(leftKey) {
  const next = { ...model.value }
  delete next[leftKey]
  emit('update:modelValue', next)
}
</script>
