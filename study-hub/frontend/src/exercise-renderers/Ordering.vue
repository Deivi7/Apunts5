<template>
  <div class="ex-shell">
    <p class="match-hint">Arrastra las filas para ordenarlas (también puedes usar ↑ ↓).</p>
    <div class="dnd-list">
      <div
        v-for="(item, idx) in order"
        :key="item + '-' + idx"
        class="dnd-row"
        :class="[
          { dragging: dragIndex === idx, 'drag-over': overIndex === idx && dragIndex !== idx },
          rowStatusClass(idx),
        ]"
        draggable="true"
        @dragstart="onDragStart(idx, $event)"
        @dragover.prevent="onDragOver(idx)"
        @dragleave="onDragLeave(idx)"
        @drop.prevent="onDrop(idx)"
        @dragend="onDragEnd"
      >
        <span class="dnd-handle" aria-hidden="true">⠿</span>
        <span class="dnd-index">{{ idx + 1 }}</span>
        <span v-if="detailFor(idx)" class="ex-result-mark" aria-hidden="true">
          {{ detailFor(idx).ok ? '✅' : '❌' }}
        </span>
        <span class="dnd-label">{{ item }}</span>
        <button type="button" class="ex-btn" style="padding: 0.25rem 0.45rem;" :disabled="idx === 0" @click.stop="move(idx, -1)">↑</button>
        <button type="button" class="ex-btn" style="padding: 0.25rem 0.45rem;" :disabled="idx === order.length - 1" @click.stop="move(idx, 1)">↓</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  exercise: { type: Object, required: true },
  modelValue: { type: Object, default: () => ({}) },
  gradeResult: { type: Object, default: null },
})
const emit = defineEmits(['update:modelValue'])

const order = ref([])
const dragIndex = ref(-1)
const overIndex = ref(-1)

function detailFor(idx) {
  const list = Array.isArray(props.gradeResult?.details) ? props.gradeResult.details : []
  return list[idx] || null
}

function rowStatusClass(idx) {
  const d = detailFor(idx)
  if (!d) return ''
  return d.ok ? 'is-dnd-ok' : 'is-dnd-bad'
}

function initOrder() {
  const base = props.exercise.content?.items || props.exercise.content?.order || []
  if (Array.isArray(props.modelValue?.order) && props.modelValue.order.length === base.length) {
    order.value = [...props.modelValue.order]
    dragIndex.value = -1
    overIndex.value = -1
    return
  }
  const shuffled = [...base].sort(() => Math.random() - 0.5)
  if (base.length > 1 && shuffled.every((v, i) => v === base[i])) {
    ;[shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]]
  }
  order.value = shuffled
  emit('update:modelValue', { order: [...order.value] })
  dragIndex.value = -1
  overIndex.value = -1
}

watch(
  () => props.exercise.id,
  () => {
    initOrder()
  },
  { immediate: true },
)

watch(
  () => props.modelValue,
  (val) => {
    if ((!val || !val.order) && order.value.length) {
      emit('update:modelValue', { order: [...order.value] })
    }
  },
)

function commit(next) {
  order.value = next
  emit('update:modelValue', { order: [...next] })
}

function move(idx, dir) {
  const next = idx + dir
  if (next < 0 || next >= order.value.length) return
  const copy = [...order.value]
  ;[copy[idx], copy[next]] = [copy[next], copy[idx]]
  commit(copy)
}

function onDragStart(idx, event) {
  dragIndex.value = idx
  event.dataTransfer.effectAllowed = 'move'
  event.dataTransfer.setData('text/plain', String(idx))
}

function onDragOver(idx) {
  overIndex.value = idx
}

function onDragLeave(idx) {
  if (overIndex.value === idx) overIndex.value = -1
}

function onDrop(idx) {
  const from = dragIndex.value
  if (from < 0 || from === idx) return
  const copy = [...order.value]
  const [item] = copy.splice(from, 1)
  copy.splice(idx, 0, item)
  commit(copy)
  dragIndex.value = -1
  overIndex.value = -1
}

function onDragEnd() {
  dragIndex.value = -1
  overIndex.value = -1
}
</script>
