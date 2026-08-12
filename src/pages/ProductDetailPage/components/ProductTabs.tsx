import { useState } from 'react'
import type { ProductReview } from '../../../types/product'

type ProductTabsProps = {
  reviews: ProductReview[]
  reviewCount: number
}

const tabs = [
  { id: 'details', label: 'Product Details' },
  { id: 'reviews', label: 'Rating & Reviews' },
  { id: 'faqs', label: 'FAQs' },
] as const

type TabId = (typeof tabs)[number]['id']

function FilterIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h16M7 12h10M10 17h4" />
      <path d="M8 5v4M16 10v4M12 15v4" />
    </svg>
  )
}

function MoreIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 12h.01M12 12h.01M18 12h.01" />
    </svg>
  )
}

function ReviewStars({ rating }: Pick<ProductReview, 'rating'>) {
  const stars = Array.from({ length: 5 }, (_, index) => index + 1)

  return (
    <div className="product-review-card__stars" aria-label={`${rating} out of 5 stars`}>
      {stars.map((star) => (
        <span className={star <= Math.round(rating) ? 'is-filled' : ''} key={star}>
          &#9733;
        </span>
      ))}
    </div>
  )
}

function ProductReviewCard({ customerName, rating, text, postedOn }: ProductReview) {
  return (
    <article className="product-review-card">
      <div className="product-review-card__top">
        <ReviewStars rating={rating} />
        <button type="button" aria-label={`More actions for ${customerName} review`}>
          <MoreIcon />
        </button>
      </div>
      <h3>
        {customerName}
        <span aria-label="Verified customer">&#10003;</span>
      </h3>
      <p>{text}</p>
      <time>{postedOn}</time>
    </article>
  )
}

function ProductReviews({ reviews, reviewCount }: ProductTabsProps) {
  return (
    <section className="product-reviews" aria-labelledby="product-reviews-title">
      <div className="product-reviews__header">
        <h2 id="product-reviews-title">
          All Reviews <span>({reviewCount})</span>
        </h2>
        <div className="product-reviews__controls">
          <button className="product-reviews__filter" type="button" aria-label="Filter reviews">
            <FilterIcon />
          </button>
          <label className="product-reviews__sort">
            <span>Sort reviews</span>
            <select defaultValue="latest">
              <option value="latest">Latest</option>
              <option value="highest">Highest rating</option>
              <option value="lowest">Lowest rating</option>
            </select>
          </label>
          <button className="product-reviews__write" type="button">
            Write a Review
          </button>
        </div>
      </div>
      <div className="product-reviews__grid">
        {reviews.map((review) => (
          <ProductReviewCard {...review} key={review.id} />
        ))}
      </div>
      {reviews.length ? (
        <button className="product-reviews__load" type="button">
          Load More Reviews
        </button>
      ) : (
        <p className="product-reviews__empty">No reviews yet.</p>
      )}
    </section>
  )
}

export function ProductTabs({ reviews, reviewCount }: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState<TabId>('reviews')

  return (
    <section className="product-tabs">
      <div className="product-tabs__list" role="tablist" aria-label="Product information">
        {tabs.map((tab) => (
          <button
            className={tab.id === activeTab ? 'product-tabs__tab is-active' : 'product-tabs__tab'}
            id={`product-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={tab.id === activeTab}
            aria-controls={`product-panel-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            key={tab.id}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div id={`product-panel-${activeTab}`} role="tabpanel" aria-labelledby={`product-tab-${activeTab}`}>
        {activeTab === 'reviews' ? <ProductReviews reviews={reviews} reviewCount={reviewCount} /> : null}
        {activeTab === 'details' ? (
          <div className="product-tabs__placeholder">
            Product fabric, fit, and care details will be connected when product content data is available.
          </div>
        ) : null}
        {activeTab === 'faqs' ? <div className="product-tabs__placeholder">FAQs will be connected when support content is available.</div> : null}
      </div>
    </section>
  )
}
