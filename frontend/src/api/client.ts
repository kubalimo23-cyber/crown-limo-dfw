const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

let authToken: string | null = localStorage.getItem('auth_token')

export function setAuthToken(token: string) {
  authToken = token
  localStorage.setItem('auth_token', token)
}

export function removeAuthToken() {
  authToken = null
  localStorage.removeItem('auth_token')
}

function getHeaders(includeAuth = false) {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  }

  if (includeAuth && authToken) {
    headers['Authorization'] = `Bearer ${authToken}`
  }

  return headers
}

async function handleResponse(response: Response) {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Unknown error' }))
    throw new Error(error.error || error.message || 'API error')
  }
  return response.json().catch(() => ({}))
}

// Auth API
export const authAPI = {
  register: async (email: string, password: string, name: string, phone: string) => {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ email, password, name, phone }),
    })
    const data = await handleResponse(response)
    if (data.token) {
      setAuthToken(data.token)
    }
    return data
  },

  login: async (email: string, password: string) => {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ email, password }),
    })
    const data = await handleResponse(response)
    if (data.token) {
      setAuthToken(data.token)
    }
    return data
  },

  getMe: async () => {
    const response = await fetch(`${API_URL}/auth/me`, {
      headers: getHeaders(true),
    })
    return handleResponse(response)
  },

  logout: () => {
    removeAuthToken()
  },
}

// Vehicles API
export const vehiclesAPI = {
  getAll: async () => {
    const response = await fetch(`${API_URL}/vehicles`)
    return handleResponse(response)
  },

  getById: async (id: number) => {
    const response = await fetch(`${API_URL}/vehicles/${id}`)
    return handleResponse(response)
  },

  getAvailable: async (capacity: number) => {
    const response = await fetch(`${API_URL}/vehicles/available/${capacity}`)
    return handleResponse(response)
  },
}

// Bookings API
export const bookingsAPI = {
  create: async (bookingData: any) => {
    const response = await fetch(`${API_URL}/bookings`, {
      method: 'POST',
      headers: getHeaders(true),
      body: JSON.stringify(bookingData),
    })
    return handleResponse(response)
  },

  getMyBookings: async () => {
    const response = await fetch(`${API_URL}/bookings/my-bookings`, {
      headers: getHeaders(true),
    })
    return handleResponse(response)
  },

  getById: async (id: number) => {
    const response = await fetch(`${API_URL}/bookings/${id}`, {
      headers: getHeaders(true),
    })
    return handleResponse(response)
  },

  update: async (id: number, updates: any) => {
    const response = await fetch(`${API_URL}/bookings/${id}`, {
      method: 'PUT',
      headers: getHeaders(true),
      body: JSON.stringify(updates),
    })
    return handleResponse(response)
  },

  cancel: async (id: number) => {
    const response = await fetch(`${API_URL}/bookings/${id}/cancel`, {
      method: 'POST',
      headers: getHeaders(true),
    })
    return handleResponse(response)
  },
}

// Users API
export const usersAPI = {
  getProfile: async () => {
    const response = await fetch(`${API_URL}/users/profile`, {
      headers: getHeaders(true),
    })
    return handleResponse(response)
  },

  updateProfile: async (updates: any) => {
    const response = await fetch(`${API_URL}/users/profile`, {
      method: 'PUT',
      headers: getHeaders(true),
      body: JSON.stringify(updates),
    })
    return handleResponse(response)
  },
}

export function isAuthenticated() {
  return !!authToken
}

export function getAuthToken() {
  return authToken
}
