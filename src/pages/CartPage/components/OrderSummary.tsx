import type { FormEvent } from 'react'

const discountRate = 0.2
const deliveryFee = 15

function formatPrice(value: number) {
  return `$${Math.round(value)}`
}

function PromoIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 12 12 20 4 12V4h8l8 8Z" />
      <path d="M8 8h.01" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  )
}

type OrderSummaryProps = {
  subtotal: number
}

export function OrderSummary({ subtotal }: OrderSummaryProps) {
  const discount = subtotal * discountRate
  const total = subtotal - discount + (subtotal > 0 ? deliveryFee : 0)

  function handlePromoSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
  }

  return (
    <aside className="order-summary" aria-labelledby="order-summary-title">
      <h2 id="order-summary-title">Order Summary</h2>
      <dl>
        <div>
          <dt>Subtotal</dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
        <div>
          <dt>Discount (-20%)</dt>
          <dd className="order-summary__discount">-{formatPrice(discount)}</dd>
        </div>
        <div>
          <dt>Delivery Fee</dt>
          <dd>{formatPrice(subtotal > 0 ? deliveryFee : 0)}</dd>
        </div>
        <div className="order-summary__total">
          <dt>Total</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
      </dl>
      <form className="order-summary__promo" onSubmit={handlePromoSubmit}>
        <label>
          <span>Promo code</span>
          <PromoIcon />
          <input type="text" placeholder="Add promo code" />
        </label>
        <button type="submit">Apply</button>
      </form>
      <button className="order-summary__checkout" type="button">
        Go to Checkout
        <ArrowIcon />
      </button>
    </aside>
  )
}
