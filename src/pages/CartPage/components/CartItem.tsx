import { Link } from 'react-router-dom'
import type { ResolvedCartItem } from '../CartPage'

type CartItemProps = {
  item: ResolvedCartItem
  onDecrease: () => void
  onIncrease: () => void
  onRemove: () => void
}

function TrashIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15M10 10v7M14 10v7" />
    </svg>
  )
}

export function CartItem({ item, onDecrease, onIncrease, onRemove }: CartItemProps) {
  const { product, quantity, selectedColor, selectedSize } = item
  const productPath = `/product/${product.slug}`

  return (
    <article className="cart-item">
      <Link className="cart-item__image" to={productPath} aria-label={`View ${product.name}`}>
        <img src={product.images[0]} alt={product.name} />
      </Link>
      <div className="cart-item__details">
        <h2>
          <Link to={productPath}>{product.name}</Link>
        </h2>
        {selectedSize ? (
          <p>
            Size: <span>{selectedSize}</span>
          </p>
        ) : null}
        {selectedColor ? (
          <p>
            Color: <span>{selectedColor}</span>
          </p>
        ) : null}
        <strong>${product.price}</strong>
      </div>
      <button className="cart-item__remove" type="button" aria-label={`Remove ${product.name}`} onClick={onRemove}>
        <TrashIcon />
      </button>
      <div className="cart-item__quantity" aria-label={`Quantity for ${product.name}`}>
        <button type="button" aria-label="Decrease quantity" onClick={onDecrease}>
          -
        </button>
        <span aria-live="polite">{quantity}</span>
        <button type="button" aria-label="Increase quantity" onClick={onIncrease}>
          +
        </button>
      </div>
    </article>
  )
}
