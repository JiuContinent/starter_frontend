import { ref } from 'vue'

export type OperationLogLevel = 'info' | 'success' | 'warning' | 'error'

export interface OperationLogEntry {
  id: string
  level: OperationLogLevel
  message: string
  createdAt: string
}

const entries = ref<OperationLogEntry[]>([])
let seed = 0

function push(level: OperationLogLevel, message: string) {
  seed += 1

  entries.value = [
    {
      id: `log-${seed}`,
      level,
      message,
      createdAt: new Date().toISOString(),
    },
    ...entries.value,
  ].slice(0, 40)
}

export function useOperationLog() {
  return {
    entries,
    info: (message: string) => push('info', message),
    success: (message: string) => push('success', message),
    warning: (message: string) => push('warning', message),
    error: (message: string) => push('error', message),
    clear: () => {
      entries.value = []
    },
  }
}
