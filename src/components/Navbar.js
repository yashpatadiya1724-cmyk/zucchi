"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <div className={styles.logoContainer}>
          <Link href="/">
            <Image 
              src="/images/zucchi/image_4_logo-preta-horizontal-e1742838949335-3.png" 
              alt="Zucchi Stones Logo" 
              width={180} 
              height={45} 
              className={styles.logo}
            />
          </Link>
        </div>
        
        <button 
          className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`${styles.menuContainer} ${menuOpen ? styles.menuOpen : ''}`}>
          <nav className={styles.nav}>
            <ul className={styles.navList}>
              <li><Link href="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
              <li><Link href="#about" onClick={() => setMenuOpen(false)}>About</Link></li>
              <li><Link href="#materials" onClick={() => setMenuOpen(false)}>Our Materials</Link></li>
              <li><Link href="#textures" onClick={() => setMenuOpen(false)}>Textures</Link></li>
              <li><Link href="#ambiances" onClick={() => setMenuOpen(false)}>Ambiances</Link></li>
              <li><Link href="#blog" onClick={() => setMenuOpen(false)}>Blog</Link></li>
              <li><Link href="#contact" onClick={() => setMenuOpen(false)}>Contact Us</Link></li>
            </ul>
          </nav>
          
          <div className={styles.actions}>
            <Link href="#client-area" className={styles.clientArea} onClick={() => setMenuOpen(false)}>Client Area</Link>
            <div className={styles.languages}>
              <span>EN</span>
              {/* Flags would go here */}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
