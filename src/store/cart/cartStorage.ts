import type { CartItem } from './cartSlice'

export const cartStorageKey = 'shopco_cart'

function isValidCartItem(item: unknown): item is CartItem {
  if (!item || typeof item !== 'object') {
    return false
  }

  const candidate = item as Partial<CartItem>
  const hasValidRequiredFields = typeof candidate.productId === 'string' && typeof candidate.quantity === 'number' && candidate.quantity > 0
  const hasValidColor = candidate.selectedColor === undefined || typeof candidate.selectedColor === 'string'
  const hasValidSize = candidate.selectedSize === undefined || typeof candidate.selectedSize === 'string'

  return hasValidRequiredFields && hasValidColor && hasValidSize
}

function canUseLocalStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
}

export function loadCart() {
  if (!canUseLocalStorage()) {
    return []
  }

  try {
    const rawCart = window.localStorage.getItem(cartStorageKey)

    if (!rawCart) {
      return []
    }

    const parsedCart: unknown = JSON.parse(rawCart)

    if (!Array.isArray(parsedCart) || !parsedCart.every(isValidCartItem)) {
      return []
    }

    return parsedCart
  } catch {
    return []
  }
}

export function saveCart(items: CartItem[]) {
  if (!canUseLocalStorage()) {
    return
  }

  try {
    window.localStorage.setItem(cartStorageKey, JSON.stringify(items))
  } catch {
    // Persistence is best-effort; Redux state remains the source for the live UI.
  }
}
