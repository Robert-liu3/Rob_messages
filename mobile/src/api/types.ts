export type ApiErrorResponse = {
  errors?: Record<string, string | string[]>;
};

export type ApiDataResponse<T> = {
  data: T;
};

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
