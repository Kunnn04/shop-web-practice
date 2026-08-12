import type { NextFunction, Request, RequestHandler, Response } from 'express'
import jwt, { type JwtPayload } from 'jsonwebtoken'
import { UserModel } from '../models/User'
import { HttpError } from '../utils/httpError'

type AuthTokenPayload = JwtPayload & {
  userId?: string
}

export type AuthenticatedUser = {
  id: string
  name: string
  email: string
  role: string
}

export type AuthenticatedRequest = Request & {
  user?: AuthenticatedUser
}

function getJwtSecret() {
  const jwtSecret = process.env.JWT_SECRET

  if (!jwtSecret) {
    throw new HttpError(500, 'JWT_SECRET is not configured')
  }

  return jwtSecret
}

export const requireAuth: RequestHandler = async (request: Request, _response: Response, next: NextFunction) => {
  try {
    const authHeader = request.header('Authorization')

    if (!authHeader?.startsWith('Bearer ')) {
      throw new HttpError(401, 'Authentication required')
    }

    const token = authHeader.slice('Bearer '.length)
    const decoded = jwt.verify(token, getJwtSecret()) as AuthTokenPayload

    if (!decoded.userId) {
      throw new HttpError(401, 'Invalid authentication token')
    }

    const user = await UserModel.findById(decoded.userId)

    if (!user) {
      throw new HttpError(401, 'User not found')
    }

    ;(request as AuthenticatedRequest).user = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
    }

    next()
  } catch (error) {
    if (error instanceof HttpError) {
      next(error)
      return
    }

    next(new HttpError(401, 'Invalid authentication token'))
  }
}
