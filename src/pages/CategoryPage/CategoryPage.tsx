import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Container } from '../../components/common/Container'
import { Newsletter } from '../../components/layout/Newsletter'
import { ProductCard } from '../../components/product/ProductCard'
import type { ProductFilters } from '../../data/productFilters'
import { toProductCardItem } from '../../data/productMappers'
import { getProducts, type ProductQueryParams } from '../../services/productService'
import type { Product, ProductCategory, ProductDressStyle, ProductFilterColor, ProductFilterSize } from '../../types/product'
import './CategoryPage.css'

const categoryLinks: { id: ProductCategory; label: string }[] = [
  { id: 't-shirts', label: 'T-shirts' },
  { id: 'shorts', label: 'Shorts' },
  { id: 'shirts', label: 'Shirts' },
  { id: 'hoodie', label: 'Hoodie' },
  { id: 'jeans', label: 'Jeans' },
]
const dressStyles: { id: ProductDressStyle; label: string }[] = [
  { id: 'casual', label: 'Casual' },
  { id: 'formal', label: 'Formal' },
  { id: 'party', label: 'Party' },
  { id: 'gym', label: 'Gym' },
]
const sizes: { id: ProductFilterSize; label: string }[] = [
  { id: 'xx-small', label: 'XX-Small' },
  { id: 'x-small', label: 'X-Small' },
  { id: 'small', label: 'Small' },
  { id: 'medium', label: 'Medium' },
  { id: 'large', label: 'Large' },
  { id: 'x-large', label: 'X-Large' },
  { id: 'xx-large', label: 'XX-Large' },
  { id: '3x-large', label: '3X-Large' },
  { id: '4x-large', label: '4X-Large' },
]
const colors = [
  { id: 'green', value: '#00c12b' },
  { id: 'red', value: '#f50606' },
  { id: 'yellow', value: '#f5dd06' },
  { id: 'orange', value: '#f57906' },
  { id: 'cyan', value: '#06caf5' },
  { id: 'blue', value: '#063af5' },
  { id: 'purple', value: '#7d06f5' },
  { id: 'pink', value: '#f506a4' },
  { id: 'white', value: '#ffffff' },
  { id: 'black', value: '#000000' },
] satisfies { id: ProductFilterColor; value: string }[]

type SortValue = 'popular' | 'latest' | 'price-low' | 'price-high'
const validCategorySlugs = ['casual'] as const

function titleFromSlug(slug: string) {
  return slug
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="m6 3 5 5-5 5" />
    </svg>
  )
}

function FilterIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h16M7 12h10M10 17h4" />
      <path d="M8 5v4M16 10v4M12 15v4" />
    </svg>
  )
}

function CategoryBreadcrumb({ title }: { title: string }) {
  return (
    <nav className="category-breadcrumb" aria-label="Breadcrumb">
      <ol>
        <li>
          <Link to="/">Home</Link>
          <ChevronIcon />
        </li>
        <li>
          <span aria-current="page">{title}</span>
        </li>
      </ol>
    </nav>
  )
}

type FilterState = ProductFilters

type FilterPanelProps = {
  state: FilterState
  onChange: (state: FilterState) => void
  onApply?: () => void
  onClose?: () => void
  isDrawer?: boolean
  onReset: () => void
}

