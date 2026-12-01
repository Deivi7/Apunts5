<template>
  <div class="classify-layout">
    <div class="ww-toolbar">
      <button
        v-for="lvl in levels"
        :key="lvl"
        type="button"
        class="mode-pill"
        :class="{ on: activeLevel === lvl }"
        @click="setLevel(lvl)"
      >
        Nivell {{ lvl }} ({{ levelCounts[lvl] }} paraules)
      </button>
      <button type="button" class="ex-btn" @click="reset">🔄 Reiniciar</button>
    </div>

    <p class="match-hint">
      Arrossega cada paraula a la columna correcta (aguda, plana o esdrúixola). També pots clicar la fitxa i després la zona.
    </p>

    <div class="classify-pool" @dragover.prevent @drop.prevent="dropTo('pool')">
      <button
        v-for="item in poolItems"
        :key="item.id"
        type="button"
        class="classify-token"
        :class="{ dragging: draggingId === item.id, 'is-selected': selectedId === item.id }"
        draggable="true"
        @dragstart="startDrag(item.id, $event)"
        @dragend="draggingId = ''"
        @click="selectedId = selectedId === item.id ? '' : item.id"
      >
        {{ item.label }}
      </button>
      <span v-if="!poolItems.length" class="match-hint">Totes les paraules estan classificades.</span>
    </div>

    <div class="classify-zones">
      <div
        v-for="zone in zones"
        :key="zone.id"
        class="classify-zone"
        :class="{ 'drag-over': overZone === zone.id }"
        @dragover.prevent="overZone = zone.id"
        @dragleave="overZone = overZone === zone.id ? '' : overZone"
        @drop.prevent="dropTo(zone.id)"
        @click="placeSelected(zone.id)"
      >
        <div class="classify-zone-head" :style="zoneHeadStyle(zone)">{{ zone.title }}</div>
        <div class="classify-zone-body">
          <button
            v-for="item in itemsIn(zone.id)"
            :key="item.id"
            type="button"
            class="classify-token"
            :class="{
              'is-selected': selectedId === item.id,
              'is-token-ok': checkedMap[item.id] === 'ok',
              'is-token-bad': checkedMap[item.id] === 'bad',
            }"
            draggable="true"
            @dragstart="startDrag(item.id, $event)"
            @dragend="draggingId = ''"
            @click.stop="selectedId = selectedId === item.id ? '' : item.id"
          >
            <span v-if="checkedMap[item.id]" style="margin-right: 0.2rem;">{{ checkedMap[item.id] === 'ok' ? '✅' : '❌' }}</span>
            {{ item.label }}
          </button>
        </div>
      </div>
    </div>

    <p v-if="scoreLabel" class="accent-gen-meta">{{ scoreLabel }}</p>
    <p v-if="feedback" class="feedback-msg" :class="feedbackOk ? 'feedback-ok' : 'feedback-bad'">{{ feedback }}</p>
    <div v-if="wrongHints.length" class="ww-hints-box">
      <strong>💡 Pista de síl·labes en català (revisa aquestes paraules):</strong>
      <ul>
        <li v-for="w in wrongHints" :key="w.id">
          <strong>{{ w.label }}</strong> → <code>{{ w.syl }}</code>
        </li>
      </ul>
    </div>

    <button type="button" class="ex-btn ex-btn-primary" style="width: fit-content;" @click="check">
      Comprova la classificació
    </button>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { ACCENT_WORDWALL_ZONES, WORDWALL_LEVELS, shuffle } from '@/modules/catala/tema2Data.js'

const props = defineProps({ exercise: Object, modelValue: Object })
const emit = defineEmits(['update:modelValue', 'complete'])

const levels = computed(() => props.exercise?.content?.levels || [1, 2])
const zones = computed(() => props.exercise?.content?.zones || ACCENT_WORDWALL_ZONES)
const levelCounts = computed(() => ({
  1: (WORDWALL_LEVELS[1] || []).length,
  2: (WORDWALL_LEVELS[2] || []).length,
}))

const activeLevel = ref(props.modelValue?.level || levels.value[0] || 1)
const items = computed(() => {
  const fromContent = props.exercise?.content?.items
  if (fromContent?.length) return fromContent
  return WORDWALL_LEVELS[activeLevel.value] || []
})

const placement = ref({})
const checkedMap = ref({})
const poolOrder = ref([])
const draggingId = ref('')
const selectedId = ref('')
const overZone = ref('')
const feedback = ref('')
const feedbackOk = ref(false)
const scoreLabel = ref('')

