import { useUserStore } from '@/stores/user'

export interface RequestMeta {
  loading?: boolean
  toast?: boolean
}

export interface RequestOptions {
  url: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  data?: any
  header?: Record<string, any>
  meta?: RequestMeta
}

export interface RequestError {
  type: 'network' | 'http' | 'business'
  message: string
  statusCode?: number
  code?: number
  data?: any
}

const BASE_URL = 'https://api.example.com'

export function request<T = any>(options: RequestOptions): Promise<T> {
  const userStore = useUserStore()
  const meta = options.meta || {}

  // meta.loading && showLoading()

  return new Promise((resolve, reject) => {
    uni.request({
      url: BASE_URL + options.url,
      method: options.method || 'GET',
      data: options.data || {},
      header: {
        'Content-Type': 'application/json',
        Authorization: userStore.token || '',
        ...options.header,
      },

      success: (res) => {
        const { statusCode, data: rawData } = res as any

        // 登录失效
        if (statusCode === 401) {
          // handleLogout()
        }

        if (!(statusCode >= 200 && statusCode < 300)) {
          const errorMessage = `请求错误[${statusCode}]`
          meta.toast && showToast(errorMessage, 'error')
        }
        resolve(rawData as T)
      },

      fail: (err) => {
        handleNetworkError(err, meta, reject)
      },

      complete: () => {
        // meta.loading && hideLoading()
      },
    })
  })
}

function handleNetworkError(err: any, meta: any, reject: Function) {
  let message = '网络异常'

  if (err.errMsg?.includes('timeout')) {
    message = '请求超时'
  } else if (err.errMsg?.includes('fail')) {
    message = '网络连接失败'
  }

  meta.toast && showToast(message)

  reject({
    type: 'network',
    message,
    errMsg: err.errMsg,
  } as RequestError)
}

export function showToast(title: string, type: 'error' | 'success' = 'error') {
  uni.showToast({
    title,
    icon: 'none',
  })
}

export function showLoading(title = '加载中...') {
  uni.showLoading({ title, mask: true })
}

export function hideLoading() {
  uni.hideLoading()
}
