import { useEffect, useState } from 'react'
import { addItem } from '../../../store/cart/cartSlice'
import { useAppDispatch } from '../../../store/hooks'
import type { Product, ProductColor, ProductSize } from '../../../types/product'

type ProductOverviewProps = {
  product: Product
}

function formatPrice(value: number) {
  return `$${value}`
}

function RatingSummary({ rating, reviewCount }: Pick<Product, 'rating' | 'reviewCount'>) {
  const stars = Array.from({ length: 5 }, (_, index) => index + 1)

  return (
    <div className="product-info__rating" aria-label={`${rating} out of 5 stars${reviewCount ? ` from ${reviewCount} reviews` : ''}`}>
      <span className="product-info__stars" aria-hidden="true">
        {stars.map((star) => (
          <span className={star <= Math.round(rating) ? 'is-filled' : ''} key={star}>
            &#9733;
          </span>
        ))}
      </span>
      <span>{rating}/5</span>
    </div>
  )
}

function ProductGallery({ product }: { product: Product }) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const selectedImage = product.images[selectedImageIndex] ?? product.images[0]
  const selectedImageLabel = product.imageLabels?.[selectedImageIndex] ?? `Image ${selectedImageIndex + 1}`

  if (!selectedImage) {
    return null
  }

  return (
    <div className={product.images.length > 1 ? 'product-gallery' : 'product-gallery product-gallery--single'}>
      <div className="product-gallery__main">
        <img src={selectedImage} alt={`${product.name} - ${selectedImageLabel}`} />
      </div>
      {product.images.length > 1 ? (
        <div className="product-gallery__thumbs" aria-label="Product images">
          {product.images.map((image, index) => {
            const imageLabel = product.imageLabels?.[index] ?? `Image ${index + 1}`

            return (
              <button
                className={index === selectedImageIndex ? 'product-gallery__thumb is-active' : 'product-gallery__thumb'}
                type="button"
                aria-label={`Show ${imageLabel}`}
                aria-pressed={index === selectedImageIndex}
                onClick={() => setSelectedImageIndex(index)}
                key={image}
              >
                <img src={image} alt="" aria-hidden="true" />
              </button>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}

function ColorSelector({
  colors,
  selectedColor,
  onSelectColor,
}: {
  colors: ProductColor[]
  selectedColor?: string
  onSelectColor: (color: string) => void
}) {
  return (
    <fieldset className="product-options">
      <legend>Select Colors</legend>
      <div className="product-options__colors">
        {colors.map((color) => (
          <button
            className={color.id === selectedColor ? 'product-options__color is-active' : 'product-options__color'}
            type="button"
            aria-label={color.name}
            aria-pressed={color.id === selectedColor}
            style={{ backgroundColor: color.value }}
            onClick={() => onSelectColor(color.id)}
            key={color.id}
          >
            {color.id === selectedColor ? <span aria-hidden="true">&#10003;</span> : null}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

function SizeSelector({
  sizes,
  selectedSize,
  onSelectSize,
}: {
  sizes: ProductSize[]
  selectedSize?: string
  onSelectSize: (size: string) => void
}) {
  return (
    <fieldset className="product-options">
      <legend>Choose Size</legend>
      <div className="product-options__sizes">
        {sizes.map((size) => (
          <button
            className={size.id === selectedSize ? 'product-options__size is-active' : 'product-options__size'}
            type="button"
            aria-pressed={size.id === selectedSize}
            onClick={() => onSelectSize(size.id)}
            key={size.id}
          >
            {size.label}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

function QuantitySelector({ quantity, onChange }: { quantity: number; onChange: (quantity: number) => void }) {
  return (
    <div className="quantity-selector" aria-label="Quantity selector">
      <button type="button" aria-label="Decrease quantity" onClick={() => onChange(Math.max(1, quantity - 1))}>
        -
      </button>
      <span aria-live="polite">{quantity}</span>
      <button type="button" aria-label="Increase quantity" onClick={() => onChange(quantity + 1)}>
        +
      </button>
    </div>
  )
}

function ProductInfo({ product }: ProductOverviewProps) {
  const dispatch = useAppDispatch()
  const defaultColor = product.colors?.[0]?.id
  const defaultSize = product.sizes?.some((size) => size.id === 'large') ? 'large' : product.sizes?.[0]?.id
  const [selectedColor, setSelectedColor] = useState(defaultColor)
  const [selectedSize, setSelectedSize] = useState(defaultSize)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    setSelectedColor(defaultColor)
    setSelectedSize(defaultSize)
    setQuantity(1)
  }, [defaultColor, defaultSize, product.id])

  function handleAddToCart() {
    dispatch(
      addItem({
        productId: product.id,
        quantity,
        selectedColor,
        selectedSize,
      }),
    )
  }

  return (
    <section className="product-info" aria-labelledby="product-title">
      <h1 id="product-title">{product.name}</h1>
      <RatingSummary rating={product.rating} reviewCount={product.reviewCount} />
      <div className="product-info__prices">
        <span>{formatPrice(product.price)}</span>
        {product.originalPrice ? <span className="product-info__original-price">{formatPrice(product.originalPrice)}</span> : null}
        {product.discount ? <span className="product-info__discount">{product.discount}</span> : null}
      </div>
      {product.description ? <p>{product.description}</p> : null}
      {product.colors?.length ? <ColorSelector colors={product.colors} selectedColor={selectedColor} onSelectColor={setSelectedColor} /> : null}
      {product.sizes?.length ? <SizeSelector sizes={product.sizes} selectedSize={selectedSize} onSelectSize={setSelectedSize} /> : null}
      <div className="product-info__actions">
        <QuantitySelector quantity={quantity} onChange={setQuantity} />
        <button className="product-info__add" type="button" onClick={handleAddToCart}>
          Add to Cart
        </button>
      </div>
    </section>
  )
}

export function ProductOverview({ product }: ProductOverviewProps) {
  return (
    <section className="product-overview" aria-label={product.name}>
      <ProductGallery product={product} />
      <ProductInfo product={product} />
    </section>
  )
}
