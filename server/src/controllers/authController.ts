import bcrypt from 'bcryptjs'
import type { Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import { UserModel } from '../models/User'
import type { AuthenticatedRequest, AuthenticatedUser } from '../middleware/authMiddleware'
import { HttpError } from '../utils/httpError'

const passwordSaltRounds = 10

function getJwtSecret() {
  const jwtSecret = process.env.JWT_SECRET

  if (!jwtSecret) {
    throw new HttpError(500, 'JWT_SECRET is not configured')
  }

  return jwtSecret
}

function createToken(userId: string) {
  return jwt.sign({ userId }, getJwtSecret(), { expiresIn: '7d' })
}

function serializeUser(user: AuthenticatedUser) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  }
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export async function register(request: Request, response: Response) {
  const { name, email, password } = request.body as {
    name?: unknown
    email?: unknown
    password?: unknown
  }

  if (typeof name !== 'string' || !name.trim()) {
    throw new HttpError(400, 'Name is required')
  }

  if (typeof email !== 'string' || !isValidEmail(email.trim())) {
    throw new HttpError(400, 'Valid email is required')
  }

  if (typeof password !== 'string' || password.length < 6) {
    throw new HttpError(400, 'Password must be at least 6 characters')
  }

  const normalizedEmail = email.trim().toLowerCase()
  const existingUser = await UserModel.findOne({ email: normalizedEmail })

  if (existingUser) {
    throw new HttpError(409, 'Email is already registered')
  }

  const passwordHash = await bcrypt.hash(password, passwordSaltRounds)
  const user = await UserModel.create({
    name: name.trim(),
    email: normalizedEmail,
    passwordHash,
    role: 'customer',
  })

  const serializedUser = serializeUser({
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
  })

  response.status(201).json({
    data: {
      user: serializedUser,
      token: createToken(serializedUser.id),
    },
  })
}

export async function login(request: Request, response: Response) {
  const { email, password } = request.body as {
    email?: unknown
    password?: unknown
  }

  if (typeof email !== 'string' || typeof password !== 'string') {
    throw new HttpError(400, 'Email and password are required')
  }

  const user = await UserModel.findOne({ email: email.trim().toLowerCase() }).select('+passwordHash')

  if (!user) {
    throw new HttpError(401, 'Invalid email or password')
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash)

  if (!passwordMatches) {
    throw new HttpError(401, 'Invalid email or password')
  }

  const serializedUser = serializeUser({
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
  })

  response.json({
    data: {
      user: serializedUser,
      token: createToken(serializedUser.id),
    },
  })
}

export async function getCurrentUser(request: Request, response: Response) {
  const authenticatedRequest = request as AuthenticatedRequest

  if (!authenticatedRequest.user) {
    throw new HttpError(401, 'Authentication required')
  }

  response.json({
    data: {
      user: serializeUser(authenticatedRequest.user),
    },
  })
}
