/* 
 * AI-Assisted Component: Created using v0.ai for structural scaffolding and logic.
 * Refined by [Your Name].
 */

'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Header from '@/components/Header'
import { formatPrice } from '@/lib/utils'
import styles from '@/styles/Confirmation.module.css'

interface OrderItem {
  id: string
  name: string
  price: number
  quantity: number
}

interface OrderData {
  id: string
  items: OrderItem[]
  total: number
  customer: {
    fullName: string
    email: string
    phone: string
    address: string
    city: string
    state: string
    postalCode: string
  }
  paymentMethod: string
  placedAt: string
}

export default function ConfirmationPage() {
  const [order, setOrder] = useState<OrderData | null>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('luxe-last-order')
      if (stored) {
        setOrder(JSON.parse(stored))
      }
    }
  }, [])

  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.card}>
            <p className={styles.eyebrow}>Order confirmed</p>
            <h1>Thank you for your purchase.</h1>
            <p className={styles.subtitle}>
              Your Luxe piece is being prepared. A concierge will contact you to confirm delivery.
            </p>

            {!order ? (
              <div className={styles.emptyState}>
                <p>We could not find a recent order.</p>
                <Link href="/" className={styles.primaryButton}>
                  Return to shop
                </Link>
              </div>
            ) : (
              <div className={styles.orderDetails}>
                <div className={styles.orderMeta}>
                  <div>
                    <span>Order ID</span>
                    <strong>{order.id}</strong>
                  </div>
                  <div>
                    <span>Payment</span>
                    <strong>{order.paymentMethod}</strong>
                  </div>
                  <div>
                    <span>Total</span>
                    <strong>{formatPrice(order.total)}</strong>
                  </div>
                </div>

                <div className={styles.items}>
                  {order.items.map((item) => (
                    <div key={item.id} className={styles.itemRow}>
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

                <div className={styles.address}>
                  <h2>Delivery address</h2>
                  <p>{order.customer.fullName}</p>
                  <p>{order.customer.address}</p>
                  <p>
                    {order.customer.city}, {order.customer.state} {order.customer.postalCode}
                  </p>
                  <p>{order.customer.phone}</p>
                </div>

                <div className={styles.actions}>
                  <Link href="/" className={styles.primaryButton}>
                    Continue shopping
                  </Link>
                  <Link href="/contact" className={styles.secondaryButton}>
                    Contact concierge
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  )
}
