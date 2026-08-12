import { Router } from 'express'
import { getCart, updateCart } from '../controllers/cartController'
import { requireAuth } from '../middleware/authMiddleware'
import { asyncHandler } from '../utils/asyncHandler'

export const cartRoutes = Router()

cartRoutes.get('/', requireAuth, asyncHandler(getCart))
cartRoutes.put('/', requireAuth, asyncHandler(updateCart))
