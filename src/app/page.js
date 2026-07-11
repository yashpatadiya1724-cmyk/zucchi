import Hero from '../components/Hero';
import ProductMarquee from '../components/ProductMarquee';
import TrendingStones from '../components/TrendingStones';
import TajMahalSection from '../components/TajMahalSection';
import CoatOfArmsSection from '../components/CoatOfArmsSection';
import Image from 'next/image';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <Hero />
      
      {/* Product Slider Section (Services) */}
      <ProductMarquee />

      {/* Trending Stones Pill Section */}
      <TrendingStones />

      {/* Coat of Arms Section */}
      <CoatOfArmsSection />

      {/* Legacy Section */}
      <section id="legacy" className={`section-padding ${styles.materialsSection}`}>
        <div className="container">
          <div className={styles.materialsHeader} style={{maxWidth: '900px'}}>
            <div style={{display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-secondary)', justifyContent: 'center'}}>
              <span style={{width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--color-accent)'}}></span>
              OUR LEGACY
            </div>
            <h2 style={{fontFamily: 'var(--font-heading), serif', fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', color: 'var(--color-primary)', marginTop: '1.5rem', lineHeight: '1.3'}}>
              Since 1994, we have been transforming natural stones into art, bringing luxury and sophistication to the world through nature's masterpieces, each with a unique formation that took millions of years to create.
            </h2>
            <a href="#" className={styles.link} style={{marginTop: '2rem', display: 'inline-block'}}>Learn more →</a>
          </div>
        </div>
      </section>

      {/* Taj Mahal Glassmorphism Section */}
      <TajMahalSection />

      {/* Newsletter Section */}
      <section className={`section-padding ${styles.newsletterSection}`}>
        <div className={`container ${styles.newsletterContainer}`}>
          <h3>Sign up to follow our content</h3>
          <form className={styles.newsletterForm}>
            <div className={styles.inputGroup}>
              <input type="text" placeholder="Name" required />
            </div>
            <div className={styles.inputGroup}>
              <input type="email" placeholder="E-mail" required />
            </div>
            <button type="submit" className={styles.submitBtn}>Send</button>
          </form>
        </div>
      </section>
      
    </main>
  );
}
