import { ref, onMounted } from 'vue'

export function useUser() {
  const user = ref(null)

  const fetchUser = async () => {
    user.value = { name: 'dongya' }
  }

  onMounted(fetchUser)

  return {
    user
  }
}

export function useMatchScore() {
  const scoreA = ref(0)
  const scoreB = ref(0)

  const addScoreA = () => scoreA.value++
  const addScoreB = () => scoreB.value++

  return {
    scoreA,
    scoreB,
    addScoreA,
    addScoreB
  }
}