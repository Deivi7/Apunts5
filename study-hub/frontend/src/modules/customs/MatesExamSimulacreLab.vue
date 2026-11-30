<template>
  <div class="mates-exam-sim">
    <!-- PANELL DE SEGUIMENT GLOBAL I PER APARTATS -->
    <div class="sim-dashboard">
      <div class="sim-dash-top">
        <div>
          <span class="sim-badge">🏆 Simulacre Complet per Apartats (90 exercicis)</span>
          <h3 class="sim-title">Panell de Seguiment de l'Examen de Matemàtiques</h3>
          <p class="sim-sub">
            Resol tots els apartats seguits. Pots comprovar pregunta per pregunta, apartat per apartat o tot l'examen de cop, i filtrar els errors per repassar-los.
          </p>
        </div>
        <div class="sim-grade-box">
          <div class="sim-grade-num">{{ gradeOut10 }}<span>/10</span></div>
          <div class="sim-grade-label">Nota actual ({{ stats.correct }}/{{ stats.total }})</div>
        </div>
      </div>

      <!-- Comptadors globals -->
      <div class="sim-kpis">
        <div class="sim-kpi kpi-ok">
          <span class="kpi-num">✅ {{ stats.correct }}</span>
          <span class="kpi-txt">Correctes</span>
        </div>
        <div class="sim-kpi kpi-bad">
          <span class="kpi-num">❌ {{ stats.wrong }}</span>
          <span class="kpi-txt">Amb error</span>
        </div>
        <div class="sim-kpi kpi-pend">
          <span class="kpi-num">⏳ {{ stats.pending }}</span>
          <span class="kpi-txt">Pendents</span>
        </div>
        <div class="sim-kpi kpi-pct">
          <span class="kpi-num">📊 {{ stats.answeredPct }}%</span>
          <span class="kpi-txt">Completat</span>
        </div>
      </div>

      <!-- Taula de seguiment per apartats -->
      <div class="sim-sections-tracker">
        <div
          v-for="sec in sectionStats"
          :key="sec.id"
          class="sim-sec-pill"
          :class="{
            'is-complete-ok': sec.correct === sec.total,
            'has-errors': sec.wrong > 0,
          }"
          @click="scrollToSection(sec.id)"
        >
          <div class="sim-sec-pill-title">{{ sec.icon }} {{ sec.shortTitle }}</div>
          <div class="sim-sec-pill-counts">
            <span class="cnt-ok" title="Correctes">✅ {{ sec.correct }}</span>
            <span class="cnt-bad" title="Incorrectes">❌ {{ sec.wrong }}</span>
            <span class="cnt-pend" title="Pendents">⏳ {{ sec.pending }}</span>
          </div>
        </div>
      </div>

      <!-- Filtres i accions ràpides -->
      <div class="sim-toolbar">
        <div class="sim-filters">
          <button
            type="button"
            class="sim-filter-btn"
            :class="{ active: filterMode === 'all' }"
            @click="filterMode = 'all'"
          >
            📋 Tots ({{ stats.total }})
          </button>
          <button
            type="button"
            class="sim-filter-btn"
            :class="{ active: filterMode === 'wrong' }"
            @click="filterMode = 'wrong'"
          >
            ❌ Només errors ({{ stats.wrong }})
          </button>
          <button
            type="button"
            class="sim-filter-btn"
            :class="{ active: filterMode === 'pending' }"
            @click="filterMode = 'pending'"
          >
            ⏳ Pendents ({{ stats.pending }})
          </button>
          <button
            type="button"
            class="sim-filter-btn"
            :class="{ active: filterMode === 'correct' }"
            @click="filterMode = 'correct'"
          >
            ✅ Correctes ({{ stats.correct }})
          </button>
        </div>

        <div class="sim-actions">
          <button type="button" class="btn-check-answer" @click="checkAllExam">
            ✔️ Comprovar tot el simulacre
          </button>
          <button type="button" class="btn-secondary-quiet" @click="resetAllExam">
            🗑️ Esborrar tots els resultats
          </button>
        </div>
      </div>
    </div>

    <!-- LLISTA D'APARTATS SEGUITS -->
    <div
      v-for="sec in visibleSections"
      :key="sec.id"
      :id="`sim-sec-${sec.id}`"
      class="sim-section-card"
    >
      <div class="sim-section-header">
        <div>
          <span class="sim-section-tag">{{ sec.tag }}</span>
          <h4 class="sim-section-title">{{ sec.icon }} {{ sec.title }}</h4>
          <p class="sim-section-desc">{{ sec.description }}</p>
        </div>
        <div class="sim-section-right">
          <div class="sim-section-score">
            <span class="cnt-ok">✅ {{ getSectionStat(sec.id).correct }}</span>
            <span class="cnt-bad">❌ {{ getSectionStat(sec.id).wrong }}</span>
            <span class="cnt-pend">⏳ {{ getSectionStat(sec.id).pending }}</span>
          </div>
          <button type="button" class="btn-check-answer btn-sm" @click="checkSection(sec.id)">
            ✔️ Comprovar apartat
          </button>
          <button type="button" class="btn-secondary-quiet btn-sm" @click="clearSection(sec.id)">
            🗑️ Esborrar apartat
          </button>
        </div>
      </div>

      <!-- Context visual de l'apartat (si en té) -->
      <div v-if="sec.contextHtml" class="sim-context-box" v-html="sec.contextHtml" />

      <!-- Preguntes de l'apartat -->
      <div class="sim-items-grid">
        <div
          v-for="(item, idx) in sec.filteredItems"
          :key="item.id"
          class="sim-item-card"
          :class="{
            'is-ok': statusMap[item.id] === 'correct',
            'is-bad': statusMap[item.id] === 'wrong',
          }"
        >
          <div class="sim-item-top">
            <span class="sim-item-num">#{{ idx + 1 }}</span>
            <span class="sim-item-prompt">{{ item.prompt }}</span>
            <span v-if="statusMap[item.id] === 'correct'" class="sim-status-pill ok">✅ Correcte</span>
            <span v-else-if="statusMap[item.id] === 'wrong'" class="sim-status-pill bad">❌ Revisa</span>
            <span v-else class="sim-status-pill pend">⏳ Pendent</span>
          </div>

          <!-- Tipus Opcions (choice) -->
          <div v-if="item.kind === 'choice'" class="sim-choice-list">
            <button
              v-for="opt in item.options"
              :key="opt"
              type="button"
              class="sim-choice-btn"
              :class="{
                selected: answers[item.id] === opt,
                'correct-opt': statusMap[item.id] === 'correct' && answers[item.id] === opt,
                'wrong-opt': statusMap[item.id] === 'wrong' && answers[item.id] === opt,
              }"
              :disabled="statusMap[item.id] === 'correct'"
              @click="selectChoice(item, opt)"
            >
              {{ opt }}
            </button>
          </div>

          <!-- Tipus Text / Número (input) -->
          <div v-else class="sim-input-row">
            <input
              v-model="answers[item.id]"
              type="text"
              class="input-hub sim-input"
              :placeholder="item.placeholder || 'Escriu la resposta…'"
              :disabled="statusMap[item.id] === 'correct'"
              @keyup.enter="checkSingleItem(item)"
            />
            <span v-if="item.unit" class="sim-unit">{{ item.unit }}</span>
            <button
              type="button"
              class="btn-check-answer btn-sm"
              :disabled="statusMap[item.id] === 'correct'"
              @click="checkSingleItem(item)"
            >
              Comprovar
            </button>
            <button
              v-if="statusMap[item.id] === 'wrong'"
              type="button"
              class="btn-secondary-quiet btn-sm"
              @click="retrySingleItem(item)"
            >
              Reintentar
            </button>
          </div>

          <div v-if="statusMap[item.id] === 'wrong'" class="sim-feedback-bad">
            ❌ Resposta incorrecta. Torna-ho a calcular i prem «Comprovar».
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref, watch } from 'vue'

