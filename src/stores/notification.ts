import { ref } from 'vue'
import { defineStore } from 'pinia'

export type NotificationTone = 'info' | 'success' | 'warning' | 'error'

export interface NotificationItem {
  id: string
  title: string
  message: string
  tone: NotificationTone
}

let seed = 0

export const useNotificationStore = defineStore('notification', () => {
  const items = ref<NotificationItem[]>([])

  function remove(id: string) {
    items.value = items.value.filter((item) => item.id !== id)
  }

  function push(payload: Omit<NotificationItem, 'id'> & { duration?: number }) {
    seed += 1

    const id = `notice-${seed}`
    items.value = [
      {
        id,
        title: payload.title,
        message: payload.message,
        tone: payload.tone,
      },
      ...items.value,
    ].slice(0, 4)

    window.setTimeout(() => {
      remove(id)
    }, payload.duration ?? 2600)
  }

  return {
    items,
    push,
    remove,
  }
})
