/* 
 * AI-Assisted Component: Created using v0.ai for structural scaffolding and logic.
 * Refined by [Your Name].
 */

'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Header from '@/components/Header'
import OrnamentLoader from '@/components/OrnamentLoader'
import ProductCard from '@/components/ProductCard'
import styles from '@/styles/Home.module.css'

interface Product {
  id: string
  name: string
  price: number
  image: string
  category: string
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // TODO: Add error handling and retry logic for failed API calls
    // TODO: Add loading states with skeleton components
    const fetchProducts = async () => {
      try {
        setLoading(true)
        const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'
        const response = await fetch(`${apiBaseUrl}/products`)
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        const data = await response.json()
        setProducts(data)
      } catch (err) {
        console.error('Failed to fetch products:', err)
        setError('Failed to load products. Please make sure the backend server is running on localhost:5000')
        // TODO: Use mock data as fallback for development
        setProducts(MOCK_PRODUCTS)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  return (
    <>
      <Header />
      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>Luxe Atelier 2026</p>
            <h1 className={styles.title}>Jewelry that feels like a story</h1>
            <p className={styles.subtitle}>
              Hand-finished pieces for modern rituals. Celebrate everyday moments with
              heirloom-level craft.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryCta} href="#collection">Shop the edit</a>
              <Link className={styles.secondaryCta} href="/about">Our atelier</Link>
            </div>
          </div>
          <div className={styles.heroCard}>
            <div className={styles.heroCardTag}>Limited release</div>
            <h2>Celeste Collection</h2>
            <p>
              Sculptural gold forms with soft light-catching facets. Designed in small
              batches for collectors.
            </p>
            <span className={styles.heroCardMeta}>Ships in 48 hours</span>
          </div>
        </section>

        <section className={styles.highlights}>
          <div className={styles.highlightCard}>
            <h3>Ethical metals</h3>
            <p>Certified sources, traceable origins, uncompromising shine.</p>
          </div>
          <div className={styles.highlightCard}>
            <h3>Studio service</h3>
            <p>Complimentary resizing, lifetime polishing, and repair care.</p>
          </div>
          <div className={styles.highlightCard}>
            <h3>Packaging</h3>
            <p>Reusable linen boxes and handwritten notes for gifting.</p>
          </div>
        </section>

        {error && <div className={styles.warning}>{error}</div>}

        {loading ? (
          <div className={styles.loadingContainer}>
            <OrnamentLoader label="Curating pieces" />
          </div>
        ) : (
          <section className={styles.productsSection} id="collection">
            <div className={styles.sectionHeader}>
              <div>
                <p className={styles.sectionEyebrow}>Curated edit</p>
                <h2 className={styles.sectionTitle}>The Signature Selection</h2>
              </div>
              <span className={styles.sectionNote}>Crafted for day-to-night styling</span>
            </div>
            <div className={styles.grid}>
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}

        <section className={styles.story}>
          <div className={styles.storyContent}>
            <p className={styles.sectionEyebrow}>Made to last</p>
            <h2 className={styles.sectionTitle}>A studio-first approach to luxury</h2>
            <p className={styles.storyText}>
              We design slowly, produce responsibly, and obsess over the small details
              that elevate a piece from accessory to keepsake.
            </p>
            <Link className={styles.primaryCta} href="/contact">Request a consult</Link>
          </div>
          <div className={styles.storyPanel}>
            <div>
              <h3>48-hour dispatch</h3>
              <p>Insured shipping with white-glove delivery options.</p>
            </div>
            <div>
              <h3>Cash on delivery</h3>
              <p>Pay securely when your piece arrives.</p>
            </div>
            <div>
              <h3>Personal styling</h3>
              <p>Virtual appointments to build your jewelry wardrobe.</p>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

// TODO: Replace with actual data from backend
const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Diamond Solitaire Ring',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop',
    category: 'Rings',
  },
  {
    id: '2',
    name: 'Pearl Necklace',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop',
    category: 'Necklaces',
  },
  {
    id: '3',
    name: 'Gold Bracelet',
    price: 899,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop',
    category: 'Bracelets',
  },
  {
    id: '4',
    name: 'Sapphire Earrings',
    price: 1599,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop',
    category: 'Earrings',
  },
  {
    id: '5',
    name: 'Emerald Ring',
    price: 1899,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop',
    category: 'Rings',
  },
  {
    id: '6',
    name: 'Diamond Studs',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop',
    category: 'Earrings',
  },
]