const props = defineProps({
  exercise: { type: Object, default: () => ({}) },
  modelValue: { type: Object, default: () => ({}) },
  gradeResult: { type: Object, default: null },
})
const emit = defineEmits(['update:modelValue', 'complete'])

const SECTIONS = [
  {
    id: 'enters',
    tag: 'Apartat 1',
    icon: '🤿',
    shortTitle: '1. Nombres Enters',
    title: 'Apartat 1: Càlcul i Problemes amb Nombres Enters (Positius i Negatius)',
    description: 'Desplaçaments sota el nivell del mar (0 m), sumes i restes amb nombres negatius i comparació d’expressions.',
    items: [
      { id: 's1_1', kind: 'input', prompt: 'En Joan busseja a -20 metres i baixa 5 metres més. A quina ubicació es troba ara?', unit: 'm', accept: ['-25', '-25 m', '-25m', '-25 metres'] },
      { id: 's1_2', kind: 'input', prompt: 'En Joan és a -10 metres sota el mar i puja 5 metres. A quina ubicació es troba ara?', unit: 'm', accept: ['-5', '-5 m', '-5m', '-5 metres'] },
      { id: 's1_3', kind: 'input', prompt: 'En Joan és a -15 metres sota el mar i baixa 10 metres més. A quina ubicació es troba ara?', unit: 'm', accept: ['-25', '-25 m', '-25m', '-25 metres'] },
      { id: 's1_4', kind: 'input', prompt: 'En Joan és a -25 metres sota el mar i puja 20 metres. A quina ubicació es troba ara?', unit: 'm', accept: ['-5', '-5 m', '-5m', '-5 metres'] },
      { id: 's1_5', kind: 'input', prompt: 'Calcula sense calculadora: (-7) + 4 =', accept: ['-3'] },
      { id: 's1_6', kind: 'input', prompt: 'Calcula sense calculadora: 4 - 6 =', accept: ['-2'] },
      { id: 's1_7', kind: 'input', prompt: 'Calcula sense calculadora: (-7) - 8 =', accept: ['-15'] },
      { id: 's1_8', kind: 'input', prompt: 'Calcula sense calculadora: 30 - 35 =', accept: ['-5'] },
      { id: 's1_9', kind: 'input', prompt: 'Calcula sense calculadora: 10 - 12 =', accept: ['-2'] },
      { id: 's1_10', kind: 'input', prompt: 'Calcula sense calculadora: (-6) + 5 =', accept: ['-1'] },
      { id: 's1_11', kind: 'input', prompt: 'Calcula sense calculadora: 6 - 9 =', accept: ['-3'] },
      { id: 's1_12', kind: 'input', prompt: 'Calcula sense calculadora: (-25) + 25 =', accept: ['0'] },
      { id: 's1_13', kind: 'choice', prompt: 'Compara les dues operacions:  9 - 12   i   (-12) + 9', options: ['= (Són iguals)', '≠ (Són diferents)'], correct: '= (Són iguals)' },
      { id: 's1_14', kind: 'choice', prompt: 'Compara les dues operacions:  (-2) + 5   i   (-5) - 2', options: ['= (Són iguals)', '≠ (Són diferents)'], correct: '≠ (Són diferents)' },
    ],
  },
  {
    id: 'quadrants',
    tag: 'Apartat 2',
    icon: '🧭',
    shortTitle: '2. Els 4 Quadrants',
    title: 'Apartat 2: Situació de Punts en els Quatre Quadrants del Pla de Coordenades',
    description: 'Observa el pla de coordenades següent (eix horitzontal X i eix vertical Y) i respon les preguntes.',
    contextHtml: `
      <div style="display:flex;justify-content:center;background:#fff;border:1px solid #cbd5e1;border-radius:10px;padding:0.85rem;overflow-x:auto;">
        <svg viewBox="0 0 460 460" width="400" height="400" style="max-width:100%;height:auto;font-family:'Outfit',sans-serif;">
          <defs>
            <pattern id="simGrid26" width="26" height="26" patternUnits="userSpaceOnUse" x="22" y="22">
              <path d="M 26 0 L 0 0 0 26" fill="none" stroke="#e2e8f0" stroke-width="1" />
            </pattern>
          </defs>
          <rect x="48" y="48" width="364" height="364" fill="url(#simGrid26)" stroke="#cbd5e1" stroke-width="1.5" />
          <line x1="48" y1="230" x2="412" y2="230" stroke="#334155" stroke-width="2" />
          <line x1="230" y1="48" x2="230" y2="412" stroke="#334155" stroke-width="2" />
          <g font-size="10" fill="#475569" text-anchor="middle" font-weight="700">
            <text x="48" y="244">-7</text><text x="74" y="244">-6</text><text x="100" y="244">-5</text>
            <text x="126" y="244">-4</text><text x="152" y="244">-3</text><text x="178" y="244">-2</text>
            <text x="204" y="244">-1</text><text x="222" y="244">0</text><text x="256" y="244">1</text>
            <text x="282" y="244">2</text><text x="308" y="244">3</text><text x="334" y="244">4</text>
            <text x="360" y="244">5</text><text x="386" y="244">6</text><text x="412" y="244">7</text>
          </g>
          <g font-size="10" fill="#475569" text-anchor="end" font-weight="700">
            <text x="225" y="52">7</text><text x="225" y="78">6</text><text x="225" y="104">5</text>
            <text x="225" y="130">4</text><text x="225" y="156">3</text><text x="225" y="182">2</text>
            <text x="225" y="208">1</text><text x="225" y="260">-1</text><text x="225" y="286">-2</text>
            <text x="225" y="312">-3</text><text x="225" y="338">-4</text><text x="225" y="364">-5</text>
            <text x="225" y="390">-6</text><text x="225" y="415">-7</text>
          </g>
          <g fill="#0284c7" stroke="#fff" stroke-width="1.5">
            <circle cx="386" cy="152" r="4.5" /><circle cx="178" cy="100" r="4.5" />
            <circle cx="178" cy="308" r="4.5" /><circle cx="334" cy="282" r="4.5" />
            <circle cx="308" cy="178" r="4.5" /><circle cx="152" cy="360" r="4.5" />
            <circle cx="282" cy="360" r="4.5" /><circle cx="152" cy="204" r="4.5" />
            <circle cx="100" cy="152" r="4.5" /><circle cx="152" cy="308" r="4.5" />
            <circle cx="308" cy="152" r="4.5" /><circle cx="308" cy="308" r="4.5" />
            <circle cx="152" cy="152" r="4.5" /><circle cx="256" cy="126" r="4.5" />
            <circle cx="386" cy="386" r="4.5" /><circle cx="100" cy="100" r="4.5" />
          </g>
          <g font-size="12" font-weight="800" fill="#0f172a">
            <text x="392" y="148">A</text><text x="183" y="96">B</text><text x="183" y="304">C</text>
            <text x="339" y="278">D</text><text x="313" y="175">E</text><text x="157" y="355">F</text>
            <text x="287" y="355">G</text><text x="157" y="199">H</text><text x="105" y="147">I</text>
            <text x="157" y="303">J</text><text x="313" y="147">K</text><text x="313" y="303">L</text>
            <text x="157" y="147">M</text><text x="261" y="121">N</text><text x="392" y="382">O</text>
            <text x="105" y="95">P</text>
          </g>
        </svg>
      </div>
    `,
    items: [
      { id: 's2_1', kind: 'input', prompt: 'Quina lletra té el punt situat a les coordenades (3, -3)?', accept: ['L', 'l'] },
      { id: 's2_2', kind: 'input', prompt: 'Quina lletra té el punt situat a les coordenades (-3, 3)?', accept: ['M', 'm'] },
      { id: 's2_3', kind: 'input', prompt: 'Quina lletra té el punt situat a les coordenades (3, 3)?', accept: ['K', 'k'] },
      { id: 's2_4', kind: 'input', prompt: 'Quina lletra té el punt situat a les coordenades (1, 4)?', accept: ['N', 'n'] },
      { id: 's2_5', kind: 'input', prompt: 'Quina lletra té el punt situat a les coordenades (6, -6)?', accept: ['O', 'o'] },
      { id: 's2_6', kind: 'input', prompt: 'Quina lletra té el punt situat a les coordenades (-5, 5)?', accept: ['P', 'p'] },
      { id: 's2_7', kind: 'choice', prompt: 'En quin quadrant es troba un punt amb x negativa i y positiva, com (-5, 3)?', options: ['1r quadrant (+, +)', '2n quadrant (-, +)', '3r quadrant (-, -)', '4t quadrant (+, -)'], correct: '2n quadrant (-, +)' },
      { id: 's2_8', kind: 'choice', prompt: 'En quin quadrant es troba un punt amb x negativa i y negativa, com (-3, -5)?', options: ['1r quadrant (+, +)', '2n quadrant (-, +)', '3r quadrant (-, -)', '4t quadrant (+, -)'], correct: '3r quadrant (-, -)' },
      { id: 's2_9', kind: 'input', prompt: 'En la funció x → [- 5] → y, si x = 0, quin és el valor de y?', accept: ['-5'] },
      { id: 's2_10', kind: 'input', prompt: 'En la funció x → [- 5] → y, si x = -1, quin és el valor de y?', accept: ['-6'] },
    ],
  },
  {
    id: 'normes',
    tag: 'Apartat 3',
    icon: '🔎',
    shortTitle: '3. Normes de Funcions',
    title: 'Apartat 3: Descobrir la Norma de la Funció i Completar Taules',
    description: 'Troba la regla que transforma l’entrada (x) en la sortida (y) i calcula els valors desconeguts.',
    contextHtml: `
      <div style="font-size:0.88rem;line-height:1.6;">
        • <strong>Ampolles i gots:</strong> Per omplir <strong>1 ampolla</strong> fan falta <strong>4 gots d'aigua</strong>.<br>
        • <strong>Taula A:</strong> <code>5 → 35</code>, <code>19 → 133</code>, <code>6 → 42</code>.<br>
        • <strong>Taula B:</strong> <code>4 → 12</code>, <code>13,33 → 39,99</code>, <code>97 → 291</code>.<br>
        • <strong>Taula C:</strong> <code>0 → 0</code>, <code>30 → 180</code>.
      </div>
    `,
    items: [
      { id: 's3_1', kind: 'input', prompt: 'Ampolles i gots: Quants gots d’aigua es necessiten per omplir 3 ampolles?', unit: 'gots', accept: ['12', '12 gots'] },
      { id: 's3_2', kind: 'input', prompt: 'Ampolles i gots: Quantes ampolles es poden omplir amb 28 gots d’aigua?', unit: 'ampolles', accept: ['7', '7 ampolles'] },
      { id: 's3_3', kind: 'input', prompt: 'Taula A (5→35, 6→42): Si entra x = 8, quin número surt?', accept: ['56'] },
      { id: 's3_4', kind: 'input', prompt: 'Taula A (5→35, 6→42): Si entra x = 10, quin número surt?', accept: ['70'] },
      { id: 's3_5', kind: 'input', prompt: 'Taula B (4→12, 97→291): Si surt y = 30, quin número x havia entrat?', accept: ['10'] },
      { id: 's3_6', kind: 'input', prompt: 'Taula B (4→12, 97→291): Si surt y = 60, quin número x havia entrat?', accept: ['20'] },
      { id: 's3_7', kind: 'input', prompt: 'Taula C (30→180): Si surt y = 36, quin número x havia entrat?', accept: ['6'] },
      { id: 's3_8', kind: 'input', prompt: 'Taula C (30→180): Si entra x = 11,1, quin número surt (escriu amb coma)?', accept: ['66,6', '66.6'] },
      { id: 's3_9', kind: 'input', prompt: 'Taula C (30→180): Si surt y = 96, quin número x havia entrat?', accept: ['16'] },
      { id: 's3_10', kind: 'input', prompt: 'Notícia: El preu de la llum s’ha triplicat en 20 anys. Si fa 20 anys una factura era de 20 €, quant és actualment?', unit: '€', accept: ['60', '60 €', '60€'] },
    ],
  },
  {
    id: 'encadenades',
    tag: 'Apartat 4',
    icon: '🎡',
    shortTitle: '4. Funcions Encadenades',
    title: 'Apartat 4: Problemes amb Funcions Encadenades (Parc d’Atraccions i Perruqueria)',
    description: 'Aplica les dues operacions seguides de cada problema tenint en compte les despeses o entrades fixes.',
    contextHtml: `
      <div style="font-size:0.88rem;line-height:1.6;">
        • <strong>Parc d'Atraccions:</strong> L'entrada al parc costa <strong>5 €</strong> per dia i cada atracció a la qual puges costa <strong>2,50 €</strong>.<br>
        • <strong>La Perruqueria:</strong> Cobra <strong>13,50 €</strong> per tallada i té <strong>1,50 €</strong> de despesa per cada tallada. A més, té unes <strong>despeses fixes setmanals de 300 €</strong>.
      </div>
    `,
    items: [
      { id: 's4_1', kind: 'input', prompt: 'Parc d’Atraccions: La Cèlia entra al parc i puja al vaixell viking, als cotxes de xoc i a la roda de fira. Quant ha pagat en total?', unit: '€', accept: ['12,5', '12,50', '12.5', '12.50'] },
      { id: 's4_2', kind: 'input', prompt: 'Parc d’Atraccions: En Roger entra al parc i puja dues vegades als cotxes de xoc, una a la muntanya russa i entra un cop al castell del terror. Quant ha pagat en total?', unit: '€', accept: ['15', '15,00'] },
      { id: 's4_3', kind: 'input', prompt: 'Parc d’Atraccions: Si entres un dia al parc i puges 5 vegades a les atraccions, quin és el preu total?', unit: '€', accept: ['17,5', '17,50', '17.5', '17.50'] },
      { id: 's4_4', kind: 'input', prompt: 'Parc d’Atraccions: Si entres un dia al parc i puges 10 vegades a les atraccions, quin és el preu total?', unit: '€', accept: ['30', '30,00'] },
      { id: 's4_5', kind: 'input', prompt: 'Parc d’Atraccions: Si vas DOS dies diferents al parc i puges 5 vegades cada dia, quant hauràs gastat en total entre els dos dies?', unit: '€', accept: ['35', '35,00'] },
      { id: 's4_6', kind: 'input', prompt: 'Perruqueria: Quin és el benefici que deixa UNA sola tallada (sense comptar les despeses fixes setmanals)?', unit: '€', accept: ['12', '12,00'] },
      { id: 's4_7', kind: 'input', prompt: 'Perruqueria: Quin és el benefici de fer 30 tallades (sense restar encara les despeses fixes setmanals)?', unit: '€', accept: ['360'] },
      { id: 's4_8', kind: 'input', prompt: 'Perruqueria (amb els 300 € de despesa fixa setmanal): Quin és el resultat setmanal net si fa 0 tallades?', unit: '€', accept: ['-300'] },
      { id: 's4_9', kind: 'input', prompt: 'Perruqueria (amb els 300 € de despesa fixa setmanal): Quin és el resultat setmanal net si només fa 10 tallades?', unit: '€', accept: ['-180'] },
      { id: 's4_10', kind: 'input', prompt: 'Perruqueria (amb els 300 € de despesa fixa setmanal): Quin és el resultat setmanal net si fa 20 tallades?', unit: '€', accept: ['-60'] },
      { id: 's4_11', kind: 'input', prompt: 'Perruqueria (amb els 300 € de despesa fixa setmanal): Quin és el benefici setmanal net si fa 30 tallades?', unit: '€', accept: ['60', '+60'] },
      { id: 's4_12', kind: 'input', prompt: 'Perruqueria: Quantes tallades ha de fer exactament en una setmana per cobrir els 300 € de despeses fixes (benefici net = 0 €)?', unit: 'tallades', accept: ['25', '25 tallades'] },
    ],
  },
  {
    id: 'inverses',
    tag: 'Apartat 5',
    icon: '🔄',
    shortTitle: '5. Funcions Inverses',
    title: 'Apartat 5: Funcions Inverses i Càlcul del Valor d’Entrada (x)',
    description: 'Troba la funció inversa (invertint tant les operacions com l’ordre dels passos) i calcula x a partir de y.',
    items: [
      { id: 's5_1', kind: 'input', prompt: 'En la funció x → [× 3] → n → [+ 4] → y: si x val 5, quant val y?', accept: ['19'] },
      { id: 's5_2', kind: 'input', prompt: 'En la mateixa funció x → [× 3] → n → [+ 4] → y: si y val 22, quant valia x?', accept: ['6'] },
      { id: 's5_3', kind: 'choice', prompt: 'Quina és la funció inversa de  x → [× 3] → n → [+ 4] → y ?', options: ['[- 4] → [÷ 3]', '[÷ 3] → [- 4]', '[+ 4] → [× 3]', '[- 3] → [- 4]'], correct: '[- 4] → [÷ 3]' },
      { id: 's5_4', kind: 'choice', prompt: 'Quina és la funció inversa de  [+ 5] → [+ 3] ?', options: ['[- 3] → [- 5]', '[+ 3] → [+ 5]', '[÷ 3] → [÷ 5]'], correct: '[- 3] → [- 5]' },
      { id: 's5_5', kind: 'choice', prompt: 'Quina és la funció inversa de  [× 2] → [× 4] ?', options: ['[÷ 4] → [÷ 2]', '[- 4] → [- 2]', '[× 4] → [× 2]'], correct: '[÷ 4] → [÷ 2]' },
      { id: 's5_6', kind: 'choice', prompt: 'Quina és la funció inversa de  [+ 7] → [- 4] ?', options: ['[+ 4] → [- 7]', '[- 7] → [+ 4]', '[- 4] → [+ 7]'], correct: '[+ 4] → [- 7]' },
      { id: 's5_7', kind: 'choice', prompt: 'Quina és la funció inversa de  [× 12] → [÷ 3] ?', options: ['[× 3] → [÷ 12]', '[÷ 12] → [× 3]', '[- 3] → [+ 12]'], correct: '[× 3] → [÷ 12]' },
      { id: 's5_8', kind: 'input', prompt: 'En la funció x → [- 7] → y: si el parell ordenat és (x, 19), quant val x?', accept: ['26'] },
      { id: 's5_9', kind: 'input', prompt: 'En la funció x → [- 7] → y: si el parell ordenat és (x, 61), quant val x?', accept: ['68'] },
      { id: 's5_10', kind: 'input', prompt: 'En la funció x → [× 6] → y: si el parell ordenat és (x, 54), quant val x?', accept: ['9'] },
    ],
  },
  {
    id: 'proporcio_mitjana',
    tag: 'Apartat 6',
    icon: '📊',
    shortTitle: '6. Proporció, Gràfics i Mitjana',
    title: 'Apartat 6: Dades Proporcionals, Gràfic de Barres, Diagrama de Sectors i La Mitjana',
    description: 'Observa els preus de les botigues, el gràfic de barres de reciclatge (2015–2021) i la taula de salts per respondre.',
    contextHtml: `
      <div style="font-size:0.88rem;line-height:1.6;margin-bottom:0.85rem;">
        • <strong>Botiga de Bricolatge:</strong> Cúter = <strong>9 €</strong> · Serjant = <strong>29 €</strong> · Escala = <strong>49 €</strong>.<br>
        • <strong>Sabateria de la Marta:</strong> Xancletes = <strong>10 €</strong> · Vambes = <strong>12 €</strong> · Sabates = <strong>15 €</strong>.
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1rem;align-items:center;">
        <div style="background:#fff;border:1px solid #cbd5e1;border-radius:8px;padding:0.65rem;">
          <div style="font-weight:800;font-size:0.84rem;margin-bottom:0.35rem;color:#0f172a;">📈 Recollida de paper i cartró per a reciclatge (2015–2021)</div>
          <svg viewBox="0 0 420 245" width="100%" height="auto" style="font-family:'Outfit',sans-serif;">
            <g stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3,3">
              <line x1="65" y1="30" x2="395" y2="30" /><line x1="65" y1="48" x2="395" y2="48" />
              <line x1="65" y1="66" x2="395" y2="66" /><line x1="65" y1="84" x2="395" y2="84" />
              <line x1="65" y1="102" x2="395" y2="102" /><line x1="65" y1="120" x2="395" y2="120" />
              <line x1="65" y1="138" x2="395" y2="138" /><line x1="65" y1="156" x2="395" y2="156" />
              <line x1="65" y1="174" x2="395" y2="174" /><line x1="65" y1="192" x2="395" y2="192" />
            </g>
            <line x1="65" y1="30" x2="65" y2="210" stroke="#334155" stroke-width="1.5" />
            <line x1="65" y1="210" x2="395" y2="210" stroke="#334155" stroke-width="1.5" />
            <g font-size="9" fill="#475569" text-anchor="end" font-weight="700">
              <text x="60" y="33">200 000</text><text x="60" y="51">180 000</text><text x="60" y="69">160 000</text>
              <text x="60" y="87">140 000</text><text x="60" y="105">120 000</text><text x="60" y="123">100 000</text>
              <text x="60" y="141">80 000</text><text x="60" y="159">60 000</text><text x="60" y="177">40 000</text>
              <text x="60" y="195">20 000</text><text x="60" y="213">0</text>
            </g>
            <g fill="#334155">
              <rect x="78" y="120" width="28" height="90" rx="2" /><rect x="124" y="120" width="28" height="90" rx="2" />
              <rect x="170" y="66" width="28" height="144" rx="2" /><rect x="216" y="48" width="28" height="162" rx="2" />
              <rect x="262" y="39" width="28" height="171" rx="2" /><rect x="308" y="39" width="28" height="171" rx="2" />
              <rect x="354" y="39" width="28" height="171" rx="2" />
            </g>
            <g font-size="10" fill="#334155" text-anchor="middle" font-weight="800">
              <text x="92" y="226">2015</text><text x="138" y="226">2016</text><text x="184" y="226">2017</text>
              <text x="230" y="226">2018</text><text x="276" y="226">2019</text><text x="322" y="226">2020</text>
              <text x="368" y="226">2021</text>
            </g>
          </svg>
        </div>
        <div style="background:#fff;border:1px solid #cbd5e1;border-radius:8px;padding:0.65rem;">
          <div style="font-weight:800;font-size:0.84rem;margin-bottom:0.4rem;color:#0f172a;">🏆 Taula de Salts: Virgínia vs. Anna (cm)</div>
          <table style="width:100%;border-collapse:collapse;font-size:0.84rem;text-align:center;">
            <thead>
              <tr style="background:#f1f5f9;">
                <th style="padding:0.35rem;border:1px solid #cbd5e1;">Salt</th>
                <th style="padding:0.35rem;border:1px solid #cbd5e1;">1r</th>
                <th style="padding:0.35rem;border:1px solid #cbd5e1;">2n</th>
                <th style="padding:0.35rem;border:1px solid #cbd5e1;">3r</th>
                <th style="padding:0.35rem;border:1px solid #cbd5e1;">4t</th>
                <th style="padding:0.35rem;border:1px solid #cbd5e1;">5è</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="padding:0.35rem;border:1px solid #cbd5e1;font-weight:800;">Virgínia</td>
                <td style="padding:0.35rem;border:1px solid #cbd5e1;">140</td>
                <td style="padding:0.35rem;border:1px solid #cbd5e1;">141</td>
                <td style="padding:0.35rem;border:1px solid #cbd5e1;">139</td>
                <td style="padding:0.35rem;border:1px solid #cbd5e1;">143</td>
                <td style="padding:0.35rem;border:1px solid #cbd5e1;">138</td>
              </tr>
              <tr>
                <td style="padding:0.35rem;border:1px solid #cbd5e1;font-weight:800;">Anna</td>
                <td style="padding:0.35rem;border:1px solid #cbd5e1;">143</td>
                <td style="padding:0.35rem;border:1px solid #cbd5e1;">158</td>
                <td style="padding:0.35rem;border:1px solid #cbd5e1;">144</td>
                <td style="padding:0.35rem;border:1px solid #cbd5e1;">102</td>
                <td style="padding:0.35rem;border:1px solid #cbd5e1;">149</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    `,
    items: [
      { id: 's6_1', kind: 'input', prompt: 'Bricolatge: Quant costen 10 cúters a 9 € cadascun?', unit: '€', accept: ['90'] },
      { id: 's6_2', kind: 'input', prompt: 'Bricolatge: Quant costen 3 serjants a 29 € cadascun?', unit: '€', accept: ['87'] },
      { id: 's6_3', kind: 'input', prompt: 'Bricolatge: Quant costen 6 serjants a 29 € cadascun?', unit: '€', accept: ['174'] },
      { id: 's6_4', kind: 'input', prompt: 'Bricolatge: Quant costen 3 escales a 49 € cadascuna?', unit: '€', accept: ['147'] },
      { id: 's6_5', kind: 'input', prompt: 'Sabateria: Quants parells de vambes (12 € el parell) ha de vendre la Marta per ingressar 60 €?', unit: 'parells', accept: ['5', '5 parells'] },
      { id: 's6_6', kind: 'input', prompt: 'Sabateria: Si una clienta compra 2 parells de vambes (12 € el parell) i paga amb un bitllet de 50 €, quin canvi li ha de tornar la Marta?', unit: '€', accept: ['26'] },
      { id: 's6_7', kind: 'input', prompt: 'Sabateria: Si un client compra 2 parells de xancletes (10 € el parell) i 3 parells de sabates (15 € el parell), quant s’hi ha gastat en total?', unit: '€', accept: ['65'] },
      { id: 's6_8', kind: 'input', prompt: 'Gràfic de reciclatge: Quina és la diferència (en tones) entre l’any que se’n va recollir més i l’any que se’n va recollir menys?', unit: 'tones', accept: ['90000', '90.000', '90 000'] },
      { id: 's6_9', kind: 'input', prompt: 'Gràfic de reciclatge: Quantes tones en total es van recollir sumant els set anys (2015 a 2021)?', unit: 'tones', accept: ['1110000', '1.110.000', '1 110 000'] },
      { id: 's6_10', kind: 'choice', prompt: 'Gràfic de reciclatge: Si la mitjana dels 7 anys és d’unes 158.571 tones, quins anys estan PER SOTA de la mitjana?', options: ['2015 i 2016', 'Cap any', 'Tots els anys', '2019, 2020 i 2021'], correct: '2015 i 2016' },
      { id: 's6_11', kind: 'input', prompt: 'Competició de salts: Quina és la mitjana dels 5 salts de la Virgínia? (escriu amb coma)', unit: 'cm', accept: ['140,2', '140.2'] },
      { id: 's6_12', kind: 'input', prompt: 'Competició de salts: Quina és la mitjana dels 5 salts de l’Anna? (escriu amb coma)', unit: 'cm', accept: ['139,2', '139.2'] },
    ],
  },
  {
    id: 'divisions',
    tag: 'Apartat 7',
    icon: '➗',
    shortTitle: '7. Divisions i Excursió',
    title: 'Apartat 7: Divisions amb Decimals al Quocient, Estimació i Problema de l’Excursió',
    description: 'Tria el resultat correcte per estimació, calcula les divisions i resol el problema de l’excursió de 120 alumnes amb 600 € de pressupost.',
    items: [
      { id: 's7_1', kind: 'choice', prompt: 'Marca el resultat correcte sense operar:  5.437.356 ÷ 654 =', options: ['834', '8.314', '83.614'], correct: '8.314' },
      { id: 's7_2', kind: 'choice', prompt: 'Marca el resultat correcte sense operar:  199.133 ÷ 43 =', options: ['41', '461', '4.631'], correct: '4.631' },
      { id: 's7_3', kind: 'choice', prompt: 'Marca el resultat correcte sense operar:  47.088 ÷ 24 =', options: ['62', '962', '1.962'], correct: '1.962' },
      { id: 's7_4', kind: 'choice', prompt: 'Marca el resultat correcte sense operar:  394.434 ÷ 9 =', options: ['486', '4.386', '43.826'], correct: '43.826' },
      { id: 's7_5', kind: 'choice', prompt: 'Marca el resultat correcte sense operar:  6.909 ÷ 7 =', options: ['97', '987', '9.087'], correct: '987' },
      { id: 's7_6', kind: 'choice', prompt: 'Marca el resultat correcte sense operar:  1.352 ÷ 26 =', options: ['520', '52', '5,2'], correct: '52' },
      { id: 's7_7', kind: 'choice', prompt: 'Marca el resultat correcte sense operar:  1.625 ÷ 25 =', options: ['65', '100', '6,5'], correct: '65' },
      { id: 's7_8', kind: 'choice', prompt: 'Marca el resultat correcte sense operar:  1.005 ÷ 5 =', options: ['201', '202', '203'], correct: '201' },
      { id: 's7_9', kind: 'input', prompt: 'Excursió (120 alumnes): Quants cotxes de 4 places farien falta perquè viatgessin tots els alumnes?', unit: 'cotxes', accept: ['30', '30 cotxes'] },
      { id: 's7_10', kind: 'input', prompt: 'Excursió (120 alumnes): Quantes furgonetes de 6 places farien falta perquè viatgessin tots els alumnes?', unit: 'furgonetes', accept: ['20', '20 furgonetes'] },
      { id: 's7_11', kind: 'input', prompt: 'Excursió (pressupost de 600 €): Quant guanyaria cada conductor si l’excursió es fes en els 30 cotxes?', unit: '€', accept: ['20'] },
      { id: 's7_12', kind: 'input', prompt: 'Excursió (pressupost de 600 €): Quant guanyaria cada conductor si l’excursió es fes en les 20 furgonetes?', unit: '€', accept: ['30'] },
    ],
  },
  {
    id: 'geometria',
    tag: 'Apartat 8',
    icon: '📐',
    shortTitle: '8. Rectes, Angles i Cercle',
    title: 'Apartat 8: Geometria — Rectes, Càlcul d’Angles Desconeguts i Circumferència/Cercle',
    description: 'Observa els dos esquemes d’angles i respon les preguntes de geometria.',
    contextHtml: `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem;text-align:center;">
        <div style="background:#fff;border:1px solid #cbd5e1;border-radius:10px;padding:0.65rem;">
          <div style="font-weight:800;font-size:0.84rem;margin-bottom:0.3rem;color:#0f172a;">Esquema A: Dos angles sobre una recta</div>
          <svg viewBox="0 0 260 130" width="220" height="110" style="max-width:100%;font-family:'Outfit',sans-serif;">
            <path d="M 130 105 L 90 105 A 40 40 0 0 1 104 74 Z" fill="#86efac" stroke="#16a34a" stroke-width="1.5" />
            <path d="M 130 105 L 104 74 A 40 40 0 0 1 170 105 Z" fill="#93c5fd" stroke="#2563eb" stroke-width="1.5" />
            <line x1="30" y1="105" x2="230" y2="105" stroke="#1e293b" stroke-width="3" stroke-linecap="round" />
            <line x1="130" y1="105" x2="72" y2="30" stroke="#1e293b" stroke-width="3" stroke-linecap="round" />
            <text x="60" y="92" font-size="13" font-weight="800" fill="#15803d">B̂ = ?</text>
            <text x="178" y="92" font-size="13" font-weight="800" fill="#1d4ed8">Â = 130°</text>
          </svg>
        </div>
        <div style="background:#fff;border:1px solid #cbd5e1;border-radius:10px;padding:0.65rem;">
          <div style="font-weight:800;font-size:0.84rem;margin-bottom:0.3rem;color:#0f172a;">Esquema B: Dues rectes secants</div>
          <svg viewBox="0 0 260 130" width="220" height="110" style="max-width:100%;font-family:'Outfit',sans-serif;">
            <circle cx="130" cy="65" r="32" fill="#93c5fd" opacity="0.55" />
            <line x1="35" y1="65" x2="225" y2="65" stroke="#1e293b" stroke-width="3" stroke-linecap="round" />
            <line x1="100" y1="120" x2="160" y2="10" stroke="#1e293b" stroke-width="3" stroke-linecap="round" />
            <text x="48" y="48" font-size="13" font-weight="800" fill="#1d4ed8">Â = 120°</text>
            <text x="175" y="48" font-size="13" font-weight="800" fill="#b45309">B̂ = ?</text>
            <text x="58" y="98" font-size="13" font-weight="800" fill="#b45309">D̂ = ?</text>
            <text x="175" y="98" font-size="13" font-weight="800" fill="#1d4ed8">Ĉ = ?</text>
          </svg>
        </div>
      </div>
    `,
    items: [
      { id: 's8_1', kind: 'input', prompt: 'Esquema A: Si l’angle Â mesura 130°, quant mesura l’angle adjacent B̂?', unit: '°', accept: ['50', '50°'] },
      { id: 's8_2', kind: 'input', prompt: 'Esquema B: En tallar-se les dues rectes secants amb Â = 120°, quant mesura l’angle Ĉ oposat pel vèrtex a Â?', unit: '°', accept: ['120', '120°'] },
      { id: 's8_3', kind: 'input', prompt: 'Esquema B: En el mateix encreuament amb Â = 120°, quant mesura cadascun dels dos angles adjacents B̂ i D̂?', unit: '°', accept: ['60', '60°'] },
      { id: 's8_4', kind: 'choice', prompt: 'Com s’anomenen dues rectes que es tallen formant quatre angles rectes de 90°?', options: ['Perpendiculars', 'Paral·leles', 'Obliqües'], correct: 'Perpendiculars' },
      { id: 's8_5', kind: 'choice', prompt: 'Com s’anomenen dues rectes secants que es tallen sense formar angles de 90° (formen 2 angles aguts i 2 obtusos)?', options: ['Obliqües', 'Paral·leles', 'Perpendiculars'], correct: 'Obliqües' },
      { id: 's8_6', kind: 'choice', prompt: 'Com s’anomena el segment que uneix dos punts de la circumferència passant pel centre?', options: ['Diàmetre', 'Arc', 'Sector circular', 'Segment circular'], correct: 'Diàmetre' },
      { id: 's8_7', kind: 'choice', prompt: 'Com s’anomena la part del cercle limitada per dos radis i un arc (amb forma de tall de pizza)?', options: ['Sector circular', 'Segment circular', 'Corda', 'Semicercle'], correct: 'Sector circular' },
      { id: 's8_8', kind: 'choice', prompt: 'Com s’anomena la part del cercle (superfície) limitada per una corda i el seu arc?', options: ['Segment circular', 'Sector circular', 'Diàmetre', 'Radi'], correct: 'Segment circular' },
      { id: 's8_9', kind: 'choice', prompt: 'Com s’anomena cadascuna de les dues meitats del cercle separades per un diàmetre?', options: ['Semicercle', 'Sector circular', 'Arc', 'Corda'], correct: 'Semicercle' },
      { id: 's8_10', kind: 'choice', prompt: 'Un diàmetre és una corda?', options: ['Sí, perquè és un segment que uneix dos punts de la circumferència (i és la corda més llarga perquè passa pel centre)', 'No, un diàmetre i una corda no tenen cap relació'], correct: 'Sí, perquè és un segment que uneix dos punts de la circumferència (i és la corda més llarga perquè passa pel centre)' },
    ],
  },
]

