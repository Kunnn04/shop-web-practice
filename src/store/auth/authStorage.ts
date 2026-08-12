export const authTokenStorageKey = 'shopco_token'

function canUseLocalStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
}

export function getToken() {
  if (!canUseLocalStorage()) {
    return null
  }

  return window.localStorage.getItem(authTokenStorageKey)
}

export function setToken(token: string) {
  if (!canUseLocalStorage()) {
    return
  }

  window.localStorage.setItem(authTokenStorageKey, token)
}

export function removeToken() {
  if (!canUseLocalStorage()) {
    return
  }

  window.localStorage.removeItem(authTokenStorageKey)
}
