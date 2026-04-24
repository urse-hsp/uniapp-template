import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('counter', () => {
  const user = ref(0)

  function increment() {}

  return { user, token: '' }
})
