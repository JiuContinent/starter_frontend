import { createI18n } from 'vue-i18n'
import zh from '@/locales/zh'
import en from '@/locales/en'

export type Locale = 'zh' | 'en'

const savedLocale = (localStorage.getItem('locale') as Locale) || 'zh'

const i18n = createI18n({
  legacy: false,
  locale: savedLocale,
  fallbackLocale: 'zh',
  messages: {
    zh,
    en,
  },
})

export default i18n
