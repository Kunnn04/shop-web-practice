import type { ProductCardProps } from '../components/product/ProductCard'
import type { Product } from '../types/product'

export type ProductCardItem = ProductCardProps & {
  id: string
}

export function toProductCardItem(product: Product): ProductCardItem {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    image: product.images[0],
    rating: product.rating,
    ratingText: `${product.rating}/5`,
    currentPrice: product.price,
    originalPrice: product.originalPrice,
    discount: product.discount,
  }
}
