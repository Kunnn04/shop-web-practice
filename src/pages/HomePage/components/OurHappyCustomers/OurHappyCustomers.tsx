import { useRef } from 'react'
import { Container } from '../../../../components/common/Container'
import { ReviewCard } from '../../../../components/common/ReviewCard'
import { customerReviews } from './reviewsData'
import './OurHappyCustomers.css'

function ArrowLeftIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  )
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  )
}

export function OurHappyCustomers() {
  const trackRef = useRef<HTMLDivElement>(null)

  function scrollReviews(direction: 'previous' | 'next') {
    const track = trackRef.current

    if (!track) {
      return
    }

    const firstCard = track.querySelector<HTMLElement>('.review-card')
    const cardWidth = firstCard?.offsetWidth ?? 358
    const gap = Number.parseFloat(getComputedStyle(track).columnGap || '20')
    const scrollDistance = direction === 'next' ? cardWidth + gap : -(cardWidth + gap)

    track.scrollBy({
      left: scrollDistance,
      behavior: 'smooth',
    })
  }

  return (
    <section className="customer-reviews" aria-labelledby="customer-reviews-title">
      <Container>
        <div className="customer-reviews__header">
          <h2 id="customer-reviews-title">OUR HAPPY CUSTOMERS</h2>
          <div className="customer-reviews__controls" aria-label="Review carousel controls">
            <button type="button" aria-label="Previous review" onClick={() => scrollReviews('previous')}>
              <ArrowLeftIcon />
            </button>
            <button type="button" aria-label="Next review" onClick={() => scrollReviews('next')}>
              <ArrowRightIcon />
            </button>
          </div>
        </div>

        <div className="customer-reviews__track" ref={trackRef}>
          {customerReviews.map(({ id, ...review }) => (
            <ReviewCard {...review} key={id} />
          ))}
        </div>
      </Container>
    </section>
  )
}