function FilterPanel({ state, onChange, onApply, onClose, onReset, isDrawer = false }: FilterPanelProps) {
  function toggleColor(colorId: ProductFilterColor) {
    const selectedColors = state.colors.includes(colorId) ? [] : [colorId]
    onChange({ ...state, colors: selectedColors })
  }

  function toggleSize(size: ProductFilterSize) {
    const selectedSizes = state.sizes.includes(size) ? [] : [size]
    onChange({ ...state, sizes: selectedSizes })
  }

  return (
    <aside className={isDrawer ? 'category-filter category-filter--drawer' : 'category-filter'} aria-label="Product filters">
      <div className="category-filter__title">
        <h2>Filters</h2>
        {isDrawer ? (
          <button type="button" aria-label="Close filters" onClick={onClose}>
            X
          </button>
        ) : (
          <FilterIcon />
        )}
      </div>

      <div className="category-filter__group category-filter__links">
        {categoryLinks.map((category) => (
          <button
            className={state.category === category.id ? 'is-active' : ''}
            type="button"
            onClick={() => onChange({ ...state, category: state.category === category.id ? undefined : category.id })}
            key={category.id}
          >
            {category.label}
            <ChevronIcon />
          </button>
        ))}
      </div>

      <div className="category-filter__group">
        <h3>Price</h3>
        <input
          type="range"
          min="50"
          max="300"
          value={state.maxPrice ?? 300}
          aria-label="Maximum price"
          onChange={(event) => onChange({ ...state, maxPrice: Number(event.target.value) })}
        />
        <div className="category-filter__range-values">
          <span>$50</span>
          <span>${state.maxPrice ?? 300}</span>
        </div>
      </div>

      <div className="category-filter__group">
        <h3>Colors</h3>
        <div className="category-filter__colors">
          {colors.map((color) => (
            <button
              className={state.colors.includes(color.id) ? 'is-active' : ''}
              type="button"
              aria-label={`${color.id} color`}
              aria-pressed={state.colors.includes(color.id)}
              style={{ backgroundColor: color.value }}
              onClick={() => toggleColor(color.id)}
              key={color.id}
            >
              {state.colors.includes(color.id) ? <span aria-hidden="true">&#10003;</span> : null}
            </button>
          ))}
        </div>
      </div>

      <div className="category-filter__group">
        <h3>Size</h3>
        <div className="category-filter__sizes">
          {sizes.map((size) => (
            <button
              className={state.sizes.includes(size.id) ? 'is-active' : ''}
              type="button"
              aria-pressed={state.sizes.includes(size.id)}
              onClick={() => toggleSize(size.id)}
              key={size.id}
            >
              {size.label}
            </button>
          ))}
        </div>
      </div>

      <div className="category-filter__group category-filter__links">
        <h3>Dress Style</h3>
        {dressStyles.map((style) => (
          <button
            className={state.dressStyle === style.id ? 'is-active' : ''}
            type="button"
            onClick={() => onChange({ ...state, dressStyle: state.dressStyle === style.id ? undefined : style.id })}
            key={style.id}
          >
            {style.label}
            <ChevronIcon />
          </button>
        ))}
      </div>

      <div className="category-filter__actions">
        <button className="category-filter__reset" type="button" onClick={onReset}>
          Reset
        </button>
        <button className="category-filter__apply" type="button" onClick={onApply}>
          Apply Filter
        </button>
      </div>
    </aside>
  )
}

function Pagination({ currentPage, totalPages, onPageChange }: { currentPage: number; totalPages: number; onPageChange: (page: number) => void }) {
  const pageItems = totalPages <= 3 ? Array.from({ length: totalPages }, (_, index) => index + 1) : ([1, 2, 'ellipsis', totalPages] as const)

  return (
    <nav className="category-pagination" aria-label="Category pagination">
      <button type="button" onClick={() => onPageChange(Math.max(1, currentPage - 1))} disabled={currentPage === 1}>
        <span aria-hidden="true">&#8592;</span>
        Previous
      </button>
      <div className="category-pagination__pages">
        {pageItems.map((page) =>
          page === 'ellipsis' ? (
            <span key={page}>...</span>
          ) : (
            <button className={page === currentPage ? 'is-active' : ''} type="button" onClick={() => onPageChange(page)} key={page}>
              {page}
            </button>
          ),
        )}
      </div>
      <button type="button" onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))} disabled={currentPage === totalPages}>
        Next
        <span aria-hidden="true">&#8594;</span>
      </button>
    </nav>
  )
}

const initialFilters: FilterState = {
  category: undefined,
  colors: [],
  sizes: [],
  dressStyle: undefined,
  maxPrice: 300,
}

function mapSortValue(sort: SortValue): ProductQueryParams['sort'] {
  if (sort === 'price-low') {
    return 'price-asc'
  }

  if (sort === 'price-high') {
    return 'price-desc'
  }

  return sort
}

function buildProductParams(slug: string, filters: FilterState, sort: SortValue): ProductQueryParams {
  return {
    dressStyle: slug as ProductDressStyle,
    category: filters.category,
    color: filters.colors[0],
    size: filters.sizes[0],
    maxPrice: filters.maxPrice,
    sort: mapSortValue(sort),
  }
}

