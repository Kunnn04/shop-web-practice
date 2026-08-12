import { createSelector, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../index'
import { loadCart } from './cartStorage'

export type CartItem = {
  productId: string
  quantity: number
  selectedColor?: string
  selectedSize?: string
}

type CartState = {
  items: CartItem[]
}

const initialState: CartState = {
  items: loadCart(),
}

type AddItemPayload = CartItem
type ItemIdentityPayload = Omit<CartItem, 'quantity'>

function isSameCartItem(item: CartItem, payload: ItemIdentityPayload) {
  return item.productId === payload.productId && item.selectedColor === payload.selectedColor && item.selectedSize === payload.selectedSize
}

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<AddItemPayload>) => {
      const quantity = Math.max(1, action.payload.quantity)
      const existingItem = state.items.find((item) => isSameCartItem(item, action.payload))

      if (existingItem) {
        existingItem.quantity += quantity
        return
      }

      state.items.push({ ...action.payload, quantity })
    },
    removeItem: (state, action: PayloadAction<ItemIdentityPayload>) => {
      state.items = state.items.filter((item) => !isSameCartItem(item, action.payload))
    },
    increaseQuantity: (state, action: PayloadAction<ItemIdentityPayload>) => {
      const item = state.items.find((cartItem) => isSameCartItem(cartItem, action.payload))

      if (item) {
        item.quantity += 1
      }
    },
    decreaseQuantity: (state, action: PayloadAction<ItemIdentityPayload>) => {
      const item = state.items.find((cartItem) => isSameCartItem(cartItem, action.payload))

      if (item) {
        item.quantity = Math.max(1, item.quantity - 1)
      }
    },
    clearCart: (state) => {
      state.items = []
    },
  },
})

export const { addItem, removeItem, increaseQuantity, decreaseQuantity, clearCart } = cartSlice.actions

export const selectCartItems = (state: RootState) => state.cart.items

export const selectCartItemCount = createSelector([selectCartItems], (items) => items.reduce((count, item) => count + item.quantity, 0))

export default cartSlice.reducer
