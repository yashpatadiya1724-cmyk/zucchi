'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import styles from './ScatterSection.module.css';
import Image from 'next/image';

export default function ScatterSection() {
  const containerRef = useRef(null);
  
  // Track the scroll progress of the container section
  // 0 is when the top of the section reaches the bottom of viewport
  // 1 is when the bottom of the section reaches the top of viewport
  // We want to track from when the top of section hits the top of viewport, 
  // to when the bottom of section hits the bottom of viewport.
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Text animation: starts hidden, fades in and scales slightly as we scroll
  const textOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const textScale = useTransform(scrollYProgress, [0, 0.3], [0.8, 1]);

  // Define images with their start (center-ish) and end (scattered) positions
  const images = [
    {
      src: '/images/zucchi/image_5_Sede-Zucchi.png',
      width: 250, height: 160,
      startX: "-10vw", startY: "-10vh",
      endX: "-35vw", endY: "-30vh",
      startR: -5, endR: -15
    },
    {
      src: '/images/zucchi/image_13_Taj-Mahal-2.png',
      width: 280, height: 180,
      startX: "10vw", startY: "-15vh",
      endX: "35vw", endY: "-35vh",
      startR: 5, endR: 15
    },
    {
      src: '/images/zucchi/image_10_Calacatta-Columbus_banheiro2-scaled.png',
      width: 200, height: 250,
      startX: "-15vw", startY: "10vh",
      endX: "-40vw", endY: "25vh",
      startR: -2, endR: -10
    },
    {
      src: '/images/zucchi/image_7_Pedra-natural-Amazon-scaled.png',
      width: 260, height: 180,
      startX: "15vw", startY: "15vh",
      endX: "35vw", endY: "35vh",
      startR: 8, endR: 20
    },
    {
      src: '/images/zucchi/image_18_cristal-zucchi-e1749045950600.png',
      width: 220, height: 220,
      startX: "-5vw", startY: "-20vh",
      endX: "-15vw", endY: "-45vh",
      startR: -8, endR: -25
    },
    {
      src: '/images/zucchi/image_14_Chantilly-1-scaled.png',
      width: 240, height: 160,
      startX: "5vw", startY: "25vh",
      endX: "15vw", endY: "45vh",
      startR: 3, endR: 12
    },
  ];

  return (
    <section ref={containerRef} className={styles.scatterSection}>
      <div className={styles.stickyContainer}>
        
        {/* Central Text */}
        <motion.div 
          className={styles.centerText}
          style={{ opacity: textOpacity, scale: textScale }}
        >
          <h2>World's Finest Stone,<br/>Curated for you</h2>
          <p>
            We source exceptional stone from across the globe and help architects 
            execute luxury projects at scale, with consistency you can trust.
          </p>
        </motion.div>

        {/* Scattered Images */}
        {images.map((img, i) => (
          <ScatterImage key={i} img={img} scrollYProgress={scrollYProgress} />
        ))}

      </div>
    </section>
  );
}

function ScatterImage({ img, scrollYProgress }) {
  const x = useTransform(scrollYProgress, [0, 1], [img.startX, img.endX]);
  const y = useTransform(scrollYProgress, [0, 1], [img.startY, img.endY]);
  const rotate = useTransform(scrollYProgress, [0, 1], [img.startR, img.endR]);
  
  return (
    <motion.div
      className={styles.imageWrapper}
      style={{
        width: img.width,
        height: img.height,
        x, 
        y,
        rotate,
      }}
    >
      <Image 
        src={img.src} 
        alt="Zucchi Stone" 
        width={img.width} 
        height={img.height} 
      />
    </motion.div>
  );
}
