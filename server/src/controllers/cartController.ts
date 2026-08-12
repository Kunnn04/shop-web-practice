import type { Request, Response } from 'express'
import { CartModel } from '../models/Cart'
import type { AuthenticatedRequest } from '../middleware/authMiddleware'
import { HttpError } from '../utils/httpError'

type CartItemInput = {
  productId: string
  quantity: number
  selectedColor?: string
  selectedSize?: string
}

function getAuthenticatedUserId(request: Request) {
  const authenticatedRequest = request as AuthenticatedRequest

  if (!authenticatedRequest.user) {
    throw new HttpError(401, 'Authentication required')
  }

  return authenticatedRequest.user.id
}

function parseCartItems(value: unknown): CartItemInput[] {
  if (!Array.isArray(value)) {
    throw new HttpError(400, 'Cart items must be an array')
  }

  return value.map((item) => {
    const candidate = item as Partial<CartItemInput>

    if (typeof candidate.productId !== 'string' || !candidate.productId.trim()) {
      throw new HttpError(400, 'Cart item productId is required')
    }

    if (typeof candidate.quantity !== 'number' || !Number.isFinite(candidate.quantity) || candidate.quantity < 1) {
      throw new HttpError(400, 'Cart item quantity must be greater than 0')
    }

    return {
      productId: candidate.productId.trim(),
      quantity: Math.floor(candidate.quantity),
      ...(typeof candidate.selectedColor === 'string' && candidate.selectedColor ? { selectedColor: candidate.selectedColor } : {}),
      ...(typeof candidate.selectedSize === 'string' && candidate.selectedSize ? { selectedSize: candidate.selectedSize } : {}),
    }
  })
}

export async function getCart(request: Request, response: Response) {
  const userId = getAuthenticatedUserId(request)
  const cart = await CartModel.findOne({ userId })

  response.json({
    data: {
      items: cart?.items ?? [],
    },
  })
}

export async function updateCart(request: Request, response: Response) {
  const userId = getAuthenticatedUserId(request)
  const { items } = request.body as { items?: unknown }
  const parsedItems = parseCartItems(items)

  const cart = await CartModel.findOneAndUpdate(
    { userId },
    { $set: { items: parsedItems } },
    { new: true, upsert: true, setDefaultsOnInsert: true },
  )

  response.json({
    data: {
      items: cart.items,
    },
  })
}