const answers = reactive({})
const statusMap = reactive({})
const filterMode = ref('all')

const storageKey = computed(
  () => `study-hub:ex:${props.exercise?.id || 'mat-ex-simulacre-complet'}:sim`,
)

function loadFromStorage() {
  const fromPropsAnswers = props.modelValue?.answers
  const fromPropsStatus = props.modelValue?.statusMap
  if (
    fromPropsAnswers &&
    typeof fromPropsAnswers === 'object' &&
    Object.keys(fromPropsAnswers).length > 0
  ) {
    Object.assign(answers, fromPropsAnswers)
    if (fromPropsStatus && typeof fromPropsStatus === 'object') {
      Object.assign(statusMap, fromPropsStatus)
    }
    return
  }
  if (typeof window === 'undefined' || !window.localStorage) return
  try {
    const raw = window.localStorage.getItem(storageKey.value)
    if (!raw) return
    const parsed = JSON.parse(raw)
    if (parsed?.answers && typeof parsed.answers === 'object') {
      Object.assign(answers, parsed.answers)
    }
    if (parsed?.statusMap && typeof parsed.statusMap === 'object') {
      Object.assign(statusMap, parsed.statusMap)
    }
  } catch {
    // ignore corrupt state
  }
}

function syncToStorage() {
  const payload = {
    answers: { ...answers },
    statusMap: { ...statusMap },
  }
  emit('update:modelValue', payload)
  if (typeof window === 'undefined' || !window.localStorage) return
  try {
    const hasAny =
      Object.keys(payload.answers).some((k) => String(payload.answers[k] ?? '').trim() !== '') ||
      Object.keys(payload.statusMap).length > 0
    if (!hasAny) {
      window.localStorage.removeItem(storageKey.value)
    } else {
      window.localStorage.setItem(storageKey.value, JSON.stringify(payload))
    }
  } catch {
    // ignore quota error
  }
}

