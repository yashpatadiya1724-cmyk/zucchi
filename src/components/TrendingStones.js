import Image from 'next/image';
import styles from './TrendingStones.module.css';

export default function TrendingStones() {
  const stones = [
    { src: '/images/zucchi/image_7_Pedra-natural-Amazon-scaled.png', title: 'Cipollino' },
    { src: '/images/zucchi/image_8_Pedra-natural-Agatha-Blue.png', title: 'Rosso Levanto' },
    { src: '/images/zucchi/image_16_Iris-White.png', title: 'Statuario' },
    { src: '/images/zucchi/image_11_Matarazzo-scaled.png', title: 'Sahara Noir' },
    { src: '/images/zucchi/image_13_Taj-Mahal-2.png', title: 'Fior di Bosco' },
  ];

  return (
    <section className={styles.trendingSection}>
      <div className="container">
        <div className={styles.titleContainer}>
          <h2>Trending Marbles</h2>
          <h3>of 2026</h3>
        </div>
        
        <div className={styles.pillGrid}>
          {stones.map((stone, index) => (
            <div key={index} className={styles.pillWrapper}>
              <div className={styles.pillImage}>
                <Image 
                  src={stone.src} 
                  alt={stone.title} 
                  layout="fill"
                />
              </div>
              <div className={styles.pillLabel}>{stone.title}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
