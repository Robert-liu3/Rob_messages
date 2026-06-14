export type ApiErrorBody = {
  errors?: Record<string, string | string[]>
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? ''

export class ApiError extends Error {
  status: number
  errors: string[]

  constructor(status: number, errors: string[]) {
    super(errors.join('\n'))
    this.name = 'ApiError'
    this.status = status
    this.errors = errors
  }
}

type RequestOptions = {
  method?: string
  body?: unknown
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: options.method ?? 'GET',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  })

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    throw new ApiError(response.status, getErrorMessages(data))
  }

  return data as T
}

function getErrorMessages(data: ApiErrorBody | null): string[] {
  if (!data?.errors) return ['Something went wrong']

  return Object.entries(data.errors).flatMap(([field, messages]) => {
    const messageList = Array.isArray(messages) ? messages : [messages]

    if (field === 'detail') return messageList

    return messageList.map((message) => `${humanize(field)} ${message}`)
  })
}

function humanize(value: string): string {
  return value.replaceAll('_', ' ')
}
