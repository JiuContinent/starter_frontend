import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import i18n, { type Locale } from '@/i18n'
import { appConfig } from '@/config'

export type Theme = 'light' | 'dark' | 'gray' | 'tech-blue'

export const useAppStore = defineStore('app', () => {
  const apiServer = ref(localStorage.getItem('apiServer') || appConfig.apiBaseUrl)
  const sidebarCollapsed = ref(false)

  const savedTheme = localStorage.getItem('theme') as Theme | null
  const theme = ref<Theme>(savedTheme || 'tech-blue')
  const locale = ref<Locale>((localStorage.getItem('locale') as Locale) || 'zh')

  const darkMode = computed({
    get: () => theme.value === 'dark',
    set: (value: boolean) => {
      theme.value = value ? 'dark' : 'light'
    },
  })

  function applyTheme(nextTheme: Theme) {
    document.documentElement.setAttribute('data-theme', nextTheme)
  }

  watch(apiServer, (value) => {
    localStorage.setItem('apiServer', value)
  })

  watch(
    theme,
    (value) => {
      localStorage.setItem('theme', value)
      applyTheme(value)
    },
    { immediate: true }
  )

  watch(locale, (value) => {
    localStorage.setItem('locale', value)
    const global = i18n.global as unknown as { locale: { value: string } }
    global.locale.value = value
  })

  return {
    apiServer,
    sidebarCollapsed,
    theme,
    darkMode,
    locale,
  }
})
