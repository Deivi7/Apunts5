import { result } from './utils.js'

export const trueFalseGrader = {
  grade(exercise, answers) {
    const items = exercise.content?.items || exercise.content?.statements || []
    const maxScore = exercise.maxScore || items.length || 1
    let score = 0
    const details = []
    items.forEach((item, idx) => {
      const id = item.id ?? idx
      const given = answers?.[item.id] ?? answers?.[idx]
      const answered = given === true || given === false
      const expected = Boolean(item.correct !== undefined ? item.correct : item.answer)
      const ok = answered && Boolean(given) === expected
      if (ok) score += maxScore / (items.length || 1)
      details.push({ id, ok, correct: expected, given })
    })
    const hits = details.filter((d) => d.ok).length
    const allOk = items.length > 0 && hits === items.length
    const finalScore = allOk ? maxScore : score
    return result({
      score: finalScore,
      maxScore,
      feedback: allOk
        ? `¡Perfecto! ${hits}/${items.length}`
        : `${hits}/${items.length} correctas. Las respuestas cambian de color.`,
      details,
    })
  },
}
