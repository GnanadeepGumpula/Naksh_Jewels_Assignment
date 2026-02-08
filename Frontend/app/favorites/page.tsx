/* 
 * AI-Assisted Component: Created using v0.ai for structural scaffolding and logic.
 * Refined by [Your Name].
 */

'use client'

import Link from 'next/link'
import Header from '@/components/Header'
import { useFavorites } from '@/context/FavoritesContext'
import { formatPrice } from '@/lib/utils'
import styles from '@/styles/Favorites.module.css'

export default function FavoritesPage() {
  const { favorites, removeFavorite, clearFavorites } = useFavorites()

  if (favorites.length === 0) {
    return (
      <>
        <Header />
        <main className={styles.main}>
          <div className={styles.emptyState}>
            <h1>Your Favorites</h1>
            <p>Your favorites list is empty. Start with the signature edit.</p>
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
        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>Saved pieces</p>
            <h1>Favorites</h1>
          </div>
          <button className={styles.clearBtn} onClick={clearFavorites}>
            Clear Favorites
          </button>
        </div>

        <div className={styles.grid}>
          {favorites.map((item) => (
            <div key={item.id} className={styles.card}>
              <img src={item.image || "/placeholder.svg"} alt={item.name} />
              <div className={styles.cardBody}>
                <div>
                  <p className={styles.name}>{item.name}</p>
                  <span className={styles.price}>{formatPrice(item.price)}</span>
                </div>
                <div className={styles.cardActions}>
                  <Link href={`/products/${item.id}`} className={styles.viewLink}>
                    View details
                  </Link>
                  <button
                    className={styles.removeBtn}
                    onClick={() => removeFavorite(item.id)}
                    type="button"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  )
}
