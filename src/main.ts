import { createSSRApp } from 'vue'
import App from './App.vue'
import * as Pinia from 'pinia'
import uViewPro from 'uview-pro'
import themes from '@/styles/uview-pro.theme'
import store from '@/stores'
import { enUS, zhCN } from '@/locale'

export function createApp() {
  const app = createSSRApp(App)
  app.use(uViewPro, {
    theme: {
      themes: themes,
      defaultTheme: 'dark',
      // defaultDarkMode: 'dark',
    },
    locale: {
      locales: [zhCN, enUS],
      defaultLocale: 'zh-CN',
    },
  })

  app.use(store)

  return {
    app,
    Pinia, // 此处必须将 Pinia 返回
  }
}
