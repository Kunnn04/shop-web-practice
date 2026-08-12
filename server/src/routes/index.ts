import { Router } from 'express'
import { authRoutes } from './authRoutes'
import { cartRoutes } from './cartRoutes'
import { categoryRoutes } from './categoryRoutes'
import { healthRoutes } from './healthRoutes'
import { productRoutes } from './productRoutes'

export const apiRoutes = Router()

apiRoutes.use('/auth', authRoutes)
apiRoutes.use('/cart', cartRoutes)
apiRoutes.use('/categories', categoryRoutes)
apiRoutes.use('/health', healthRoutes)
apiRoutes.use('/products', productRoutes)
