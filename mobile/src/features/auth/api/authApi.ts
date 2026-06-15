import { apiRequest } from '@/src/api/client';
import type { AuthUserResponse, LoginRequest, SignupRequest, User } from '../models/auth.models';

const AUTH_ENDPOINTS = {
  login: '/api/login',
  signup: '/api/signup',
} as const;

export async function loginUser(payload: LoginRequest): Promise<User> {
  const response = await apiRequest<AuthUserResponse, LoginRequest>(AUTH_ENDPOINTS.login, {
    method: 'POST',
    body: payload,
  });

  return response.data;
}

export async function signupUser(payload: SignupRequest): Promise<User> {
  const response = await apiRequest<AuthUserResponse, SignupRequest>(AUTH_ENDPOINTS.signup, {
    method: 'POST',
    body: payload,
  });

  return response.data;
}
