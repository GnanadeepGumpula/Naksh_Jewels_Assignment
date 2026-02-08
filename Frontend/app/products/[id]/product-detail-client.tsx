/* 
 * AI-Assisted Component: Created using v0.ai for structural scaffolding and logic.
 * Refined by [Your Name].
 */

'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import Header from '@/components/Header'
import { useCart } from '@/context/CartContext'
import { useFavorites } from '@/context/FavoritesContext'
import { formatPrice } from '@/lib/utils'
import { ProductDetail } from '@/data/products'
import styles from '@/styles/ProductDetail.module.css'

interface ProductDetailClientProps {
  product: ProductDetail
  allProducts: ProductDetail[]
}

export default function ProductDetailClient({ product, allProducts }: ProductDetailClientProps) {
  const { addToCart } = useCart()
  const { toggleFavorite, isFavorite } = useFavorites()
  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const [selectedStone, setSelectedStone] = useState(product.stones[0])
  const [engraving, setEngraving] = useState('')

  const favorited = isFavorite(product.id)

  const similarProducts = useMemo(
    () => allProducts.filter((item) => item.category === product.category && item.id !== product.id),
    [allProducts, product]
  )

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    })
  }

  const handleToggleFavorite = () => {
    toggleFavorite({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
    })
  }

  return (
    <>
      <Header />
      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.media}>
            <img src={product.image} alt={product.name} className={styles.image} />
          </div>
          <div className={styles.info}>
            <p className={styles.eyebrow}>{product.category}</p>
            <h1>{product.name}</h1>
            <p className={styles.price}>{formatPrice(product.price)}</p>
            <p className={styles.description}>{product.description}</p>
            <p className={styles.story}>{product.story}</p>

            <div className={styles.optionGroup}>
              <span>Size</span>
              <div className={styles.optionRow}>
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`${styles.optionChip} ${selectedSize === size ? styles.activeChip : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.optionGroup}>
              <span>Stone</span>
              <div className={styles.optionRow}>
                {product.stones.map((stone) => (
                  <button
                    key={stone}
                    type="button"
                    className={`${styles.optionChip} ${selectedStone === stone ? styles.activeChip : ''}`}
                    onClick={() => setSelectedStone(stone)}
                  >
                    {stone}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.optionGroup}>
              <span>Engraving</span>
              <input
                type="text"
                value={engraving}
                onChange={(event) => setEngraving(event.target.value)}
                placeholder="Optional engraving"
                className={styles.input}
              />
            </div>

            <div className={styles.actions}>
              <button className={styles.primaryButton} onClick={handleAddToCart}>
                Add to Cart
              </button>
              <button
                className={`${styles.secondaryButton} ${favorited ? styles.favoriteActive : ''}`}
                onClick={handleToggleFavorite}
                type="button"
              >
                {favorited ? 'Favorited' : 'Add to Favorites'}
              </button>
              <Link href="/favorites" className={styles.textLink}>
                View Favorites
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.details}>
          <div>
            <h2>Materials</h2>
            <ul>
              {product.materials.map((material) => (
                <li key={material}>{material}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Care guide</h2>
            <p>Store in a soft pouch, avoid harsh chemicals, and polish with a dry cloth.</p>
            <p>Complimentary annual cleaning at our studio.</p>
          </div>
        </section>

        <section className={styles.reviews}>
          <h2>Reviews</h2>
          <div className={styles.reviewGrid}>
            {product.reviews.map((review) => (
              <article key={review.name} className={styles.reviewCard}>
                <h3>{review.name}</h3>
                <p className={styles.reviewRating}>Rating: {review.rating}/5</p>
                <p>{review.text}</p>
              </article>
            ))}
          </div>
        </section>

        {similarProducts.length > 0 && (
          <section className={styles.similar}>
            <h2>Similar pieces</h2>
            <div className={styles.similarGrid}>
              {similarProducts.map((item) => (
                <Link key={item.id} href={`/products/${item.id}`} className={styles.similarCard}>
                  <img src={item.image} alt={item.name} />
                  <div>
                    <p>{item.name}</p>
                    <span>{formatPrice(item.price)}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  )
}
