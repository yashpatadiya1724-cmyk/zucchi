import Image from 'next/image';
import styles from './AboutBento.module.css';

export default function AboutBento() {
  return (
    <section id="about" className={`section-padding ${styles.bentoSection}`}>
      <div className="container">
        
        {/* Header Area */}
        <div className={styles.bentoHeader}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowDot}></span>
            OUR LEGACY
          </div>
          <h2>
            Since 1994, we have been transforming natural stones into art, bringing luxury and sophistication to the world through nature's masterpieces, each with a unique formation that took millions of years to create.
          </h2>
          <a href="#" className={styles.link}>Learn more →</a>
        </div>

        {/* Bento Grid */}
        <div className={styles.bentoGrid}>
          
          {/* Column 1 */}
          <div className={styles.col1}>
            {/* Top Text Card */}
            <div className={`${styles.card} ${styles.cardLight}`}>
              <div className={styles.cardTextContent}>
                <div>
                  <p className={styles.cardTextBody}>
                    Our pieces span generations, adding sophistication to any space, and remain relevant in any era. They are silent witnesses to history, always current, always imposing.
                  </p>
                </div>
                <div>
                  <p className={styles.statLabel} style={{fontSize: '1.5rem'}}>Unique stones</p>
                </div>
              </div>
            </div>
            
            {/* Bottom Image Card */}
            <div className={`${styles.card} ${styles.cardImage}`}>
              <Image 
                src="/images/zucchi/image_14_Chantilly-1-scaled.png" 
                alt="Chantilly Stone" 
                layout="fill"
              />
            </div>
          </div>

          {/* Column 2 */}
          <div className={styles.col2}>
            {/* Top Text Card */}
            <div className={`${styles.card} ${styles.cardDark}`}>
              <div className={styles.cardTextContent}>
                <div>
                  <h3 className={styles.statValue}>+100</h3>
                  <p className={styles.statLabel}>color options</p>
                </div>
                <div>
                  <p className={styles.cardTextBody}>
                    We offer a curated and diverse selection of quartzite, marble, crystal and granite, in over 100 different and unique colors. Each of our blocks is carefully chosen to provide sophistication and beauty.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Image Card */}
            <div className={`${styles.card} ${styles.cardImage}`}>
              <Image 
                src="/images/zucchi/image_8_Pedra-natural-Agatha-Blue.png" 
                alt="Agatha Blue Natural Stone" 
                layout="fill"
              />
            </div>
          </div>

          {/* Column 3 */}
          <div className={styles.col3}>
            {/* Top Image Card */}
            <div className={`${styles.card} ${styles.cardImage}`}>
              <Image 
                src="/images/zucchi/image_5_Sede-Zucchi.png" 
                alt="Zucchi Headquarters" 
                layout="fill"
              />
            </div>

            {/* Bottom Text Card */}
            <div className={`${styles.card} ${styles.cardBlueish}`}>
              <div className={styles.cardTextContent} style={{justifyContent: 'center'}}>
                <div>
                  <h3 className={styles.statValue} style={{fontSize: '1.8rem'}}>Headquarters Zucchi</h3>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
