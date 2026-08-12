import { apiGet, apiPost } from './apiClient'

export type AuthUser = {
  id: string
  name: string
  email: string
  role: string
}

type AuthResponse = {
  data: {
    user: AuthUser
    token: string
  }
}

type MeResponse = {
  data: {
    user: AuthUser
  }
}

export type RegisterPayload = {
  name: string
  email: string
  password: string
}

export type LoginPayload = {
  email: string
  password: string
}

export function register(payload: RegisterPayload) {
  return apiPost<AuthResponse>('/auth/register', payload)
}

export function login(payload: LoginPayload) {
  return apiPost<AuthResponse>('/auth/login', payload)
}

export function getMe() {
  return apiGet<MeResponse>('/auth/me')
}
