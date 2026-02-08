import styles from '@/styles/OrnamentLoader.module.css'

export default function OrnamentLoader({ label = 'Loading...' }: { label?: string }) {
  return (
    <div className={styles.wrapper} role="status" aria-live="polite">
      <div className={styles.orb}>
        <div className={styles.gem}></div>
        <div className={styles.sparkle}></div>
      </div>
      <p className={styles.label}>{label}</p>
    </div>
  )
}
