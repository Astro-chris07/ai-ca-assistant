// pages/index.js
import Head from 'next/head';
import Link from 'next/link';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>AI Chartered Accountant Assistant</title>
        <meta name="description" content="Smart AI-powered assistant for financial management" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet" />
      </Head>

      <main className={styles.main}>
        <div className={styles.gradientCircle}></div>
        <div className={styles.gradientCircle2}></div>
        
        <header className={styles.header}>
          <div className={styles.logo}>AI/CA</div>
          <nav className={styles.nav}>
            <Link href="/features" className={styles.navLink}>Features</Link>
            <Link href="/pricing" className={styles.navLink}>Pricing</Link>
            <Link href="/about" className={styles.navLink}>About</Link>
          </nav>
        </header>

        <div className={styles.hero}>
          <h1 className={styles.title}>
            <span className={styles.titleAccent}>AI CA</span> Assistant
          </h1>
          <p className={styles.subtitle}>
            The future of <span className={styles.highlight}>financial intelligence</span> is here
          </p>
          <p className={styles.description}>
            Empowering finance professionals with automation, insights, and unparalleled efficiency through advanced AI.
          </p>
          
          <div className={styles.buttons}>
            <Link href="/login">
              <button className={`${styles.button} ${styles.primary}`}>
                <span>Login</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </Link>
            <Link href="/register">
              <button className={`${styles.button} ${styles.secondary}`}>Get Started</button>
            </Link>
          </div>
        </div>

        <section className={styles.stats}>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>99.9%</div>
            <div className={styles.statLabel}>Accuracy</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>24/7</div>
            <div className={styles.statLabel}>Availability</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>10x</div>
            <div className={styles.statLabel}>Efficiency</div>
          </div>
        </section>

        <section className={styles.objectives}>
          <h2 className={styles.sectionTitle}>Our <span className={styles.titleAccent}>Objectives</span></h2>
          <div className={styles.grid}>
            <div className={styles.card}>
              <div className={styles.cardIcon}>⌖</div>
              <h3>Automated Compliance</h3>
              <p>Seamless tax and GST filings with zero-error guarantee and audit trails</p>
            </div>
            <div className={styles.card}>
              <div className={styles.cardIcon}>⇲</div>
              <h3>Real-time Analytics</h3>
              <p>AI-powered financial insights and predictive modeling</p>
            </div>
            <div className={styles.card}>
              <div className={styles.cardIcon}>⍻</div>
              <h3>Fraud Detection</h3>
              <p>Advanced pattern recognition to identify compliance issues</p>
            </div>
            <div className={styles.card}>
              <div className={styles.cardIcon}>⏢</div>
              <h3>Client Management</h3>
              <p>Automated scheduling, document sharing, and secure messaging</p>
            </div>
          </div>
        </section>

        <section className={styles.cta}>
          <h2>Ready to Transform Your Practice?</h2>
          <p>Join hundreds of finance professionals leveraging AI for superior results</p>
          <button className={`${styles.button} ${styles.large}`}>Schedule Demo</button>
        </section>

        <footer className={styles.footer}>
          <div className={styles.footerContent}>
            <div className={styles.footerLogo}>AI/CA</div>
            <div className={styles.footerLinks}>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
              <Link href="/contact">Contact</Link>
            </div>
            <div className={styles.copyright}>© {new Date().getFullYear()} AI CA Assistant. All rights reserved.</div>
          </div>
        </footer>
      </main>
    </div>
  );
}