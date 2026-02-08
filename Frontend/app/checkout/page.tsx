/* 
 * AI-Assisted Component: Created using v0.ai for structural scaffolding and logic.
 * Refined by [Your Name].
 */

'use client'

import { useMemo, useState, ChangeEvent, FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/Header'
import { useCart } from '@/context/CartContext'
import { formatPrice } from '@/lib/utils'
import styles from '@/styles/Checkout.module.css'

interface CheckoutFormState {
  fullName: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  postalCode: string
  notes: string
}

export default function CheckoutPage() {
  const router = useRouter()
  const { cart, cartTotal, clearCart } = useCart()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formState, setFormState] = useState<CheckoutFormState>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    notes: '',
  })

  const itemCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart]
  )

  if (cart.length === 0) {
    return (
      <>
        <Header />
        <main className={styles.main}>
          <div className={styles.emptyState}>
            <h1>Your cart is empty</h1>
            <p>Add pieces before checking out.</p>
            <Link href="/" className={styles.primaryButton}>
              Return to shop
            </Link>
          </div>
        </main>
      </>
    )
  }

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setFormState((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)

    const orderId = `LX-${Date.now()}`
    const order = {
      id: orderId,
      items: cart,
      total: cartTotal,
      customer: formState,
      paymentMethod: 'Cash on Delivery',
      placedAt: new Date().toISOString(),
    }

    if (typeof window !== 'undefined') {
      localStorage.setItem('luxe-last-order', JSON.stringify(order))
    }

    clearCart()
    router.push('/confirmation')
  }

  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.header}>
            <p className={styles.eyebrow}>Checkout</p>
            <h1>Finalize your order</h1>
            <p>Cash on delivery is available for every order.</p>
          </div>

          <div className={styles.layout}>
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.section}>
                <h2>Contact details</h2>
                <div className={styles.grid}>
                  <label className={styles.field}>
                    Full name
                    <input
                      type="text"
                      name="fullName"
                      value={formState.fullName}
                      onChange={handleChange}
                      required
                    />
                  </label>
                  <label className={styles.field}>
                    Email
                    <input
                      type="email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      required
                    />
                  </label>
                  <label className={styles.field}>
                    Phone
                    <input
                      type="tel"
                      name="phone"
                      value={formState.phone}
                      onChange={handleChange}
                      required
                    />
                  </label>
                </div>
              </div>

              <div className={styles.section}>
                <h2>Shipping address</h2>
                <div className={styles.grid}>
                  <label className={styles.field}>
                    Street address
                    <input
                      type="text"
                      name="address"
                      value={formState.address}
                      onChange={handleChange}
                      required
                    />
                  </label>
                  <label className={styles.field}>
                    City
                    <input
                      type="text"
                      name="city"
                      value={formState.city}
                      onChange={handleChange}
                      required
                    />
                  </label>
                  <label className={styles.field}>
                    State
                    <input
                      type="text"
                      name="state"
                      value={formState.state}
                      onChange={handleChange}
                      required
                    />
                  </label>
                  <label className={styles.field}>
                    Postal code
                    <input
                      type="text"
                      name="postalCode"
                      value={formState.postalCode}
                      onChange={handleChange}
                      required
                    />
                  </label>
                  <label className={styles.field}>
                    Order notes
                    <textarea
                      name="notes"
                      rows={3}
                      value={formState.notes}
                      onChange={handleChange}
                    />
                  </label>
                </div>
              </div>

              <div className={styles.section}>
                <h2>Payment</h2>
                <div className={styles.paymentOption}>
                  <div>
                    <p className={styles.paymentTitle}>Cash on delivery</p>
                    <p className={styles.paymentNote}>Pay at your doorstep after delivery.</p>
                  </div>
                  <span className={styles.paymentBadge}>Default</span>
                </div>
              </div>

              <button className={styles.primaryButton} type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Placing order...' : 'Confirm order'}
              </button>
            </form>

            <aside className={styles.summary}>
              <div className={styles.summaryCard}>
                <h2>Order summary</h2>
                <p className={styles.summaryMeta}>{itemCount} items</p>
                <div className={styles.items}>
                  {cart.map((item) => (
                    <div className={styles.itemRow} key={item.id}>
                      <div>
                        <p className={styles.itemName}>{item.name}</p>
                        <span className={styles.itemMeta}>Qty {item.quantity}</span>
                      </div>
                      <span className={styles.itemPrice}>
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className={styles.divider}></div>
                <div className={styles.summaryRow}>
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Total</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
              </div>
              <Link href="/cart" className={styles.secondaryButton}>
                Back to cart
              </Link>
            </aside>
          </div>
        </div>
      </main>
    </>
  )
}
