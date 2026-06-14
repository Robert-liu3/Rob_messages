import { apiRequest } from './client'
import type { LoginParams, SignUpParams } from '../models/auth'
import type { User, UserResponse } from '../models/user'

export async function signUp(params: SignUpParams): Promise<User> {
  const response = await apiRequest<UserResponse>('/api/signup', {
    method: 'POST',
    body: params,
  })

  return response.data
}

export async function login(params: LoginParams): Promise<User> {
  const response = await apiRequest<UserResponse>('/api/login', {
    method: 'POST',
    body: params,
  })

  return response.data
}
