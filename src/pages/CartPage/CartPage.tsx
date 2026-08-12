import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Container } from '../../components/common/Container'
import { Newsletter } from '../../components/layout/Newsletter'
import { getProducts } from '../../services/productService'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { decreaseQuantity, increaseQuantity, removeItem, selectCartItems } from '../../store/cart/cartSlice'
import type { CartItem as CartLineItem } from '../../store/cart/cartSlice'
import type { Product } from '../../types/product'
import { CartItem } from './components/CartItem'
import { OrderSummary } from './components/OrderSummary'
import './CartPage.css'

export type ResolvedCartItem = CartLineItem & {
  product: Product
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="m6 3 5 5-5 5" />
    </svg>
  )
}

function CartBreadcrumb() {
  return (
    <nav className="cart-breadcrumb" aria-label="Breadcrumb">
      <ol>
        <li>
          <Link to="/">Home</Link>
          <ChevronIcon />
        </li>
        <li>
          <span aria-current="page">Cart</span>
        </li>
      </ol>
    </nav>
  )
}

export function CartPage() {
  const dispatch = useAppDispatch()
  const cartItems = useAppSelector(selectCartItems)
  const [productsById, setProductsById] = useState<Map<string, Product>>(new Map())
  const [productStatus, setProductStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  useEffect(() => {
    let isActive = true

    async function loadCartProducts() {
      if (!cartItems.length) {
        setProductsById(new Map())
        setProductStatus('idle')
        return
      }

      setProductStatus('loading')

      try {
        const response = await getProducts()

        if (!isActive) {
          return
        }

        setProductsById(new Map(response.products.map((product) => [product.id, product])))
        setProductStatus('success')
      } catch {
        if (!isActive) {
          return
        }

        setProductsById(new Map())
        setProductStatus('error')
      }
    }

    void loadCartProducts()

    return () => {
      isActive = false
    }
  }, [cartItems.length])

  const resolvedItems = useMemo(
    () =>
      cartItems.reduce<ResolvedCartItem[]>((items, item) => {
        const product = productsById.get(item.productId)

        if (!product) {
          return items
        }

        items.push({ ...item, product })
        return items
      }, []),
    [cartItems, productsById],
  )
  const missingProductIds = useMemo(
    () => (productStatus === 'success' ? cartItems.filter((item) => !productsById.has(item.productId)).map((item) => item.productId) : []),
    [cartItems, productStatus, productsById],
  )
  const subtotal = useMemo(() => resolvedItems.reduce((total, item) => total + item.product.price * item.quantity, 0), [resolvedItems])

  function getItemIdentity(item: CartLineItem) {
    return {
      productId: item.productId,
      selectedColor: item.selectedColor,
      selectedSize: item.selectedSize,
    }
  }

  return (
    <main className="cart-page">
      <Container>
        <CartBreadcrumb />
        <h1>YOUR CART</h1>

        {productStatus === 'loading' ? (
          <div className="cart-page__empty">
            <h2>Loading cart...</h2>
            <p>Please wait while we load the latest product details.</p>
          </div>
        ) : null}

        {productStatus === 'error' ? (
          <div className="cart-page__empty">
            <h2>Unable to load cart products</h2>
            <p>Please check that the backend API is running, then refresh this page.</p>
          </div>
        ) : null}

        {productStatus !== 'loading' && productStatus !== 'error' && missingProductIds.length ? (
          <div className="cart-page__notice" role="status">
            Some cart products are no longer available: {missingProductIds.join(', ')}
          </div>
        ) : null}

        {productStatus !== 'loading' && productStatus !== 'error' && resolvedItems.length ? (
          <div className="cart-page__layout">
            <section className="cart-list" aria-label="Cart items">
              {resolvedItems.map((item) => (
                <CartItem
                  item={item}
                  onDecrease={() => dispatch(decreaseQuantity(getItemIdentity(item)))}
                  onIncrease={() => dispatch(increaseQuantity(getItemIdentity(item)))}
                  onRemove={() => dispatch(removeItem(getItemIdentity(item)))}
                  key={`${item.productId}-${item.selectedColor ?? 'none'}-${item.selectedSize ?? 'none'}`}
                />
              ))}
            </section>
            <OrderSummary subtotal={subtotal} />
          </div>
        ) : productStatus !== 'loading' && productStatus !== 'error' ? (
          <div className="cart-page__empty">
            <h2>Your cart is empty</h2>
            <p>Items you add to your cart will show up here.</p>
            <Link to="/">Continue Shopping</Link>
          </div>
        ) : null}
      </Container>
      <Newsletter />
    </main>
  )
}
