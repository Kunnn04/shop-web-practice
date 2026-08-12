import { useEffect, useMemo, useState } from 'react'
import { Newsletter } from '../../components/layout/Newsletter'
import { toProductCardItem } from '../../data/productMappers'
import { getProducts, selectProductsBySlugs } from '../../services/productService'
import type { Product } from '../../types/product'
import { BrandBar } from './components/BrandBar'
import { BrowseByDressStyle } from './components/BrowseByDressStyle'
import { HeroSection } from './components/HeroSection'
import { NewArrivals } from './components/NewArrivals'
import { newArrivalIds } from './components/NewArrivals/newArrivalsData'
import { OurHappyCustomers } from './components/OurHappyCustomers'
import { TopSelling } from './components/TopSelling'
import { topSellingIds } from './components/TopSelling/topSellingData'

export function HomePage() {
  const [products, setProducts] = useState<Product[]>([])
  const [productStatus, setProductStatus] = useState<'loading' | 'success' | 'error'>('loading')

  useEffect(() => {
    let isActive = true

    async function loadHomepageProducts() {
      setProductStatus('loading')

      try {
        const response = await getProducts()

        if (!isActive) {
          return
        }

        setProducts(response.products)
        setProductStatus('success')
      } catch {
        if (!isActive) {
          return
        }

        setProducts([])
        setProductStatus('error')
      }
    }

    void loadHomepageProducts()

    return () => {
      isActive = false
    }
  }, [])

  const newArrivalProducts = useMemo(() => selectProductsBySlugs(products, newArrivalIds).map(toProductCardItem), [products])
  const topSellingProducts = useMemo(() => selectProductsBySlugs(products, topSellingIds).map(toProductCardItem), [products])
  const isLoadingProducts = productStatus === 'loading'
  const productError = productStatus === 'error' ? 'Unable to load products.' : undefined

  return (
    <main>
      <HeroSection />
      <BrandBar />
      <NewArrivals products={newArrivalProducts} isLoading={isLoadingProducts} error={productError} />
      <TopSelling products={topSellingProducts} isLoading={isLoadingProducts} error={productError} />
      <BrowseByDressStyle />
      <OurHappyCustomers />
      <Newsletter />
    </main>
  )
}
