import styles from './TajMahalSection.module.css';

export default function TajMahalSection() {
  return (
    <section className={styles.tajSection}>
      <div className={styles.background}></div>
      <div className={styles.overlay}></div>
      
      <div className={styles.glassCard}>
        <div className={styles.eyebrow}>
          <span className={styles.eyebrowDot}></span>
          TAJ MAHAL ORIGINAL
        </div>
        <h2>Do you want to know the secret of Taj Mahal Original?</h2>
        <p>
          A real quartzite unique in the world, Taj Mahal presents a 
          warm white background that harmonizes with any project.
        </p>
        <a href="#" className={styles.link}>Learn more →</a>
      </div>
    </section>
  );
}
