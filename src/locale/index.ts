import enUS from './lang/en-US.json' // 英文
import zhCN from './lang/zh-CN.json' // 简体中文

import { useLocale } from 'uview-pro'

// 切换语言
export function useLang() {
  const { setLocale } = useLocale()

  // 切换语言
  function switchLang(lang: string, locale?: string) {
    // 切换uniapp语言
    locale && uni.setLocale(locale)
    uni.setStorageSync('UNI_LOCALE', locale)
    // 切换uView Pro语言
    setLocale(lang)
  }

  return {
    switchLang,
  }
}


export {
  enUS,
  zhCN,
}
