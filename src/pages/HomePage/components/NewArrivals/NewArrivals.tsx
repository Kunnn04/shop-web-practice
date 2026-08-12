import { ProductSection } from '../ProductSection'
import type { ProductSectionItem } from '../ProductSection'

type NewArrivalsProps = {
  products: ProductSectionItem[]
  isLoading?: boolean
  error?: string
}

export function NewArrivals({ products, isLoading, error }: NewArrivalsProps) {
  return <ProductSection title="NEW ARRIVALS" products={products} isLoading={isLoading} error={error} />
}
