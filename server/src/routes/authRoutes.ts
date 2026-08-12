import { Router } from 'express'
import { getCurrentUser, login, register } from '../controllers/authController'
import { requireAuth } from '../middleware/authMiddleware'
import { asyncHandler } from '../utils/asyncHandler'

export const authRoutes = Router()

authRoutes.post('/register', asyncHandler(register))
authRoutes.post('/login', asyncHandler(login))
authRoutes.get('/me', requireAuth, asyncHandler(getCurrentUser))
