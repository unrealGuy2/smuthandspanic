import Image from "next/image";
import styles from "./Navbar.module.scss";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.brandContainer}>
        <Image 
          src="/logo.jpg" 
          alt="Smuth & Spanic Logo" 
          width={50} 
          height={50} 
          className={styles.logo}
        />
        <span className={styles.brandName}>SMUTH & SPANIC LIMITED</span>
      </div>
      <button className={styles.ctaBtn}>Get in Touch</button>
    </nav>
  );
}