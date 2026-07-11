import Image from 'next/image';
import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContainer}`}>
        <div className={styles.brandCol}>
          <Image 
            src="/images/zucchi/image_6_Brasao-Zucchi-e1748031432236.png" 
            alt="Zucchi Coat of Arms" 
            width={120} 
            height={154} 
            className={styles.footerLogo}
          />
        </div>
        
        <div className={styles.linksCol}>
          <h4>Zucchi</h4>
          <ul>
            <li><Link href="#about">Since 1994</Link></li>
            <li><Link href="#production">Production Structure</Link></li>
            <li><Link href="#innovation">Innovation and technology</Link></li>
            <li><Link href="#sustainability">Socio-environmental impact</Link></li>
          </ul>
        </div>
        
        <div className={styles.linksCol}>
          <h4>Our Materials</h4>
          <ul>
            <li><Link href="#textures">Textures</Link></li>
            <li><Link href="#ambiances">Ambiances</Link></li>
            <li><Link href="#where-to-buy">Where to buy</Link></li>
          </ul>
        </div>
        
        <div className={styles.linksCol}>
          <h4>Help</h4>
          <ul>
            <li><Link href="#contact">Contact Information</Link></li>
            <li><Link href="#terms">Terms of Use</Link></li>
            <li><Link href="#privacy">Privacy Policy</Link></li>
            <li><Link href="#whistleblower">Whistleblower Channel</Link></li>
          </ul>
        </div>
      </div>
      
      <div className={`container ${styles.bottomBar}`}>
        <p>
          2023 © Zucchi Luxury Stones by <a href="https://www.udaanworks.com/" target="_blank" rel="noopener noreferrer" style={{color: 'inherit', textDecoration: 'underline'}}>https://www.udaanworks.com/</a>
        </p>
        <div className={styles.socialLinks}>
          <a href="#">Fb</a>
          <a href="#">In</a>
          <a href="#">Ig</a>
        </div>
      </div>
    </footer>
  );
}
