import type { Request, Response } from 'express'
import mongoose from 'mongoose'

export function getHealth(_request: Request, response: Response) {
  response.status(200).json({
    status: 'ok',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
  })
}
