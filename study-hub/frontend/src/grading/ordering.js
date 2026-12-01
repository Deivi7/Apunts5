import { normalizeText, result } from './utils.js'

export const orderingGrader = {
  grade(exercise, answers) {
    const expectedRaw = exercise.content?.correctOrder || exercise.content?.order || exercise.content?.items || []
    const expected = expectedRaw.map(normalizeText)
    const givenRaw = answers?.order || []
    const given = givenRaw.map(normalizeText)
    const maxScore = exercise.maxScore || expected.length || 1
    let score = 0
      let hits = 0
      const details = expected.map((item, idx) => {
        const ok = given[idx] === item
        if (ok) {
          hits += 1
          score += maxScore / (expected.length || 1)
        }
        return {
          idx,
          given: givenRaw[idx] || '',
          expected: expectedRaw[idx] || '',
          ok,
        }
      })
      const allOk = expected.length > 0 && hits === expected.length
      const finalScore = allOk ? maxScore : score
      return result({
        score: finalScore,
        maxScore,
        feedback: allOk
          ? `¡Orden perfecto! ${hits}/${expected.length} en su sitio.`
          : `${hits}/${expected.length} en la posición correcta. Revisa las filas marcadas en rojo.`,
        details,
      })
    },
}
