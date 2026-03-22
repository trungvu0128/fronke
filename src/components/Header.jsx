import { useState } from 'react';
import logoImg from '../assets/logo.png';

export default function Header({ token }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Tokenomics', href: '#tokenomics' },
    { label: 'Lore', href: '#lore' },
    { label: 'Chart', href: '#chart' },
    { label: 'How to Buy', href: '#howtobuy' },
  ];

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header className="header" id="header">
      <div className="header__inner">
        <a href="#" className="header__logo">
          <img src={logoImg} alt="FRONKE logo" />
          <span>FRONKE</span>
        </a>

        <nav className="header__nav">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </nav>

        <a
          href={`https://dexscreener.com/solana/${token.pairAddress}`}
          target="_blank"
          rel="noopener noreferrer"
          className="header__cta"
        >
          Buy $FRONKE
        </a>

        <div
          className={`hamburger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </div>
      </div>

      {/* Mobile overlay */}
      <div
        className={`mobile-overlay ${menuOpen ? 'active' : ''}`}
        onClick={() => setMenuOpen(false)}
      />
      <div className={`mobile-menu ${menuOpen ? 'active' : ''}`}>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={handleLinkClick}>
            {link.label}
          </a>
        ))}
        <a
          href={`https://dexscreener.com/solana/${token.pairAddress}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
          style={{ textAlign: 'center', marginTop: '1rem' }}
        >
          Buy $FRONKE 🐸
        </a>
      </div>
    </header>
  );
}