function initPlacement(forceReset = false) {
  poolOrder.value = shuffle(items.value.map((it) => it.id))
  const saved = !forceReset && props.modelValue?.level === activeLevel.value
    ? props.modelValue?.placement
    : null
  const next = {}
  items.value.forEach((it) => {
    next[it.id] = saved && saved[it.id] ? saved[it.id] : 'pool'
  })
  placement.value = next
  checkedMap.value = !forceReset && props.modelValue?.level === activeLevel.value && props.modelValue?.checkedMap
    ? { ...props.modelValue.checkedMap }
    : {}
  feedback.value = !forceReset && props.modelValue?.level === activeLevel.value ? (props.modelValue?.feedback || '') : ''
  feedbackOk.value = !forceReset && props.modelValue?.level === activeLevel.value ? Boolean(props.modelValue?.feedbackOk) : false
  scoreLabel.value = !forceReset && props.modelValue?.level === activeLevel.value ? (props.modelValue?.scoreLabel || '') : ''
  if (forceReset || !saved) {
    emit('update:modelValue', { level: activeLevel.value, placement: { ...next } })
  }
}

watch(
  () => [props.exercise?.id, activeLevel.value],
  () => initPlacement(false),
  { immediate: true },
)

const poolItems = computed(() => {
  const inPool = items.value.filter((it) => placement.value[it.id] === 'pool')
  const rank = new Map(poolOrder.value.map((id, i) => [id, i]))
  return [...inPool].sort((a, b) => (rank.get(a.id) ?? 0) - (rank.get(b.id) ?? 0))
})

const wrongHints = computed(() =>
  items.value.filter((it) => checkedMap.value[it.id] === 'bad' && it.syl),
)

function itemsIn(zoneId) {
  return items.value.filter((it) => placement.value[it.id] === zoneId)
}

function zoneHeadStyle(zone) {
  if (!zone.color) return {}
  return {
    background: `color-mix(in srgb, ${zone.color} 16%, transparent)`,
    color: zone.color,
    borderBottomColor: zone.color,
  }
}

function setLevel(lvl) {
  activeLevel.value = lvl
}

function reset() {
  initPlacement(true)
}

function startDrag(id, event) {
  draggingId.value = id
  selectedId.value = id
  event.dataTransfer.effectAllowed = 'move'
  event.dataTransfer.setData('text/plain', id)
}

function dropTo(zoneId) {
  const id = draggingId.value || selectedId.value
  if (!id) return
  placement.value = { ...placement.value, [id]: zoneId }
  const nextChecked = { ...checkedMap.value }
  delete nextChecked[id]
  checkedMap.value = nextChecked
  emit('update:modelValue', {
    level: activeLevel.value,
    placement: { ...placement.value },
    checkedMap: nextChecked,
  })
  draggingId.value = ''
  selectedId.value = ''
  overZone.value = ''
}

function placeSelected(zoneId) {
  if (!selectedId.value) return
  dropTo(zoneId)
}

function check() {
  let correct = 0
  const list = items.value
  const nextChecked = {}
  list.forEach((it) => {
    if (placement.value[it.id] === it.zone) {
      correct += 1
      nextChecked[it.id] = 'ok'
    } else if (placement.value[it.id] && placement.value[it.id] !== 'pool') {
      nextChecked[it.id] = 'bad'
    }
  })
  checkedMap.value = nextChecked
  scoreLabel.value = `${correct} / ${list.length} correctes`
  feedbackOk.value = correct === list.length
  feedback.value = feedbackOk.value
    ? `🏆 Excel·lent! Has completat les ${list.length} paraules del nivell ${activeLevel.value}.`
    : `Tens ${correct} encertades de ${list.length}. Revisa les fitxes marcades en vermell (❌) o que encara queden al banc.`

  const maxScore = props.exercise?.maxScore || list.length
  const score = Math.round((correct / list.length) * maxScore)
  emit('complete', {
    level: activeLevel.value,
    placement: { ...placement.value },
    checkedMap: nextChecked,
    feedback: feedback.value,
    feedbackOk: feedbackOk.value,
    scoreLabel: scoreLabel.value,
    _grade: {
      score,
      maxScore,
      feedback: feedback.value,
    },
  })
}
</script>

<style scoped>
.ww-toolbar { display: flex; flex-wrap: wrap; gap: 0.4rem; align-items: center; margin-bottom: 0.25rem; }
.mode-pill {
  border: 1px solid var(--border-color);
  background: var(--bg-card);
  border-radius: 999px;
  padding: 0.28rem 0.65rem;
  font-weight: 800;
  font-size: 0.78rem;
  cursor: pointer;
  font-family: inherit;
}
.mode-pill.on { background: var(--primary); color: #fff; border-color: var(--primary); }
.accent-gen-meta { font-size: 0.9rem; font-weight: 800; color: var(--primary); margin: 0; }
.ww-hints-box {
  background: rgba(245, 158, 11, 0.1);
  border: 1px solid rgba(245, 158, 11, 0.35);
  border-radius: var(--radius-md);
  padding: 0.7rem 0.95rem;
  font-size: 0.84rem;
}
.ww-hints-box ul {
  margin: 0.4rem 0 0;
  padding-left: 1.2rem;
  display: grid;
  gap: 0.2rem;
}
</style>
