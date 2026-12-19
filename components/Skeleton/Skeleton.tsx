import styles from "./Skeleton.module.css"

export default function Skeleton() {
  return (
    <div className={styles.card} role="status" aria-label="Loading">
      <div className={styles.header}>
        <div className={styles.avatar} />
        <div className={styles.headerLines}>
          <div className={styles.title} />
          <div className={styles.subtitle} />
        </div>
      </div>
      <div className={styles.body}>
        <div className={styles.line} />
        <div className={styles.line} />
        <div className={styles.lineShort} />
      </div>
    </div>
  )
}
