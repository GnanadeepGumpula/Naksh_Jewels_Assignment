/* 
 * AI-Assisted Component: Created using v0.ai for structural scaffolding and logic.
 * Refined by [Your Name].
 */

'use client'

import Link from 'next/link'
import Header from '@/components/Header'
import { useCart } from '@/context/CartContext'
import { formatPrice } from '@/lib/utils'
import styles from '@/styles/Cart.module.css'

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart()

  if (cart.length === 0) {
    return (
      <>
        <Header />
        <main className={styles.main}>
          <div className={styles.emptyCart}>
            <h1>Your Cart</h1>
            <p>Your cart is empty. Start with the signature edit.</p>
            <Link href="/" className={styles.continueLink}>
              Continue Shopping
            </Link>
          </div>
        </main>
      </>
    )
  }

  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className={styles.pageHeader}>
          <p className={styles.eyebrow}>Your edit</p>
          <h1 className={styles.title}>Shopping Cart</h1>
          <p className={styles.subtitle}>Review your selections before checkout.</p>
        </div>

        <div className={styles.cartContainer}>
          <section className={styles.itemsSection}>
            <div className={styles.itemsHeader}>
              <span>Product</span>
              <span>Price</span>
              <span>Quantity</span>
              <span>Subtotal</span>
              <span></span>
            </div>

            <div className={styles.items}>
              {cart.map((item) => (
                <div key={item.id} className={styles.cartItem}>
                  <div className={styles.productInfo}>
                    <img src={item.image || "/placeholder.svg"} alt={item.name} className={styles.image} />
                    <span className={styles.name}>{item.name}</span>
                  </div>
                  <span className={styles.price}>{formatPrice(item.price)}</span>
                  <div className={styles.quantityControl}>
                    <button
                      className={styles.quantityBtn}
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <span className={styles.quantityValue}>{item.quantity}</span>
                    <button
                      className={styles.quantityBtn}
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <span className={styles.subtotal}>
                    {formatPrice(item.price * item.quantity)}
                  </span>
                  <button
                    className={styles.removeBtn}
                    onClick={() => removeFromCart(item.id)}
                    aria-label="Remove item"
                  >
                    x
                  </button>
                </div>
              ))}
            </div>
          </section>

          <aside className={styles.summary}>
            <div className={styles.summaryBox}>
              <h2>Order Summary</h2>
              <div className={styles.summaryRow}>
                <span>Subtotal</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className={styles.summaryDivider}></div>
              <div className={styles.summaryTotal}>
                <span>Total</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <Link href="/checkout" className={styles.checkoutBtn}>
                Proceed to Checkout
              </Link>
              <Link href="/" className={styles.continueLink}>
                Continue Shopping
              </Link>
            </div>

            <button className={styles.clearBtn} onClick={clearCart}>
              Clear Cart
            </button>
          </aside>
        </div>
      </main>
    </>
  )
}
