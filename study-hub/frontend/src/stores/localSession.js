import { defineStore } from 'pinia'

const SESSION_STORAGE_KEY = 'study-hub:session'

function loadSavedSession() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return { xp: 0, streak: 0, completedExerciseIds: [] }
  }
  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY)
    if (!raw) return { xp: 0, streak: 0, completedExerciseIds: [] }
    const parsed = JSON.parse(raw)
    return {
      xp: Number(parsed?.xp) || 0,
      streak: Number(parsed?.streak) || 0,
      completedExerciseIds: Array.isArray(parsed?.completedExerciseIds) ? parsed.completedExerciseIds : [],
    }
  } catch {
    return { xp: 0, streak: 0, completedExerciseIds: [] }
  }
}

function saveSession(state) {
  if (typeof window === 'undefined' || !window.localStorage) return
  try {
    window.localStorage.setItem(
      SESSION_STORAGE_KEY,
      JSON.stringify({
        xp: state.xp,
        streak: state.streak,
        completedExerciseIds: state.completedExerciseIds,
      }),
    )
  } catch {
    // ignore quota errors
  }
}

export const useLocalSessionStore = defineStore('localSession', {
  state: () => {
    const saved = loadSavedSession()
    return {
      xp: saved.xp,
      streak: saved.streak,
      completedExerciseIds: saved.completedExerciseIds,
      lastFeedback: '',
    }
  },
  actions: {
    addXp(amount) {
      const n = Number(amount) || 0
      if (n <= 0) return
      this.xp += n
      this.streak += 1
      saveSession(this)
    },
    resetStreak() {
      this.streak = 0
      saveSession(this)
    },
    markCompleted(exerciseId) {
      if (!this.completedExerciseIds.includes(exerciseId)) {
        this.completedExerciseIds.push(exerciseId)
        saveSession(this)
      }
    },
    unmarkCompleted(exerciseId) {
      this.completedExerciseIds = this.completedExerciseIds.filter((id) => id !== exerciseId)
      saveSession(this)
    },
    setFeedback(text) {
      this.lastFeedback = text || ''
    },
    resetSession() {
      this.xp = 0
      this.streak = 0
      this.completedExerciseIds = []
      this.lastFeedback = ''
      saveSession(this)
    },
  },
})
