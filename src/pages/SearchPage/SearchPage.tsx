import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Container } from '../../components/common/Container'
import { ProductCard } from '../../components/product/ProductCard'
import { toProductCardItem } from '../../data/productMappers'
import { getProducts } from '../../services/productService'
import type { Product } from '../../types/product'
import './SearchPage.css'

function ChevronIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="m6 3 5 5-5 5" />
    </svg>
  )
}

function SearchBreadcrumb() {
  return (
    <nav className="search-breadcrumb" aria-label="Breadcrumb">
      <ol>
        <li>
          <Link to="/">Home</Link>
          <ChevronIcon />
        </li>
        <li>
          <span aria-current="page">Search</span>
        </li>
      </ol>
    </nav>
  )
}

export function SearchPage() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q')?.trim() ?? ''
  const [results, setResults] = useState<Product[]>([])
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  useEffect(() => {
    let isActive = true

    async function loadSearchResults() {
      if (!query) {
        setResults([])
        setStatus('idle')
        return
      }

      setStatus('loading')

      try {
        const response = await getProducts({ search: query })

        if (!isActive) {
          return
        }

        setResults(response.products)
        setStatus('success')
      } catch {
        if (!isActive) {
          return
        }

        setResults([])
        setStatus('error')
      }
    }

    void loadSearchResults()

    return () => {
      isActive = false
    }
  }, [query])

  return (
    <main className="search-page">
      <Container>
        <SearchBreadcrumb />
        <section className="search-results" aria-labelledby="search-title">
          <div className="search-results__header">
            <h1 id="search-title">Search Results</h1>
            {query && status !== 'loading' && status !== 'error' ? (
              <p>
                {results.length} result{results.length === 1 ? '' : 's'} for <span>&quot;{query}&quot;</span>
              </p>
            ) : query && status === 'loading' ? (
              <p>Loading products...</p>
            ) : query && status === 'error' ? (
              <p>Unable to load products.</p>
            ) : (
              <p>Enter a product name to start searching.</p>
            )}
          </div>

          {query && status === 'loading' ? (
            <div className="search-results__empty">
              <h2>Loading products...</h2>
              <p>Please wait while we search the product catalog.</p>
            </div>
          ) : null}

          {query && status === 'error' ? (
            <div className="search-results__empty">
              <h2>Unable to load products.</h2>
              <p>Please check that the backend API is running, then try again.</p>
            </div>
          ) : null}

          {query && status === 'success' && results.length ? (
            <div className="search-results__grid">
              {results.map((product) => (
                <ProductCard {...toProductCardItem(product)} key={product.id} />
              ))}
            </div>
          ) : status !== 'loading' && status !== 'error' ? (
            <div className="search-results__empty">
              <h2>{query ? 'No products found' : 'No search query yet'}</h2>
              <p>{query ? 'Try searching for another product name.' : 'Use the search field in the header to find products.'}</p>
            </div>
          ) : null}
        </section>
      </Container>
    </main>
  )
}
