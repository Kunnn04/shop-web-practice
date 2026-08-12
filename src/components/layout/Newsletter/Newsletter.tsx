import type { FormEvent } from 'react'
import { Container } from '../../common/Container'
import './Newsletter.css'

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 6h16v12H4z" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}

export function Newsletter() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
  }

  return (
    <section className="newsletter" aria-labelledby="newsletter-title">
      <Container>
        <div className="newsletter__panel">
          <h2 id="newsletter-title">STAY UPTO DATE ABOUT OUR LATEST OFFERS</h2>
          <form className="newsletter__form" onSubmit={handleSubmit}>
            <label className="newsletter__field">
              <span>Email address</span>
              <EmailIcon />
              <input type="email" placeholder="Enter your email address" />
            </label>
            <button type="submit">Subscribe to Newsletter</button>
          </form>
        </div>
      </Container>
    </section>
  )
}
