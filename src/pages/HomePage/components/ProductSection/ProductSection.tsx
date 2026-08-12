import { Container } from '../../../../components/common/Container'
import { ProductCard } from '../../../../components/product/ProductCard'
import type { ProductCardItem } from '../../../../data/productMappers'
import './ProductSection.css'

export type ProductSectionItem = ProductCardItem

type ProductSectionProps = {
  title: string
  products: ProductSectionItem[]
  withDivider?: boolean
  isLoading?: boolean
  error?: string
}

export function ProductSection({ title, products, withDivider = false, isLoading = false, error }: ProductSectionProps) {
  const titleId = `${title.toLowerCase().replaceAll(' ', '-')}-title`

  return (
    <section className="product-section" aria-labelledby={titleId}>
      <Container>
        {withDivider ? <div className="product-section__divider" aria-hidden="true" /> : null}
        <h2 id={titleId}>{title}</h2>
        {isLoading ? <p className="product-section__state">Loading products...</p> : null}
        {error ? <p className="product-section__state" role="alert">{error}</p> : null}
        {!isLoading && !error ? (
          <div className="product-section__scroller">
            <div className="product-section__list">
              {products.map(({ id, ...product }) => (
                <ProductCard {...product} key={id} />
              ))}
            </div>
          </div>
        ) : null}
        <a className="product-section__view-all" href="/">
          View All
        </a>
      </Container>
    </section>
  )
}
