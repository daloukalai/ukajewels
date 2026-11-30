import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { IMAGES } from '../data/site';
import styles from './Navbar.module.css';

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <NavLink to="/" className={styles.logo} onClick={() => setOpen(false)}>
          <img src={IMAGES.logoMark} alt="" width={44} height={44} className={styles.logoMark} />
          <span className={styles.logoText}>
            UKA <span>Collections</span>
          </span>
        </NavLink>

        <nav className={`${styles.nav} ${open ? styles.navOpen : ''}`}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => `${styles.link} ${isActive ? styles.linkActive : ''}`}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <button type="button" className={styles.cartButton} aria-label="View cart">
            Cart
            <span className={styles.cartCount}>0</span>
          </button>
          <button
            type="button"
            className={styles.menuToggle}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
