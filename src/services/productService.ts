import { products as localProducts } from '../data/products'
import type {
  Product,
  ProductCategory,
  ProductColor,
  ProductDressStyle,
  ProductFilterColor,
  ProductFilterSize,
  ProductReview,
  ProductSize,
} from '../types/product'
import { apiGet } from './apiClient'

export type ProductQueryParams = {
  search?: string
  category?: ProductCategory
  dressStyle?: ProductDressStyle
  color?: ProductFilterColor
  size?: ProductFilterSize
  maxPrice?: number
  sort?: 'popular' | 'price-asc' | 'price-desc' | 'latest'
}

type APIProduct = {
  _id: string
  slug: string
  name: string
  price: number
  originalPrice?: number
  discount?: number | string
  rating: number
  reviewCount?: number
  images: string[]
  description?: string
  colors?: ProductColor[]
  sizes?: string[] | ProductSize[]
  category?: ProductCategory
  dressStyle?: ProductDressStyle
  filterColors?: ProductFilterColor[]
  filterSizes?: ProductFilterSize[]
  createdAt?: string
  updatedAt?: string
  __v?: number
}

type ProductsResponse = {
  data: APIProduct[]
  meta?: {
    count: number
  }
}

type ProductResponse = {
  data: APIProduct
}

const localProductsBySlug = new Map(localProducts.map((product) => [product.slug, product]))
const localAssetByPath = new Map<string, string>()

for (const product of localProducts) {
  const canonicalPaths =
    product.slug === 'one-life-graphic-t-shirt'
      ? [
          'src/assets/images/products/one-life-graphic-t-shirt/front.png',
          'src/assets/images/products/one-life-graphic-t-shirt/back.png',
          'src/assets/images/products/one-life-graphic-t-shirt/model.png',
        ]
      : [`src/assets/images/products/${product.slug}.png`]

  product.images.forEach((image, index) => {
    const canonicalPath = canonicalPaths[index]

    if (canonicalPath) {
      localAssetByPath.set(canonicalPath, image)
    }
  })
}

function buildProductQueryString(params?: ProductQueryParams) {
  const query = new URLSearchParams()

  if (!params) {
    return ''
  }

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== '') {
      query.set(key, String(value))
    }
  })

  const queryString = query.toString()
  return queryString ? `?${queryString}` : ''
}

function normalizeDiscount(discount: APIProduct['discount']) {
  if (discount === undefined) {
    return undefined
  }

  return typeof discount === 'number' ? `-${discount}%` : discount
}

function normalizeSizes(sizes: APIProduct['sizes']): ProductSize[] | undefined {
  if (!sizes?.length) {
    return undefined
  }

  return sizes.map((size) => {
    if (typeof size === 'string') {
      return {
        id: size,
        label: size
          .split('-')
          .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
          .join('-'),
      }
    }

    return size
  })
}

function resolveImages(apiProduct: APIProduct) {
  const localProduct = localProductsBySlug.get(apiProduct.slug)
  const resolvedImages = apiProduct.images
    .map((image) => localAssetByPath.get(image) ?? localAssetByPath.get(image.replace(/\\/g, '/')) ?? image)
    .filter(Boolean)

  return resolvedImages.length ? resolvedImages : (localProduct?.images ?? [])
}

function mapApiProduct(apiProduct: APIProduct): Product {
  const localProduct = localProductsBySlug.get(apiProduct.slug)
  const reviews = localProduct?.reviews as ProductReview[] | undefined

  return {
    id: apiProduct.slug,
    slug: apiProduct.slug,
    name: apiProduct.name,
    images: resolveImages(apiProduct),
    imageLabels: localProduct?.imageLabels,
    price: apiProduct.price,
    originalPrice: apiProduct.originalPrice,
    discount: normalizeDiscount(apiProduct.discount),
    rating: apiProduct.rating,
    reviewCount: apiProduct.reviewCount ?? reviews?.length,
    category: apiProduct.category,
    dressStyle: apiProduct.dressStyle,
    filterColors: apiProduct.filterColors,
    filterSizes: apiProduct.filterSizes,
    createdAt: apiProduct.createdAt,
    description: apiProduct.description,
    colors: apiProduct.colors,
    sizes: normalizeSizes(apiProduct.sizes),
    reviews,
  }
}

export async function getProducts(params?: ProductQueryParams) {
  const response = await apiGet<ProductsResponse>(`/products${buildProductQueryString(params)}`)

  return {
    products: response.data.map(mapApiProduct),
    count: response.meta?.count ?? response.data.length,
  }
}

export async function getProductBySlug(slug: string) {
  const response = await apiGet<ProductResponse>(`/products/${encodeURIComponent(slug)}`)

  return mapApiProduct(response.data)
}

export function selectProductsBySlugs(products: Product[], slugs: string[]) {
  const productsBySlug = new Map(products.map((product) => [product.slug, product]))

  return slugs.flatMap((slug) => {
    const product = productsBySlug.get(slug)
    return product ? [product] : []
  })
}

export async function getProductsBySlugs(slugs: string[]) {
  const response = await getProducts()

  return selectProductsBySlugs(response.products, slugs)
}
