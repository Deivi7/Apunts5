import MultipleChoice from './MultipleChoice.vue'
import TrueFalse from './TrueFalse.vue'
import FillBlank from './FillBlank.vue'
import Matching from './Matching.vue'
import MemoryGame from './MemoryGame.vue'
import Ordering from './Ordering.vue'
import CustomActivity from './CustomActivity.vue'

  const renderers = {
    multiple_choice: MultipleChoice,
    true_false: TrueFalse,
    fill_blank: FillBlank,
    matching: Matching,
    match_pairs: Matching,
    memory: MemoryGame,
    ordering: Ordering,
    order_sequence: Ordering,
    custom: CustomActivity,
  }

export function resolveRenderer(type) {
return renderers[type] || CustomActivity
}
