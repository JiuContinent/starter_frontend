import { request } from '@/api/client'
import type { SystemHealth } from '@/types/tools/system'

export const systemApi = {
  getHealth(): Promise<SystemHealth> {
    return request<SystemHealth>({
      url: '/api/system/health',
      method: 'GET',
    })
  },
}
