import type { Product, ProductCategory, ProductDressStyle, ProductFilterColor, ProductFilterSize } from '../types/product'

export type ProductFilters = {
  category?: ProductCategory
  maxPrice?: number
  colors: ProductFilterColor[]
  sizes: ProductFilterSize[]
  dressStyle?: ProductDressStyle
}

function matchesOneOf<T extends string>(productValues: T[] | undefined, selectedValues: T[]) {
  return selectedValues.length === 0 || Boolean(productValues?.some((value) => selectedValues.includes(value)))
}

export function filterProducts(products: Product[], filters: ProductFilters) {
  return products.filter((product) => {
    const matchesCategory = !filters.category || product.category === filters.category
    const matchesPrice = !filters.maxPrice || product.price <= filters.maxPrice
    const matchesColors = matchesOneOf(product.filterColors, filters.colors)
    const matchesSizes = matchesOneOf(product.filterSizes, filters.sizes)
    const matchesDressStyle = !filters.dressStyle || product.dressStyle === filters.dressStyle

    return matchesCategory && matchesPrice && matchesColors && matchesSizes && matchesDressStyle
  })
}