export function CategoryPage() {
  const { slug = '' } = useParams()
  const categoryTitle = titleFromSlug(slug || 'category')
  const [draftFilters, setDraftFilters] = useState<FilterState>(initialFilters)
  const [appliedFilters, setAppliedFilters] = useState<FilterState>(initialFilters)
  const [sort, setSort] = useState<SortValue>('popular')
  const [currentPage, setCurrentPage] = useState(1)
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading')

  const pageSize = 9
  const totalPages = Math.max(1, Math.ceil(products.length / pageSize))
  const safeCurrentPage = Math.min(currentPage, totalPages)
  const pageStart = (safeCurrentPage - 1) * pageSize
  const productsToShow = products.slice(pageStart, pageStart + pageSize)
  const firstVisibleProduct = products.length ? pageStart + 1 : 0
  const lastVisibleProduct = Math.min(products.length, pageStart + pageSize)

  useEffect(() => {
    let isActive = true

    async function loadCategoryProducts() {
      if (!validCategorySlugs.includes(slug as (typeof validCategorySlugs)[number])) {
        setProducts([])
        setStatus('success')
        return
      }

      setStatus('loading')

      try {
        const response = await getProducts(buildProductParams(slug, appliedFilters, sort))

        if (!isActive) {
          return
        }

        setProducts(response.products)
        setStatus('success')
      } catch {
        if (!isActive) {
          return
        }

        setProducts([])
        setStatus('error')
      }
    }

    void loadCategoryProducts()

    return () => {
      isActive = false
    }
  }, [appliedFilters, slug, sort])

  useEffect(() => {
    setCurrentPage(1)
  }, [appliedFilters, sort, slug])

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }
  }, [currentPage, totalPages])

  function applyFilters() {
    setAppliedFilters(draftFilters)
    setCurrentPage(1)
    setIsFilterOpen(false)
  }

  function resetFilters() {
    setDraftFilters(initialFilters)
    setAppliedFilters(initialFilters)
    setCurrentPage(1)
    setIsFilterOpen(false)
  }

  if (!validCategorySlugs.includes(slug as (typeof validCategorySlugs)[number])) {
    return (
      <main className="category-page">
        <Container>
          <CategoryBreadcrumb title={categoryTitle} />
          <div className="category-page__missing">
            <h1>Category not found</h1>
            <p>We could not find products for this category.</p>
            <Link to="/">Back to Homepage</Link>
          </div>
        </Container>
        <Newsletter />
      </main>
    )
  }

  return (
    <main className={isFilterOpen ? 'category-page category-page--filter-open' : 'category-page'}>
      {isFilterOpen ? (
        <div className="category-page__mobile-filter">
          <FilterPanel state={draftFilters} onChange={setDraftFilters} isDrawer onClose={() => setIsFilterOpen(false)} onApply={applyFilters} onReset={resetFilters} />
        </div>
      ) : null}

      <Container className="category-page__listing">
        <CategoryBreadcrumb title={categoryTitle} />
        <div className="category-layout">
          <div className="category-layout__sidebar">
            <FilterPanel state={draftFilters} onChange={setDraftFilters} onApply={applyFilters} onReset={resetFilters} />
          </div>

          <section className="category-products" aria-labelledby="category-title">
            <div className="category-products__header">
              <div className="category-products__title-row">
                <h1 id="category-title">{categoryTitle}</h1>
                <p>
                  Showing {firstVisibleProduct}-{lastVisibleProduct} of {products.length} Products
                </p>
              </div>
              <div className="category-products__controls">
                <span className="category-products__result-count">
                  Showing {firstVisibleProduct}-{lastVisibleProduct} of {products.length} Products
                </span>
                <label>
                  <span>Sort by:</span>
                  <select value={sort} onChange={(event) => setSort(event.target.value as SortValue)}>
                    <option value="popular">Most Popular</option>
                    <option value="latest">Latest</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </select>
                </label>
                <button className="category-products__filter-button" type="button" aria-label="Open filters" onClick={() => setIsFilterOpen(true)}>
                  <FilterIcon />
                </button>
              </div>
            </div>

            {status === 'loading' ? (
              <div className="category-products__empty">
                <h2>Loading products...</h2>
                <p>Please wait while we load the latest products.</p>
              </div>
            ) : null}

            {status === 'error' ? (
              <div className="category-products__empty">
                <h2>Unable to load products.</h2>
                <p>Please check that the backend API is running, then try again.</p>
              </div>
            ) : null}

            {status === 'success' && products.length ? (
              <>
                <div className="category-products__grid">
                  {productsToShow.map((product) => (
                    <ProductCard {...toProductCardItem(product)} key={product.id} />
                  ))}
                </div>
                <div className="category-products__grid category-products__grid--mobile">
                  {productsToShow.map((product) => (
                    <ProductCard {...toProductCardItem(product)} key={product.id} />
                  ))}
                </div>
              </>
            ) : null}

            {status === 'success' && products.length ? (
              <Pagination currentPage={safeCurrentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
            ) : status === 'success' ? (
              <div className="category-products__empty">
                <h2>No products match your filters.</h2>
                <p>Adjust your filters or reset them to see all products in this category.</p>
                <button type="button" onClick={resetFilters}>
                  Reset Filters
                </button>
              </div>
            ) : null}
          </section>
        </div>
      </Container>

      <Newsletter />
    </main>
  )
}
