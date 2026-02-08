/* 
 * AI-Assisted Component: Created using v0.ai for structural scaffolding and logic.
 * Refined by [Your Name].
 */

'use client'

import { useState, FormEvent } from 'react'
import Header from '@/components/Header'
import styles from '@/styles/Contact.module.css'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.hero}>
            <p className={styles.eyebrow}>Concierge desk</p>
            <h1 className={styles.title}>Let&apos;s style your next piece.</h1>
            <p className={styles.subtitle}>
              Speak with our studio team for appointments, gifting, or bespoke requests.
            </p>
          </div>

          <div className={styles.content}>
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" required />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" required />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows={5} required></textarea>
              </div>

              <button type="submit" className={styles.submitBtn}>
                Send Message
              </button>
              {submitted && (
                <p className={styles.formSuccess}>
                  Thank you. Our concierge will reply within 24 hours.
                </p>
              )}
            </form>

            <div className={styles.info}>
              <div className={styles.infoBox}>
                <h3>Email</h3>
                <p>info@luxejewelry.com</p>
              </div>
              <div className={styles.infoBox}>
                <h3>Phone</h3>
                <p>(555) 123-4567</p>
              </div>
              <div className={styles.infoBox}>
                <h3>Hours</h3>
                <p>Monday - Saturday</p>
                <p>10am - 6pm EST</p>
              </div>
              <div className={styles.infoBox}>
                <h3>Payment</h3>
                <p>Cash on delivery available nationwide.</p>
                <p>Insured shipping on every order.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
