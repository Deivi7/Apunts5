import { result } from './utils.js'

function resolveCorrect(q) {
  const raw = q.correct !== undefined ? q.correct : q.answer
  if (typeof raw === 'number' && Array.isArray(q.options) && q.options[raw] !== undefined) {
    const opt = q.options[raw]
    return typeof opt === 'object' ? opt.value : opt
  }
  return raw
}

export const multipleChoiceGrader = {
  grade(exercise, answers) {
    const questions = exercise.content?.questions || []
    const maxScore = exercise.maxScore || questions.length || 1
    let score = 0
    const details = []
    questions.forEach((q, idx) => {
      const id = q.id ?? idx
      const given = answers?.[q.id] ?? answers?.[idx]
      const expected = resolveCorrect(q)
      const ok = given !== undefined && given === expected
      if (ok) score += maxScore / (questions.length || 1)
      details.push({ id, ok, correct: expected, given })
    })
    const hits = details.filter((d) => d.ok).length
    const allOk = questions.length > 0 && hits === questions.length
    const finalScore = allOk ? maxScore : score
    return result({
      score: finalScore,
      maxScore,
      feedback: allOk
        ? `¡Perfecto! ${hits}/${questions.length}`
        : `${hits}/${questions.length} correctas. Revisa los colores: verde = bien, rojo = mal.`,
      details,
    })
  },
}
