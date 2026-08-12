import { Link } from 'react-router-dom'
import { Container } from '../../../../components/common/Container'
import casualImage from '../../../../assets/images/categories/casual.png'
import formalImage from '../../../../assets/images/categories/formal.png'
import gymImage from '../../../../assets/images/categories/gym.png'
import partyImage from '../../../../assets/images/categories/party.png'
import './BrowseByDressStyle.css'

type DressStyle = {
  id: string
  name: string
  image: string
  href?: string
}

const dressStyles: DressStyle[] = [
  {
    id: 'casual',
    name: 'Casual',
    image: casualImage,
    href: '/category/casual',
  },
  {
    id: 'formal',
    name: 'Formal',
    image: formalImage,
  },
  {
    id: 'party',
    name: 'Party',
    image: partyImage,
  },
  {
    id: 'gym',
    name: 'Gym',
    image: gymImage,
  },
]

function DressStyleCard({ id, name, image, href }: DressStyle) {
  const content = (
    <>
      <h3>{name}</h3>
      <img src={image} alt="" aria-hidden="true" />
    </>
  )

  if (href) {
    return (
      <Link className={`dress-style-card dress-style-card--${id}`} to={href} aria-label={`Browse ${name} style`}>
        {content}
      </Link>
    )
  }

  return (
    <article className={`dress-style-card dress-style-card--${id}`}>
      {content}
    </article>
  )
}

export function BrowseByDressStyle() {
  return (
    <section className="browse-dress-style" aria-labelledby="browse-dress-style-title">
      <Container>
        <div className="browse-dress-style__panel">
          <h2 id="browse-dress-style-title">BROWSE BY DRESS STYLE</h2>
          <div className="browse-dress-style__grid">
            {dressStyles.map((style) => (
              <DressStyleCard {...style} key={style.id} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
