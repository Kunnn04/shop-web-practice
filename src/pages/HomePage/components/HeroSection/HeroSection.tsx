import { Container } from '../../../../components/common/Container'
import heroImage from '../../../../assets/images/hero/hero-home.jpg'
import './HeroSection.css'

type HeroStat = {
  value: string
  label: string
}

const heroStats: HeroStat[] = [
  {
    value: '200+',
    label: 'International Brands',
  },
  {
    value: '2,000+',
    label: 'High-Quality Products',
  },
  {
    value: '30,000+',
    label: 'Happy Customers',
  },
]

function HeroStats() {
  return (
    <dl className="hero-section__stats">
      {heroStats.map((stat) => (
        <div className="hero-section__stat" key={stat.label}>
          <dt>{stat.value}</dt>
          <dd>{stat.label}</dd>
        </div>
      ))}
    </dl>
  )
}

export function HeroSection() {
  return (
    <section className="hero-section">
      <Container className="hero-section__container">
        <div className="hero-section__content">
          <h1>
            FIND CLOTHES
            <br />
            THAT MATCHES
            <br />
            YOUR STYLE
          </h1>
          <p>
            Browse through our diverse range of meticulously crafted garments, designed to bring out your
            individuality and cater to your sense of style.
          </p>
          <a className="hero-section__cta" href="/">
            Shop Now
          </a>
          <HeroStats />
        </div>

        <div className="hero-section__media" aria-hidden="true">
          <img src={heroImage} alt="" />
          <span className="hero-section__star hero-section__star--small" aria-hidden="true" />
          <span className="hero-section__star hero-section__star--large" aria-hidden="true" />
        </div>
      </Container>
    </section>
  )
}
