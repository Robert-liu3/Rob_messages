import type { ApiDataResponse } from '@/src/api/types';

export type User = {
  id: number;
  username: string;
  email: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type SignupRequest = {
  username: string;
  email: string;
  password: string;
};

export type AuthUserResponse = ApiDataResponse<User>;
