import './ReviewCard.css'

export type ReviewCardProps = {
  customerName: string
  rating: number
  text: string
}

function ReviewStars({ rating }: Pick<ReviewCardProps, 'rating'>) {
  const stars = Array.from({ length: 5 }, (_, index) => index + 1)

  return (
    <div className="review-card__stars" aria-label={`${rating} out of 5 stars`}>
      {stars.map((star) => (
        <span className={star <= Math.round(rating) ? 'review-card__star is-filled' : 'review-card__star'} key={star}>
          &#9733;
        </span>
      ))}
    </div>
  )
}

export function ReviewCard({ customerName, rating, text }: ReviewCardProps) {
  return (
    <article className="review-card">
      <ReviewStars rating={rating} />
      <div className="review-card__customer">
        <h3>{customerName}</h3>
        <span aria-label="Verified customer">&#10003;</span>
      </div>
      <p>{text}</p>
    </article>
  )
}
