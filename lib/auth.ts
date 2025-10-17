// Authentication utilities

const TOKEN_KEY = "auth_token"
const USER_EMAIL_KEY = "user_email"

export function saveAuthToken(token: string, email: string) {
  if (typeof window !== "undefined") {
    localStorage.setItem(TOKEN_KEY, token)
    localStorage.setItem(USER_EMAIL_KEY, email)
  }
}

export function getAuthToken(): string | null {
  if (typeof window !== "undefined") {
    return localStorage.getItem(TOKEN_KEY)
  }
  return null
}

export function getUserEmail(): string | null {
  if (typeof window !== "undefined") {
    return localStorage.getItem(USER_EMAIL_KEY)
  }
  return null
}

export function clearAuth() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_EMAIL_KEY)
  }
}

export function isAuthenticated(): boolean {
  return getAuthToken() !== null
}
