import store from '../store.js'

const SIGNIN_URL = 'https://01.tomorrow-school.ai/api/auth/signin'

export async function login(identifier, password) {
  const credentials = btoa(`${identifier}:${password}`)

  const response = await fetch(SIGNIN_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${credentials}`
    }
  })

  if (!response.ok) {
    throw new Error('Invalid credentials')
  }

  const token = await response.json()
  store.setToken(token)
  return token
}

export function logout() {
  store.clearToken()
}