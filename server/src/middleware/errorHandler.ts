import type { ErrorRequestHandler } from 'express'
import { HttpError } from '../utils/httpError'

export const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
  console.error(error)

  const statusCode = error instanceof HttpError ? error.statusCode : 500
  const message = error instanceof HttpError ? error.message : 'Internal server error'

  response.status(statusCode).json({
    error: {
      message,
    },
  })
}
