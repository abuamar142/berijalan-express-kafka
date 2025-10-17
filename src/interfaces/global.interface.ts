export interface IGlobalResponse<T = unknown> {
  status: boolean
  message?: string
  data?: T | []
  error?: TGlobalErrorMsg
  pagination?: IPaginationResponse
}

export type TGlobalErrorMsg =
  | {
      [key: string]: string
    }
  | string
  | string[]
  | undefined

export interface IPaginationResponse {
  current_page: number | null
  total_page: number | null
  total_data: number | null
  limit: number | null
}

export interface IServiceError extends Error {
  status_code?: number
  errors?: TGlobalErrorMsg
}

export interface IHandleErrorProps {
  message: string
  status_code: number
  errors?: { [key: string]: string } | string[] | string
}
