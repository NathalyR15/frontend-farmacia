import api from './api'

const TOKEN_KEY = 'farmacia_token'
const USER_KEY = 'farmacia_usuario'

export async function login(usuario, password) {
  const { data } = await api.post('/auth/login', { usuario, password })
  localStorage.setItem(TOKEN_KEY, data.data.token)
  localStorage.setItem(USER_KEY, JSON.stringify(data.data.usuario))
  return data.data.usuario
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function getUsuarioActual() {
  const raw = localStorage.getItem(USER_KEY)
  return raw ? JSON.parse(raw) : null
}

export function isAuthenticated() {
  return !!getToken()
}
