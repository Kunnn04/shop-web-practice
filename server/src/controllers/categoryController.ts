import type { Request, Response } from 'express'
import { ProductModel } from '../models/Product'

export async function getCategories(_request: Request, response: Response) {
  const categories = await ProductModel.distinct('category')
  const normalizedCategories = categories.filter((category): category is string => typeof category === 'string' && category.length > 0)

  response.json({
    data: normalizedCategories.sort(),
    meta: {
      count: normalizedCategories.length,
    },
  })
}
