import { ProductSection } from '../ProductSection'
import type { ProductSectionItem } from '../ProductSection'

type TopSellingProps = {
  products: ProductSectionItem[]
  isLoading?: boolean
  error?: string
}

export function TopSelling({ products, isLoading, error }: TopSellingProps) {
  return <ProductSection title="TOP SELLING" products={products} withDivider isLoading={isLoading} error={error} />
}
