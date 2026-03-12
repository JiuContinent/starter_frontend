import i18n from '@/i18n'

export function t(key: string): string {
  return i18n.global.t(key) as string
}