onMounted(() => {
  loadFromStorage()
})

watch(
  () => answers,
  () => {
    syncToStorage()
  },
  { deep: true },
)

function normalizeText(v) {
  return String(v ?? '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
}

function isItemCorrect(item) {
  const raw = answers[item.id]
  if (raw === undefined || raw === null || String(raw).trim() === '') return false
  if (item.kind === 'choice') {
    return String(raw) === String(item.correct)
  }
  const userNorm = normalizeText(raw)
  return (item.accept || []).some((acc) => normalizeText(acc) === userNorm)
}

function checkSingleItem(item) {
  const raw = answers[item.id]
  if (raw === undefined || raw === null || String(raw).trim() === '') return
  statusMap[item.id] = isItemCorrect(item) ? 'correct' : 'wrong'
  syncToStorage()
  maybeEmitComplete()
}

function selectChoice(item, opt) {
  if (statusMap[item.id] === 'correct') return
  answers[item.id] = opt
  statusMap[item.id] = isItemCorrect(item) ? 'correct' : 'wrong'
  syncToStorage()
  maybeEmitComplete()
}

function retrySingleItem(item) {
  delete statusMap[item.id]
  answers[item.id] = ''
  syncToStorage()
}

function checkSection(secId) {
  const sec = SECTIONS.find((s) => s.id === secId)
  if (!sec) return
  for (const item of sec.items) {
    if (statusMap[item.id] === 'correct') continue
    const raw = answers[item.id]
    if (raw !== undefined && raw !== null && String(raw).trim() !== '') {
      statusMap[item.id] = isItemCorrect(item) ? 'correct' : 'wrong'
    } else {
      statusMap[item.id] = 'wrong'
    }
  }
  syncToStorage()
  maybeEmitComplete()
}

function clearSection(secId) {
  const sec = SECTIONS.find((s) => s.id === secId)
  if (!sec) return
  for (const item of sec.items) {
    delete answers[item.id]
    delete statusMap[item.id]
  }
  syncToStorage()
}

function checkAllExam() {
  for (const sec of SECTIONS) {
    checkSection(sec.id)
  }
}

function resetAllExam() {
  for (const k of Object.keys(answers)) delete answers[k]
  for (const k of Object.keys(statusMap)) delete statusMap[k]
  filterMode.value = 'all'
  syncToStorage()
}

const sectionStats = computed(() =>
  SECTIONS.map((sec) => {
    let correct = 0
    let wrong = 0
    let pending = 0
    for (const item of sec.items) {
      const st = statusMap[item.id]
      if (st === 'correct') correct++
      else if (st === 'wrong') wrong++
      else pending++
    }
    return {
      id: sec.id,
      icon: sec.icon,
      shortTitle: sec.shortTitle,
      total: sec.items.length,
      correct,
      wrong,
      pending,
    }
  }),
)

function getSectionStat(secId) {
  return sectionStats.value.find((s) => s.id === secId) || { correct: 0, wrong: 0, pending: 0, total: 0 }
}

const stats = computed(() => {
  let total = 0
  let correct = 0
  let wrong = 0
  let pending = 0
  for (const s of sectionStats.value) {
    total += s.total
    correct += s.correct
    wrong += s.wrong
    pending += s.pending
  }
  const answeredPct = total ? Math.round(((correct + wrong) / total) * 100) : 0
  return { total, correct, wrong, pending, answeredPct }
})

const gradeOut10 = computed(() => {
  if (!stats.value.total) return '0,0'
  return ((stats.value.correct / stats.value.total) * 10).toFixed(1).replace('.', ',')
})

const visibleSections = computed(() =>
  SECTIONS.map((sec) => {
    const filteredItems = sec.items.filter((item) => {
      const st = statusMap[item.id] || 'pending'
      if (filterMode.value === 'all') return true
      return st === filterMode.value
    })
    return { ...sec, filteredItems }
  }).filter((sec) => sec.filteredItems.length > 0),
)

function scrollToSection(secId) {
  if (typeof document === 'undefined') return
  const el = document.getElementById(`sim-sec-${secId}`)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function maybeEmitComplete() {
  if (stats.value.correct > 0) {
    emit('complete', { score: stats.value.correct, maxScore: stats.value.total })
  }
}
</script>

<style scoped>
.mates-exam-sim {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}
.sim-dashboard {
  background: var(--bg-card);
  border: 2px solid var(--primary);
  border-radius: var(--radius-lg);
  padding: 1.25rem;
  box-shadow: var(--shadow-sm);
}
.sim-dash-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}
.sim-badge {
  display: inline-block;
  font-size: 0.76rem;
  font-weight: 800;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  background: var(--primary-light);
  color: var(--primary);
  margin-bottom: 0.35rem;
}
.sim-title {
  font-family: 'Outfit', sans-serif;
  font-size: 1.3rem;
  font-weight: 800;
  margin: 0 0 0.25rem;
}
.sim-sub {
  margin: 0;
  font-size: 0.88rem;
  color: var(--text-muted);
}
.sim-grade-box {
  background: var(--bg-main);
  border: 1.5px solid var(--border-color);
  border-radius: 12px;
  padding: 0.65rem 1.1rem;
  text-align: center;
  min-width: 130px;
}
.sim-grade-num {
  font-family: 'Outfit', sans-serif;
  font-size: 1.85rem;
  font-weight: 900;
  color: var(--primary);
  line-height: 1.1;
}
.sim-grade-num span {
  font-size: 1rem;
  color: var(--text-muted);
}
.sim-grade-label {
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--text-muted);
}
.sim-kpis {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 0.65rem;
  margin-bottom: 1rem;
}
.sim-kpi {
  border-radius: 10px;
  padding: 0.6rem 0.85rem;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--border-color);
  background: var(--bg-main);
}
.sim-kpi.kpi-ok {
  border-color: #10b981;
  background: rgba(16, 185, 129, 0.08);
}
.sim-kpi.kpi-bad {
  border-color: #ef4444;
  background: rgba(239, 68, 68, 0.08);
}
.kpi-num {
  font-size: 1.15rem;
  font-weight: 800;
}
.kpi-txt {
  font-size: 0.76rem;
  color: var(--text-muted);
  font-weight: 700;
}
.sim-sections-tracker {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(195px, 1fr));
  gap: 0.55rem;
  margin-bottom: 1rem;
}
.sim-sec-pill {
  background: var(--bg-main);
  border: 1px solid var(--border-color);
  border-radius: 10px;
  padding: 0.55rem 0.75rem;
  cursor: pointer;
  transition: transform 0.12s, border-color 0.12s;
}
.sim-sec-pill:hover {
  border-color: var(--primary);
  transform: translateY(-1px);
}
.sim-sec-pill.is-complete-ok {
  border-color: #059669;
  background: rgba(16, 185, 129, 0.1);
}
.sim-sec-pill.has-errors {
  border-color: #dc2626;
}
.sim-sec-pill-title {
  font-size: 0.82rem;
  font-weight: 800;
  margin-bottom: 0.25rem;
}
.sim-sec-pill-counts {
  display: flex;
  gap: 0.5rem;
  font-size: 0.76rem;
  font-weight: 700;
}
.cnt-ok {
  color: #059669;
}
.cnt-bad {
  color: #dc2626;
}
.cnt-pend {
  color: var(--text-muted);
}
.sim-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  padding-top: 0.75rem;
  border-top: 1px solid var(--border-color);
}
.sim-filters,
.sim-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}
.sim-filter-btn {
  background: var(--bg-main);
  border: 1px solid var(--border-color);
  border-radius: 999px;
  padding: 0.35rem 0.75rem;
  font-size: 0.8rem;
  font-weight: 800;
  cursor: pointer;
  color: var(--text-main);
}
.sim-filter-btn.active {
  background: var(--primary);
  color: #fff;
  border-color: var(--primary);
}
.sim-section-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 1.25rem;
  box-shadow: var(--shadow-sm);
}
.sim-section-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.85rem;
  padding-bottom: 0.85rem;
  margin-bottom: 0.85rem;
  border-bottom: 1px solid var(--border-color);
}
.sim-section-tag {
  font-size: 0.74rem;
  font-weight: 800;
  text-transform: uppercase;
  color: var(--primary);
}
.sim-section-title {
  font-family: 'Outfit', sans-serif;
  font-size: 1.15rem;
  font-weight: 800;
  margin: 0.15rem 0 0.25rem;
}
.sim-section-desc {
  margin: 0;
  font-size: 0.86rem;
  color: var(--text-muted);
}
.sim-section-right {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}
.sim-section-score {
  display: flex;
  gap: 0.55rem;
  font-size: 0.85rem;
  font-weight: 800;
  background: var(--bg-main);
  padding: 0.35rem 0.7rem;
  border-radius: 999px;
  border: 1px solid var(--border-color);
}
.sim-context-box {
  background: var(--bg-main);
  border-left: 4px solid var(--primary);
  border-radius: 8px;
  padding: 0.75rem 1rem;
  margin-bottom: 1rem;
}
.sim-items-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 0.75rem;
}
.sim-item-card {
  background: var(--bg-main);
  border: 1.5px solid var(--border-color);
  border-radius: 10px;
  padding: 0.85rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.65rem;
}
.sim-item-card.is-ok {
  border-color: #10b981;
  background: rgba(16, 185, 129, 0.06);
}
.sim-item-card.is-bad {
  border-color: #ef4444;
  background: rgba(239, 68, 68, 0.06);
}
.sim-item-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.5rem;
}
.sim-item-num {
  font-size: 0.75rem;
  font-weight: 900;
  color: var(--primary);
  background: var(--primary-light);
  padding: 0.15rem 0.45rem;
  border-radius: 6px;
  flex-shrink: 0;
}
.sim-item-prompt {
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--text-main);
  flex: 1;
  line-height: 1.45;
}
.sim-status-pill {
  font-size: 0.72rem;
  font-weight: 800;
  padding: 0.15rem 0.45rem;
  border-radius: 999px;
  flex-shrink: 0;
}
.sim-status-pill.ok {
  background: #dcfce7;
  color: #065f46;
}
.sim-status-pill.bad {
  background: #fee2e2;
  color: #991b1b;
}
.sim-status-pill.pend {
  background: rgba(100, 116, 139, 0.12);
  color: var(--text-muted);
}
.sim-choice-list {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}
.sim-choice-btn {
  text-align: left;
  padding: 0.45rem 0.7rem;
  border-radius: 8px;
  border: 1.5px solid var(--border-color);
  background: var(--bg-card);
  color: var(--text-main);
  font-size: 0.84rem;
  font-weight: 700;
  cursor: pointer;
}
.sim-choice-btn.selected {
  border-color: var(--primary);
  background: var(--primary-light);
}
.sim-choice-btn.correct-opt {
  border-color: #059669 !important;
  background: #dcfce7 !important;
  color: #065f46 !important;
}
.sim-choice-btn.wrong-opt {
  border-color: #dc2626 !important;
  background: #fee2e2 !important;
  color: #991b1b !important;
}
.sim-input-row {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}
.sim-input {
  flex: 1;
  min-width: 0;
}
.sim-unit {
  font-size: 0.82rem;
  font-weight: 800;
  color: var(--text-muted);
}
.btn-sm {
  padding: 0.4rem 0.75rem;
  font-size: 0.78rem;
}
.sim-feedback-bad {
  font-size: 0.78rem;
  font-weight: 700;
  color: #dc2626;
}
</style>

