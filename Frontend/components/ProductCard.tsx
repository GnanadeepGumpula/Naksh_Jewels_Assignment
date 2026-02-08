/* 
 * AI-Assisted Component: Created using v0.ai for structural scaffolding and logic.
 * Refined by [Your Name].
 */

'use client'

import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { useFavorites } from '@/context/FavoritesContext'
import { formatPrice } from '@/lib/utils'
import styles from '@/styles/ProductCard.module.css'

interface Product {
  id: string
  name: string
  price: number
  image: string
  category: string
}

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart()
  const { toggleFavorite, isFavorite } = useFavorites()

  const favorited = isFavorite(product.id)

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
    <div className={styles.card}>
      <Link className={styles.imageLink} href={`/products/${product.id}`}>
        <div className={styles.imageContainer}>
          <img src={product.image || "/placeholder.svg"} alt={product.name} className={styles.image} />
        </div>
      </Link>
      <div className={styles.content}>
        <p className={styles.category}>{product.category}</p>
        <Link className={styles.nameLink} href={`/products/${product.id}`}>
          <h3 className={styles.name}>{product.name}</h3>
        </Link>
        <p className={styles.price}>{formatPrice(product.price)}</p>
        {/* TODO: Add product rating/reviews display */}
        <div className={styles.actions}>
          <button className={styles.addButton} onClick={handleAddToCart}>
            Add to Cart
          </button>
          <button
            className={`${styles.favoriteButton} ${favorited ? styles.favoriteActive : ''}`}
            onClick={handleToggleFavorite}
            type="button"
          >
            {favorited ? 'Favorited' : 'Add to Favorites'}
          </button>
        </div>
      </div>
    </div>
  )
}
