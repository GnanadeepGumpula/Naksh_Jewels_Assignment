import OrnamentLoader from '@/components/OrnamentLoader'
import styles from '@/styles/RouteLoader.module.css'

export default function Loading() {
  return (
    <div className={styles.screen}>
      <OrnamentLoader label="Preparing luxe" />
    </div>
  )
}
