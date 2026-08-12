export type ProductImage = {
  id: string
  label: string
  src: string
}

export type ProductColor = {
  id: string
  name: string
  value: string
}

export type ProductSize = {
  id: string
  label: string
}

export type ProductReview = {
  id: string
  customerName: string
  rating: number
  text: string
  postedOn: string
}

export type ProductCategory = 't-shirts' | 'shorts' | 'shirts' | 'hoodie' | 'jeans'
export type ProductDressStyle = 'casual' | 'formal' | 'party' | 'gym'
export type ProductFilterColor = 'green' | 'red' | 'yellow' | 'orange' | 'cyan' | 'blue' | 'purple' | 'pink' | 'white' | 'black'
export type ProductFilterSize = 'xx-small' | 'x-small' | 'small' | 'medium' | 'large' | 'x-large' | 'xx-large' | '3x-large' | '4x-large'

export type Product = {
  id: string
  slug: string
  name: string
  images: string[]
  imageLabels?: string[]
  price: number
  originalPrice?: number
  discount?: string
  rating: number
  reviewCount?: number
  category?: ProductCategory
  dressStyle?: ProductDressStyle
  filterColors?: ProductFilterColor[]
  filterSizes?: ProductFilterSize[]
  createdAt?: string
  description?: string
  colors?: ProductColor[]
  sizes?: ProductSize[]
  reviews?: ProductReview[]
}
