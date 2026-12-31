import { CONTACT_FORM_URL } from '../config'
import type { AdminUser, PortfolioData } from '../types/portfolio'

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const { headers, ...rest } = init || {}
  const response = await fetch(`${API_BASE}${path}`, {
    ...rest,
    headers: {
      'Content-Type': 'application/json',
      ...(headers || {}),
    },
  })

  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(data.error || `Request failed with status ${response.status}`)
  }
  return data as T
}

export function fetchPortfolio() {
  return request<PortfolioData>('/api/portfolio')
}

export function submitContactMessage(payload: {
  name: string
  email: string
  subject: string
  message: string
}) {
  return request<{ message: string; id: string; createdAt: string }>('/api/contact', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

/** Emails a message to the site owner through Formspree. Throws unless it was accepted. */
export async function emailContactMessage(payload: { name: string; email: string; message: string; _gotcha: string }) {
  const response = await fetch(CONTACT_FORM_URL, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, subject: `Portfolio message from ${payload.name}` }),
    signal: AbortSignal.timeout(20000),
  })
  if (!response.ok) throw new Error(`The message was not accepted (${response.status})`)
}

export function loginAdmin(email: string, password: string) {
  return request<{ token: string; user: AdminUser }>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
}

export function fetchCurrentAdmin(token: string) {
  return request<{ user: AdminUser }>('/api/auth/me', {
    headers: { Authorization: `Bearer ${token}` },
  })
}

export function adminRequest<T>(
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
  path: string,
  token: string,
  body?: unknown
) {
  return request<T>(path, {
    method,
    headers: { Authorization: `Bearer ${token}` },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })
}
