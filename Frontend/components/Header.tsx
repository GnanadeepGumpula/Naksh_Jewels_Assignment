/* 
 * AI-Assisted Component: Created using v0.ai for structural scaffolding and logic.
 * Refined by [Your Name].
 */

'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useCart } from '@/context/CartContext'
import { useFavorites } from '@/context/FavoritesContext'
import styles from '@/styles/Header.module.css'

export default function Header() {
  const { cartCount } = useCart()
  const { favoritesCount } = useFavorites()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleToggle = () => {
    setIsMenuOpen((prev) => !prev)
  }

  const handleClose = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <h1 className={styles.logoText}>Luxe</h1>
        </Link>
        <button
          type="button"
          className={styles.menuButton}
          onClick={handleToggle}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
        >
          <span className={styles.menuLabel}>Menu</span>
          <span className={styles.menuIcon} aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
        <nav
          id="primary-navigation"
          className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}
        >
          <Link href="/" onClick={handleClose}>Shop</Link>
          <Link href="/about" onClick={handleClose}>About</Link>
          <Link href="/contact" onClick={handleClose}>Contact</Link>
        </nav>
        <div className={styles.iconGroup}>
          <Link href="/favorites" className={styles.iconLink} aria-label="Favorites">
            <svg viewBox="0 0 24 24" className={styles.icon} aria-hidden="true">
              <path
                d="M12 20s-6.5-4.2-8.5-7.6C1.6 9.8 2.6 6.8 5.3 5.8c1.8-.7 3.8 0 4.9 1.6 1.1-1.6 3.1-2.3 4.9-1.6 2.7 1 3.7 4 1.8 6.6C18.5 15.8 12 20 12 20z"
                fill="currentColor"
              />
            </svg>
            {favoritesCount > 0 && <span className={styles.badge}>{favoritesCount}</span>}
          </Link>
          <Link href="/cart" className={styles.iconLink} aria-label="Cart">
            <svg viewBox="0 0 24 24" className={styles.icon} aria-hidden="true">
              <path
                d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm10 0a2 2 0 1 0 .01 4A2 2 0 0 0 17 18zM6.3 6l.7 3.5h9.5l1.2-3.5H6.3z"
                fill="currentColor"
              />
              <path
                d="M4 3h2l1 5h11.5c.7 0 1.3.6 1.3 1.3 0 .2 0 .4-.1.6l-1.8 5.1c-.2.6-.8 1-1.4 1H8.3a1.5 1.5 0 0 1-1.4-1.1L4.6 4H4z"
                fill="currentColor"
              />
            </svg>
            {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
          </Link>
        </div>
      </div>
    </header>
  )
}
