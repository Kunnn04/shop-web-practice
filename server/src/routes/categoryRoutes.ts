import { Router } from 'express'
import { getCategories } from '../controllers/categoryController'
import { asyncHandler } from '../utils/asyncHandler'

export const categoryRoutes = Router()

categoryRoutes.get('/', asyncHandler(getCategories))
