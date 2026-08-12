import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Container } from '../../components/common/Container'
import { Newsletter } from '../../components/layout/Newsletter'
import { toProductCardItem, type ProductCardItem } from '../../data/productMappers'
import { ApiError } from '../../services/apiClient'
import { getProductBySlug, getProductsBySlugs } from '../../services/productService'
import type { Product } from '../../types/product'
import { Breadcrumb } from './components/Breadcrumb'
import { ProductOverview } from './components/ProductOverview'
import { ProductTabs } from './components/ProductTabs'
import { YouMightAlsoLike } from './components/YouMightAlsoLike'
import { recommendedProductIds } from './productDetailData'
import './ProductDetailPage.css'

export function ProductDetailPage() {
  const { slug } = useParams()
  const [productDetail, setProductDetail] = useState<Product | undefined>()
  const [recommendedProducts, setRecommendedProducts] = useState<ProductCardItem[]>([])
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'not-found' | 'error'>('idle')

  useEffect(() => {
    let isActive = true

    async function loadProduct() {
      if (!slug) {
        setStatus('not-found')
        return
      }

      setStatus('loading')

      try {
        const product = await getProductBySlug(slug)

        if (!isActive) {
          return
        }

        setProductDetail(product)
        setStatus('success')
      } catch (error) {
        if (!isActive) {
          return
        }

        setProductDetail(undefined)
        setStatus(error instanceof ApiError && error.status === 404 ? 'not-found' : 'error')
      }
    }

    void loadProduct()

    return () => {
      isActive = false
    }
  }, [slug])

  useEffect(() => {
    let isActive = true

    async function loadRecommendations() {
      try {
        const products = await getProductsBySlugs(recommendedProductIds)

        if (!isActive) {
          return
        }

        setRecommendedProducts(products.map(toProductCardItem))
      } catch {
        if (!isActive) {
          return
        }

        setRecommendedProducts([])
      }
    }

    void loadRecommendations()

    return () => {
      isActive = false
    }
  }, [])

  if (status === 'loading' || status === 'idle') {
    return (
      <main className="product-detail-page">
        <Container>
          <Breadcrumb />
          <div className="product-detail-page__missing">
            <h1>Loading product...</h1>
            <p>Please wait while we load the latest product data.</p>
          </div>
        </Container>
        <Newsletter />
      </main>
    )
  }

  if (status === 'error') {
    return (
      <main className="product-detail-page">
        <Container>
          <Breadcrumb />
          <div className="product-detail-page__missing">
            <h1>Unable to load product</h1>
            <p>Please check that the backend API is running, then refresh this page.</p>
            <Link to="/">Back to Homepage</Link>
          </div>
        </Container>
        <Newsletter />
      </main>
    )
  }

  if (!productDetail) {
    return (
      <main className="product-detail-page">
        <Container>
          <Breadcrumb />
          <div className="product-detail-page__missing">
            <h1>Product not found</h1>
            <p>We could not find a product for this URL.</p>
            <Link to="/">Back to Homepage</Link>
          </div>
        </Container>
        <Newsletter />
      </main>
    )
  }

  const reviewCount = productDetail.reviewCount ?? productDetail.reviews?.length ?? 0

  return (
    <main className="product-detail-page">
      <Container>
        <Breadcrumb />
        <ProductOverview product={productDetail} />
        <ProductTabs reviews={productDetail.reviews ?? []} reviewCount={reviewCount} />
        <YouMightAlsoLike products={recommendedProducts} />
      </Container>
      <Newsletter />
    </main>
  )
}
