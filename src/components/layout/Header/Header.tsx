import { type FormEvent, useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Container } from '../../common/Container'
import { logout, selectAuthUser, selectIsAuthenticated } from '../../../store/auth/authSlice'
import { selectCartItemCount } from '../../../store/cart/cartSlice'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import shopcoLogo from '../../../assets/images/common/shopco.png'
import './Header.css'

const navigationItems = ['Shop', 'On Sale', 'New Arrivals', 'Brands']

function HamburgerIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m21 21-4.35-4.35M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z" />
    </svg>
  )
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 3h2l2.1 11.2a2 2 0 0 0 2 1.8h7.9a2 2 0 0 0 2-1.6L20.4 7H6M10 20.5h.01M17 20.5h.01" />
    </svg>
  )
}

function AccountIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 21a8 8 0 0 0-16 0M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z" />
    </svg>
  )
}

export function Header() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const cartItemCount = useAppSelector(selectCartItemCount)
  const authUser = useAppSelector(selectAuthUser)
  const isAuthenticated = useAppSelector(selectIsAuthenticated)
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') ?? '')
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false)

  useEffect(() => {
    setSearchQuery(searchParams.get('q') ?? '')
  }, [searchParams])

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmedQuery = searchQuery.trim()

    if (!trimmedQuery) {
      navigate('/search')
      setIsMobileSearchOpen(false)
      return
    }

    navigate(`/search?q=${encodeURIComponent(trimmedQuery)}`)
    setIsMobileSearchOpen(false)
  }

  function handleLogout() {
    dispatch(logout())
    navigate('/')
  }

  return (
    <>
      <div className="site-header__promo">
        <span>Sign up and get 20% off to your first order.</span>
        <Link to="/">Sign Up Now</Link>
        <button type="button" aria-label="Close promotion">
          x
        </button>
      </div>
      <header className="site-header">
        <Container className="site-header__container">
          <div className="site-header__brand-group">
            <button className="site-header__icon-button site-header__menu" type="button" aria-label="Open navigation">
              <HamburgerIcon />
            </button>

            <Link className="site-header__logo-link" to="/" aria-label="Shop.co home">
              <img className="site-header__logo" src={shopcoLogo} alt="SHOP.CO" />
            </Link>
          </div>

          <nav className="site-header__nav" aria-label="Primary navigation">
            {navigationItems.map((item) => (
              <Link className="site-header__nav-link" to="/" key={item}>
                {item}
                {item === 'Shop' ? <span className="site-header__nav-chevron" aria-hidden="true" /> : null}
              </Link>
            ))}
          </nav>

          <form className="site-header__search" role="search" onSubmit={handleSearchSubmit}>
            <SearchIcon />
            <label className="site-header__search-label" htmlFor="site-search">
              Search for products
            </label>
            <input
              id="site-search"
              type="search"
              placeholder="Search for products..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
          </form>

          <div className="site-header__actions" aria-label="Header actions">
            <button
              className="site-header__icon-button site-header__search-button"
              type="button"
              aria-label="Search"
              aria-expanded={isMobileSearchOpen}
              onClick={() => setIsMobileSearchOpen((isOpen) => !isOpen)}
            >
              <SearchIcon />
            </button>
            <Link className="site-header__icon-link site-header__cart-link" to="/cart" aria-label={`Cart${cartItemCount ? `, ${cartItemCount} items` : ''}`}>
              <CartIcon />
              {cartItemCount ? <span className="site-header__cart-count">{cartItemCount}</span> : null}
            </Link>
            {isAuthenticated ? (
              <div className="site-header__account">
                <span>{authUser?.name.split(' ')[0]}</span>
                <button type="button" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            ) : (
              <Link className="site-header__icon-link" to="/login" aria-label="Login">
                <AccountIcon />
              </Link>
            )}
          </div>
        </Container>
        {isMobileSearchOpen ? (
          <Container className="site-header__mobile-search-container">
            <form className="site-header__mobile-search" role="search" onSubmit={handleSearchSubmit}>
              <SearchIcon />
              <label className="site-header__search-label" htmlFor="site-search-mobile">
                Search for products
              </label>
              <input
                id="site-search-mobile"
                type="search"
                placeholder="Search for products..."
                value={searchQuery}
                autoFocus
                onChange={(event) => setSearchQuery(event.target.value)}
              />
            </form>
          </Container>
        ) : null}
      </header>
    </>
  )
}
