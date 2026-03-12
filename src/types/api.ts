export type APIStatus = 'success' | 'failed'

export interface APIResponse<T> {
  code: number
  status: APIStatus
  message: string
  data: T | null
}
