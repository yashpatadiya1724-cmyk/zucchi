import Image from 'next/image';
import styles from './CoatOfArmsSection.module.css';

export default function CoatOfArmsSection() {
  return (
    <section className={`section-padding ${styles.coatSection}`}>
      <div className={`container ${styles.coatContainer}`}>
        
        <div className={styles.imageWrapper}>
          <div className={styles.glow}></div>
          <Image 
            src="/images/zucchi/image_6_Brasao-Zucchi-e1748031432236.png" 
            alt="Zucchi Coat of Arms" 
            width={300} 
            height={384} 
            className={styles.coatImage}
          />
        </div>

        <div className={styles.contentWrapper}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowDot}></span>
            Heritage & Tradition
          </div>
          
          <h2 className={styles.title}>The Zucchi Coat of Arms</h2>
          
          <p className={styles.description}>
            Our roots are deeply embedded in Italy, where our ancestors lived in harmony with agriculture and the earth. 
            Here, we maintain that sacred tradition, but instead of cultivating land, we cultivate nature&apos;s most beautiful stones. 
            Just like a fine wine, the earth takes its time to produce masterpieces. We are here to respect its process, 
            bringing luxury and history from our family to yours.
          </p>
          
          <a href="#history" className={styles.link}>
            Discover Our History →
          </a>
        </div>

      </div>
    </section>
  );
}
