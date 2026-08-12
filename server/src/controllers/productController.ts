import type { Request, Response } from 'express'
import type { SortOrder } from 'mongoose'
import { ProductModel } from '../models/Product'
import { HttpError } from '../utils/httpError'

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function getSingleQueryValue(value: unknown) {
  if (Array.isArray(value)) {
    return typeof value[0] === 'string' ? value[0].trim() : undefined
  }

  return typeof value === 'string' ? value.trim() : undefined
}

function buildProductFilter(query: Request['query']) {
  const filter: Record<string, unknown> = {}
  const search = getSingleQueryValue(query.search)
  const category = getSingleQueryValue(query.category)
  const dressStyle = getSingleQueryValue(query.dressStyle)
  const color = getSingleQueryValue(query.color)
  const size = getSingleQueryValue(query.size)
  const maxPrice = getSingleQueryValue(query.maxPrice)

  if (search) {
    filter.name = { $regex: escapeRegExp(search), $options: 'i' }
  }

  if (category) {
    filter.category = category
  }

  if (dressStyle) {
    filter.dressStyle = dressStyle
  }

  if (color) {
    filter.filterColors = color
  }

  if (size) {
    filter.filterSizes = size
  }

  if (maxPrice) {
    const parsedMaxPrice = Number(maxPrice)

    if (!Number.isNaN(parsedMaxPrice)) {
      filter.price = { $lte: parsedMaxPrice }
    }
  }

  return filter
}

function buildProductSort(sortValue: string | undefined): Record<string, SortOrder> {
  switch (sortValue) {
    case 'price-asc':
      return { price: 1 }
    case 'price-desc':
      return { price: -1 }
    case 'latest':
      return { createdAt: -1 }
    case 'popular':
    default:
      return { rating: -1 }
  }
}

export async function getProducts(request: Request, response: Response) {
  const filter = buildProductFilter(request.query)
  const sort = buildProductSort(getSingleQueryValue(request.query.sort))
  const products = await ProductModel.find(filter).sort(sort)

  response.json({
    data: products,
    meta: {
      count: products.length,
    },
  })
}

export async function getProductBySlug(request: Request, response: Response) {
  const product = await ProductModel.findOne({ slug: request.params.slug })

  if (!product) {
    throw new HttpError(404, 'Product not found')
  }

  response.json({
    data: product,
  })
}
