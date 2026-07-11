import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.background}>
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className={styles.video}
        >
          <source src="/images/zucchi/fb_hero_video.mp4" type="video/mp4" />
        </video>
        <div className={styles.overlay}></div>
      </div>
      
      <div className={`container ${styles.content}`}>
        <p className={styles.preTitle}>From the center of the Earth to design.</p>
        <h1 className={styles.title}>
          <span className={styles.line1}>Connecting people to</span> <br />
          <span className={styles.line2}>nature.</span>
        </h1>
        <button className={styles.cta}>
          View our materials
        </button>
      </div>

      <div className={styles.scrollIndicator}>
        <div className={styles.mouse}>
          <div className={styles.wheel}></div>
        </div>
        <span className={styles.scrollText}>Scroll</span>
      </div>
    </section>
  );
}
