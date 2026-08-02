"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import styles from "./page.module.scss";

export default function Home() {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const elements = document.querySelectorAll(`.${styles.animateUp}`);
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className={styles.videoBackground}
        >
          <source src="/hero-marine.mp4" type="video/mp4" />
        </video>
        <div className={styles.videoOverlay}></div>
        
        <div className={`${styles.heroContent} ${styles.animateUp}`}>
          <span className={styles.heroEyebrow}>SMUTH & SPANIC LIMITED</span>
          <h1 className={styles.heroTitle}>ENGINEERING, CONSTRUCTION AND MARINE SERVICES</h1>
        </div>
      </section>

      <section className={styles.sectionContainer}>
        <div className={styles.missionVisionGrid}>
          <div className={`${styles.glassCard} ${styles.animateUp}`} style={{ transitionDelay: '0.1s' }}>
            <h2 className={styles.cardTitle}>Our Vision</h2>
            <p className={styles.cardText}>
              "To become a globally respected name in engineering, construction and marine services - recognised for excellence, integrity and operational reliability, built with cutting-edge technology, on a foundation of safety and sustainable growth."
            </p>
          </div>
          
          <div className={`${styles.glassCard} ${styles.animateUp}`} style={{ transitionDelay: '0.2s' }}>
            <h2 className={styles.cardTitle}>Our Mission Statement</h2>
            <p className={styles.cardText}>
              "To provide our clients with safe, dependable, single-source engineering, construction and marine solutions - delivered on time, to the highest technical standards, by a team that puts safety and integrity first."
            </p>
          </div>
        </div>
      </section>

      <section className={styles.sectionContainer}>
        <div className={styles.directorGrid}>
          <div className={`${styles.photoFrame} ${styles.animateUp}`}>
            <div className={styles.directorPhoto}>
              <Image 
                src="/director.jpg" 
                alt="Director" 
                fill 
                style={{ objectFit: 'cover' }} 
              />
            </div>
          </div>

          <div className={`${styles.glassCard} ${styles.animateUp}`} style={{ transitionDelay: '0.2s' }}>
            <h2 className={styles.cardTitle}>Director's Message</h2>
            <p className={styles.cardText} style={{ marginBottom: '20px' }}>
              At SMUTH & SPANIC LIMITED, safety, reliability and precision are the standard we hold ourselves to on every project, site and vessel. Our multidisciplinary team of engineers and marine professionals brings both technical capability and genuine dedication to every assignment, allowing us to deliver dependable, single-source support across oil & gas and marine operations, onshore and offshore.
            </p>
            <p className={styles.cardText}>
              As we continue to grow, our commitment remains constant: to serve our clients with integrity, protect our people and environment, and build a trusted name in this industry, in Nigeria and beyond. We look forward to working with you.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.sectionContainer}>
        <h2 className={`${styles.sectionTitle} ${styles.animateUp}`}>Our Services</h2>
        <div className={styles.servicesGrid}>
          {[
            { name: "PIPELINE INSTALLATION AND REPAIR", image: "/pipeline.jpg" },
            { name: "ON-SITE CONSTRUCTION", image: "/onsite.jpg" },
            { name: "MARINE CONSTRUCTION", image: "/marine.jpg" },
            { name: "LABOUR RESOURCE MANAGEMENT", image: "/labour.jpg" },
            { name: "PROJECT MANAGEMENT", image: "/management.jpg" },
            { name: "LOGISTICS & TRANSPORTATION", image: "/logistics.jpg" },
            { name: "PROCUREMENT & SUPPLY CHAIN SERVICES", image: "/procurement.jpg" },
            { name: "WASTE MANAGEMENT", image: "/waste.jpg" },
            { name: "WELDING & FABRICATION", image: "/welding.jpg" },
            { name: "CIVIL CONSTRUCTION", image: "/civil.jpg" },
            { name: "VESSEL SUPPLY", image: "/vessel.jpg" },
            { name: "MARINE SUPPORT SERVICES", image: "/support.jpg" }
          ].map((service, index) => (
            <div 
              key={index} 
              className={`${styles.serviceCard} ${styles.animateUp}`} 
              style={{ transitionDelay: `${index * 0.05}s` }}
            >
              <div className={styles.serviceImageContainer}>
                <Image 
                  src={service.image} 
                  alt={service.name} 
                  fill 
                  className={styles.serviceImage}
                />
                <div className={styles.serviceImageOverlay}></div>
              </div>
              <div className={styles.serviceContent}>
                <h3 className={styles.serviceTitle}>{service.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.sectionContainer}>
        <h2 className={`${styles.sectionTitle} ${styles.animateUp}`}>Our Core Values</h2>
        <div className={styles.valuesGrid}>
          {[
            { title: "Integrity & Ethics", text: "We conduct every engagement with honesty, transparency and accountability." },
            { title: "Safety First", text: "The safety of our people, partners and the environment is non-negotiable." },
            { title: "Operational Excellence", text: "We hold ourselves to international standards in execution and delivery." },
            { title: "Innovation", text: "We adopt modern technology and methods to solve complex industry challenges." },
            { title: "Client Commitment", text: "We build long-term partnerships anchored on reliability and trust." }
          ].map((value, index) => (
            <div 
              key={index} 
              className={`${styles.glassCard} ${styles.animateUp}`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <h3 className={styles.cardTitle}>{value.title}</h3>
              <p className={styles.cardText}>{value.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.sectionContainer}>
        <h2 className={`${styles.sectionTitle} ${styles.animateUp}`}>Our Clients</h2>
        <p className={`${styles.clientsIntro} ${styles.animateUp}`}>
          Our project portfolio spans both Nigeria and international markets, consistently delivered to the same high standard of professional quality across the oil & gas, marine and construction sectors. We serve clients across nearly every business sector, with a scope of work covering imports and exports, clearing and forwarding, terminal management, construction works, oil & gas field support and manpower supply, among others. Backed by a team of dedicated professionals and service-oriented staff, we are always ready to take on complex projects and guarantee customer satisfaction.
        </p>
        <div className={styles.badgesGrid}>
          {[
            { name: "Nigeria LNG Limited", file: "nlng.jpg" },
            { name: "Oando", file: "oando.jpg" },
            { name: "TotalEnergies", file: "totalenergies.png" },
            { name: "Chevron", file: "chevron.jpg" },
            { name: "Seplat Energy", file: "seplat.png" },
            { name: "Heirs Oil & Gas", file: "heirs.png" },
            { name: "Renaissance Africa Energy Company Limited", file: "rea.png" },
            { name: "ExxonMobil", file: "exxon.png" },
            { name: "Frontier", file: "frontier.png" },
            { name: "Agip", file: "agip oil.jpg" },
            { name: "SEEPCO", file: "seepco.jpg" },
            { name: "Aviam Offshore", file: "aviamoffshore.jpg" },
            { name: "Energia", file: "energialimited.png" }
          ].map((client, index) => (
            <div 
              key={index} 
              className={`${styles.clientLogoCard} ${styles.animateUp}`}
              style={{ transitionDelay: `${index * 0.05}s` }}
            >
              <Image 
                src={`/${client.file}`} 
                alt={client.name}
                width={160}
                height={80}
                style={{ objectFit: 'contain' }}
              />
            </div>
          ))}
        </div>
      </section>

      <section className={styles.sectionContainer}>
        <h2 className={`${styles.sectionTitle} ${styles.animateUp}`}>Certifications</h2>
        <div className={styles.badgesGrid}>
          {[
            "D-U-N-S Registered", "ISO 9001:2015", "NCDMB", 
            "ITF", "NSITF", "PenCom", "DPR"
          ].map((cert, index) => (
            <span 
              key={index} 
              className={`${styles.badge} ${styles.animateUp}`}
              style={{ transitionDelay: `${index * 0.05}s` }}
            >
              {cert}
            </span>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.animateUp}>
            <h3 className={styles.footerColumnTitle}>SMUTH & SPANIC LIMITED</h3>
            <p className={styles.footerText}>RC 7699426</p>
            <p className={styles.footerText}>Incorporated on 15th July 2024</p>
          </div>
          <div className={styles.animateUp} style={{ transitionDelay: '0.2s' }}>
            <h3 className={styles.footerColumnTitle}>Contact Information</h3>
            <p className={styles.footerText}>Port Harcourt OFFICE: 4 Akwa Street, Behind NNPC Filling Station, Aba RD, Port Harcourt, Rivers State.</p>
            <p className={styles.footerText}>Phone: +234 (812) 819 3683</p>
            <p className={styles.footerText}>Email: Info@smuthandspanic.com</p>
            <p className={styles.footerText}>Website: www.smuthandspanic.com</p>
          </div>
        </div>
      </footer>
    </main>
  );
}