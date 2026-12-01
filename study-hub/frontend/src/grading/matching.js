import { result } from './utils.js'

export const matchingGrader = {
  grade(exercise, answers) {
    const pairs = exercise.content?.pairs || []
    const maxScore = exercise.maxScore || pairs.length || 1
    let score = 0
    let hits = 0
    const details = pairs.map((pair) => {
      const given = answers?.[pair.left] || ''
      const ok = given === pair.right
      if (ok) {
        hits += 1
        score += maxScore / (pairs.length || 1)
      }
      return {
        left: pair.left,
        expected: pair.right,
        given,
        ok,
      }
    })
    const allOk = pairs.length > 0 && hits === pairs.length
    const finalScore = allOk ? maxScore : score
    return result({
      score: finalScore,
      maxScore,
      feedback: allOk
        ? `¡Perfecto! ${hits}/${pairs.length} parejas correctas.`
        : `${hits}/${pairs.length} parejas correctas. Revisa los colores: verde = bien, rojo = mal.`,
      details,
    })
  },
}
