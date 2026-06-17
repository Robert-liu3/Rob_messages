import { API_BASE_URL } from '@/src/config/env';
import type { ApiErrorResponse, HttpMethod } from './types';

type ApiRequestOptions<TBody = unknown> = {
  method?: HttpMethod;
  body?: TBody;
  signal?: AbortSignal;
};

export class ApiError extends Error {
  status: number;
  messages: string[];

  constructor(status: number, messages: string[]) {
    super(messages.join('\n'));
    this.name = 'ApiError';
    this.status = status;
    this.messages = messages;
  }
}

export async function apiRequest<TResponse, TBody = unknown>(
  path: string,
  options: ApiRequestOptions<TBody> = {}
): Promise<TResponse> {
  const url = `${API_BASE_URL}${path}`;
  const method = options.method ?? 'GET';

  console.log('API request:', method, url);

  let response: Response;

  try {
    response = await fetch(url, {
      method,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
      signal: options.signal,
    });
  } catch (error) {
    console.log('API network error:', error);
    throw error;
  }

  console.log('API response:', response.status, url);

  const payload = await parseJson(response);

  if (!response.ok) {
    throw new ApiError(response.status, getErrorMessages(payload));
  }

  return payload as TResponse;
}

async function parseJson(response: Response): Promise<unknown> {
  if (response.status === 204) return null;

  return response.json().catch(() => null);
}

function getErrorMessages(payload: unknown): string[] {
  const data = payload as ApiErrorResponse | null;

  if (!data?.errors) return ['Something went wrong.'];

  return Object.entries(data.errors).flatMap(([field, messages]) => {
    const messageList = Array.isArray(messages) ? messages : [messages];

    if (field === 'detail') return messageList;

    return messageList.map((message) => `${humanize(field)} ${message}`);
  });
}

function humanize(value: string): string {
  return value.replaceAll('_', ' ');
}
