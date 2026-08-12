import { Link } from 'react-router-dom'
import './ProductCard.css'

export type ProductCardProps = {
  slug?: string
  name: string
  image: string
  rating: number
  ratingText: string
  currentPrice: number
  originalPrice?: number
  discount?: string
}

function formatPrice(value: number) {
  return `$${value}`
}

type RatingProps = {
  value: number
  text: string
}

function Rating({ value, text }: RatingProps) {
  const stars = Array.from({ length: 5 }, (_, index) => index + 1)

  return (
    <div className="product-card__rating" aria-label={`Rating ${text}`}>
      <span className="product-card__stars" aria-hidden="true">
        {stars.map((star) => (
          <span className={star <= Math.round(value) ? 'product-card__star is-filled' : 'product-card__star'} key={star}>
            &#9733;
          </span>
        ))}
      </span>
      <span className="product-card__rating-text">{text}</span>
    </div>
  )
}

function ProductPrice({ currentPrice, originalPrice, discount }: Pick<ProductCardProps, 'currentPrice' | 'originalPrice' | 'discount'>) {
  return (
    <div className="product-card__price-row">
      <span className="product-card__price">{formatPrice(currentPrice)}</span>
      {originalPrice ? <span className="product-card__price product-card__price--original">{formatPrice(originalPrice)}</span> : null}
      {discount ? <span className="product-card__discount">{discount}</span> : null}
    </div>
  )
}

export function ProductCard({ slug, name, image, rating, ratingText, currentPrice, originalPrice, discount }: ProductCardProps) {
  const productPath = slug ? `/product/${slug}` : undefined

  return (
    <article className="product-card">
      <div className="product-card__image-wrap">
        {productPath ? (
          <Link className="product-card__image-link" to={productPath} aria-label={`View ${name}`}>
            <img src={image} alt={name} />
          </Link>
        ) : (
          <img src={image} alt={name} />
        )}
      </div>
      <h3>
        {productPath ? <Link to={productPath}>{name}</Link> : name}
      </h3>
      <Rating value={rating} text={ratingText} />
      <ProductPrice currentPrice={currentPrice} originalPrice={originalPrice} discount={discount} />
    </article>
  )
}
