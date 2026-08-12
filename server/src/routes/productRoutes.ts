import { Router } from 'express'
import { getProductBySlug, getProducts } from '../controllers/productController'
import { asyncHandler } from '../utils/asyncHandler'

export const productRoutes = Router()

productRoutes.get('/', asyncHandler(getProducts))
productRoutes.get('/:slug', asyncHandler(getProductBySlug))
