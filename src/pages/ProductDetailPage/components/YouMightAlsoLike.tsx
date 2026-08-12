import { ProductCard } from '../../../components/product/ProductCard'
import type { ProductCardItem } from '../../../data/productMappers'

type YouMightAlsoLikeProps = {
  products: ProductCardItem[]
}

export function YouMightAlsoLike({ products }: YouMightAlsoLikeProps) {
  return (
    <section className="product-recommendations" aria-labelledby="recommendations-title">
      <h2 id="recommendations-title">YOU MIGHT ALSO LIKE</h2>
      <div className="product-recommendations__scroller">
        <div className="product-recommendations__list">
          {products.map(({ id, ...product }) => (
            <ProductCard {...product} key={id} />
          ))}
        </div>
      </div>
    </section>
  )
}
