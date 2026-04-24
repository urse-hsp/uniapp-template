import { ref } from 'vue'
import { request } from '@/utils/request'

export function useRequest<T = any>(
  api: () => Promise<T>,
  options?: {
    immediate?: boolean
  }
) {
  const data = ref<T | null>(null)
  const loading = ref(false)
  const error = ref<any>(null)

  const run = async () => {
    loading.value = true
    error.value = null

    try {
      const res = await api()
      // data.value = res
      return res
    } catch (err) {
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  if (options?.immediate) {
    run()
  }

  return {
    data,
    loading,
    error,
    run
  }
}