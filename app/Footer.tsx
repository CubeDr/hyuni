import Link from 'next/link';
import styles from './Footer.module.css';
import Login from './Login';

export default function Footer() {
  return (
    <footer className={styles.Footer}>
      <div className={styles.TopRow}>
        <nav className={styles.Links} aria-label="Footer navigation">
          <a
            href="https://playground.hyuni.dev/"
            className={styles.Link}
            target="_blank"
            rel="noopener noreferrer"
          >
            Playground
          </a>
          <Link href="/privacy" className={styles.Link}>
            개인정보처리방침
          </Link>
          <a href="mailto:hyuni@hyuni.dev" className={styles.Link}>
            문의 (hyuni@hyuni.dev)
          </a>
        </nav>
        <span className={styles.Login}>
          <Login />
        </span>
      </div>
      <div className={styles.Copyright}>
        Copyright &copy; {new Date().getFullYear()} Hyuni Kim. All rights reserved
      </div>
    </footer>
  );
}
