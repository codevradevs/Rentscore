const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001/api'

const getToken = () => localStorage.getItem('token')

const headers = (extra: Record<string, string> = {}) => ({
  'Content-Type': 'application/json',
  ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
  ...extra,
})

const request = async (path: string, options: RequestInit = {}) => {
  const res = await fetch(`${BASE}${path}`, { ...options, headers: headers() })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Request failed')
  return data
}

// Auth
export const authApi = {
  register: (body: object) => request('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  login: (body: object) => request('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  me: () => request('/auth/me'),
}

// Properties
export const propertiesApi = {
  getAll: (params: Record<string, string> = {}) => {
    const qs = new URLSearchParams(params).toString()
    return request(`/properties${qs ? `?${qs}` : ''}`)
  },
  getOne: (id: string) => request(`/properties/${id}`),
  getMine: () => request('/properties/landlord/mine'),
  create: (formData: FormData) =>
    fetch(`${BASE}/properties`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${getToken()}` },
      body: formData,
    }).then(async (r) => { const d = await r.json(); if (!r.ok) throw new Error(d.message); return d }),
  update: (id: string, body: object) => request(`/properties/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  delete: (id: string) => request(`/properties/${id}`, { method: 'DELETE' }),
}

// Tenant
export const tenantApi = {
  getProfile: () => request('/tenant/profile'),
  getPublic: (userId: string) => request(`/tenant/${userId}`),
  addHistory: (body: object) => request('/tenant/history', { method: 'POST', body: JSON.stringify(body) }),
  updateVerify: (body: object) => request('/tenant/verify', { method: 'PATCH', body: JSON.stringify(body) }),
}

// Reviews & Viewings
export const reviewsApi = {
  create: (body: object) => request('/reviews', { method: 'POST', body: JSON.stringify(body) }),
  getForUser: (userId: string) => request(`/reviews/user/${userId}`),
  getTestimonials: () => request('/reviews/testimonials'),
  requestViewing: (body: object) => request('/reviews/viewing', { method: 'POST', body: JSON.stringify(body) }),
  getMyViewings: () => request('/reviews/viewings/mine'),
  updateViewing: (id: string, status: string) => request(`/reviews/viewing/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }),
}
