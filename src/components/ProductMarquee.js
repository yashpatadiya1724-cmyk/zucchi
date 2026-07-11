import Image from 'next/image';
import styles from './ProductMarquee.module.css';

export default function ProductMarquee() {
  const images = [
    { src: '/images/zucchi/image_7_Pedra-natural-Amazon-scaled.png', title: 'Amazon Quartzite', subtitle: 'Exquisite natural stone for luxury interiors.' },
    { src: '/images/zucchi/image_8_Pedra-natural-Agatha-Blue.png', title: 'Agatha Blue', subtitle: 'From full-home makeovers to single-room transformations.' },
    { src: '/images/zucchi/image_11_Matarazzo-scaled.png', title: 'Matarazzo', subtitle: 'A silent witness to history, always imposing.' },
    { src: '/images/zucchi/image_13_Taj-Mahal-2.png', title: 'Taj Mahal Original', subtitle: 'Adding sophistication to any space.' },
    { src: '/images/zucchi/image_14_Chantilly-1-scaled.png', title: 'Chantilly', subtitle: 'Top-purity stones meeting your luxurious standards.' },
    { src: '/images/zucchi/image_16_Iris-White.png', title: 'Iris White', subtitle: 'Transforming natural stones into art.' },
  ];

  // We duplicate the array to allow for a seamless infinite loop animation.
  // The CSS translates by -50%, which perfectly loops one set of images.
  const duplicatedImages = [...images, ...images];

  return (
    <section id="products" className={styles.marqueeSection}>
      
      {/* Header Area */}
      <div className={styles.bentoHeader}>
        <div className={styles.eyebrow}>
          <span className={styles.eyebrowDot}></span>
          OUR SURFACES
        </div>
        <h2>
          Each ornamental stone reflects ancient natural processes, revealing unique surfaces that balance strength and refinement.
        </h2>
        <a href="#" className={styles.link}>Learn more →</a>
      </div>

      {/* Infinite Scrolling Marquee */}
      <div className={styles.marqueeContainer}>
        <div className={styles.marqueeTrack}>
          {duplicatedImages.map((img, i) => (
            <div key={i} className={styles.marqueeCard}>
              <Image 
                src={img.src} 
                alt={img.title} 
                layout="fill"
              />
              <div className={styles.cardOverlay}>
                <h3 className={styles.cardTitle}>{img.title}</h3>
                <p className={styles.cardSubtitle}>{img.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
    </section>
  );
}
