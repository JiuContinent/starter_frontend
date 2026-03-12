import axios from 'axios'
import type { APIResponse } from '@/types/api'
import { appConfig } from '@/config'

let getBaseURLGetter: () => string = () => appConfig.apiBaseUrl

export function bindAppStore(getter: () => string) {
  getBaseURLGetter = getter
}

export function getBaseURL(): string {
  return getBaseURLGetter()
}

const client = axios.create({
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

client.interceptors.request.use((config) => {
  config.baseURL = getBaseURL()
  return config
})

client.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.message

      return Promise.reject(
        new Error(typeof message === 'string' ? message : error.message || '请求失败')
      )
    }

    return Promise.reject(error instanceof Error ? error : new Error('请求失败'))
  }
)

export function unwrapApiResponse<T>(body: APIResponse<T>): T {
  if (body.code !== 200 || body.status !== 'success') {
    throw new Error(body.message || '请求失败')
  }

  if (body.data == null) {
    throw new Error('接口返回成功，但 data 为空')
  }

  return body.data
}

export async function request<T>(
  config: Parameters<typeof client.request>[0]
): Promise<T> {
  const response = await client.request<APIResponse<T>>(config)
  return unwrapApiResponse(response.data)
}

export async function rawRequest<T>(
  config: Parameters<typeof client.request>[0]
): Promise<T> {
  const response = await client.request<T>(config)
  return response.data
}

export default client
