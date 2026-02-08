/* 
 * AI-Assisted Component: Created using v0.ai for structural scaffolding and logic.
 * Refined by [Your Name].
 */

import Header from '@/components/Header'
import styles from '@/styles/About.module.css'

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.hero}>
            <p className={styles.eyebrow}>Our atelier</p>
            <h1 className={styles.title}>Luxe is a modern heirloom house.</h1>
            <p className={styles.intro}>
              We craft jewelry for daily rituals, grounded in artistry and responsible sourcing.
              Each piece is made to carry stories across generations.
            </p>
          </div>

          <section className={styles.section}>
            <h2>Our Story</h2>
            <p>
              From a small studio in 2012 to a global atelier, Luxe has always focused on
              sculptural silhouettes and a refined, effortless elegance.
            </p>
          </section>

          <section className={styles.values}>
            <div className={styles.valueCard}>
              <h3>Craft</h3>
              <p>Master goldsmiths shape, polish, and finish every design by hand.</p>
            </div>
            <div className={styles.valueCard}>
              <h3>Clarity</h3>
              <p>Transparent sourcing, traceable materials, and ethical partnerships.</p>
            </div>
            <div className={styles.valueCard}>
              <h3>Service</h3>
              <p>Lifetime polishing, resizing, and expert care from our studio team.</p>
            </div>
          </section>

          <section className={styles.section}>
            <h2>Visit</h2>
            <p>Studio appointments: Mon - Sat, 10am - 6pm EST</p>
            <p>Email: info@luxejewelry.com</p>
            <p>Phone: (555) 123-4567</p>
          </section>
        </div>
      </main>
    </>
  )
}
