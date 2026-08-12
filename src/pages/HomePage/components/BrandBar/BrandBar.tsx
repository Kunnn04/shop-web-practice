import { Container } from '../../../../components/common/Container'
import calvinKleinLogo from '../../../../assets/images/brands/calvin-klein.png'
import gucciLogo from '../../../../assets/images/brands/gucci.png'
import pradaLogo from '../../../../assets/images/brands/prada.png'
import versaceLogo from '../../../../assets/images/brands/versace.png'
import zaraLogo from '../../../../assets/images/brands/zara.png'
import './BrandBar.css'

type Brand = {
  name: string
  logo: string
  className: string
}

const brands: Brand[] = [
  {
    name: 'Versace',
    logo: versaceLogo,
    className: 'brand-bar__logo--versace',
  },
  {
    name: 'Zara',
    logo: zaraLogo,
    className: 'brand-bar__logo--zara',
  },
  {
    name: 'Gucci',
    logo: gucciLogo,
    className: 'brand-bar__logo--gucci',
  },
  {
    name: 'Prada',
    logo: pradaLogo,
    className: 'brand-bar__logo--prada',
  },
  {
    name: 'Calvin Klein',
    logo: calvinKleinLogo,
    className: 'brand-bar__logo--calvin-klein',
  },
]

export function BrandBar() {
  return (
    <section className="brand-bar" aria-label="Featured brands">
      <Container className="brand-bar__container">
        {brands.map((brand) => (
          <img className={`brand-bar__logo ${brand.className}`} src={brand.logo} alt={brand.name} key={brand.name} />
        ))}
      </Container>
    </section>
  )
}
