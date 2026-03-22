import { useState } from 'react';
import logoImg from '../assets/logo.png';

export default function Hero({ token, onCopy }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(token.ca);
    setCopied(true);
    if (onCopy) onCopy();
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="hero" id="hero">
      <div className="hero__banner-bg" />
      <div className="container hero__inner">
        <div className="hero__text animate-in">
          <div className="hero__badge wiggle">🔥 TRENDING ON SOLANA</div>
          <h1 className="hero__title">
            Meet <span className="shimmer-text">$FRONKE</span>
          </h1>
          <p className="hero__subtitle">
            Part Pepe. Part cactus. All vibes. The legendary frog-cat hybrid meme token that's taking Solana by storm 🐸⚡
          </p>
          <div className="hero__btns">
            <a
              href={`https://dexscreener.com/solana/${token.pairAddress}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary jelly-hover"
            >
              Buy on PumpSwap 🚀
            </a>
            <a
              href="#chart"
              className="btn-secondary jelly-hover"
            >
              View Chart 📊
            </a>
          </div>
          <div className="ca-bar wiggle-hover" onClick={handleCopy} title="Click to copy">
            <span className="ca-bar__label">CA:</span>
            <span className="ca-bar__address">{token.ca}</span>
            {copied ? (
              <span className="ca-bar__copied">✅ Copied!</span>
            ) : (
              <span className="ca-bar__icon">📋</span>
            )}
          </div>
        </div>

        <div className="hero__mascot animate-in delay-2">
          <span className="section-sticker section-sticker--tl rock" style={{ fontSize: '2rem' }}>🌵</span>
          <div className="hero__mascot-frame">
            <img src={logoImg} alt="FRONKE mascot" />
          </div>
          <div className="hero__mascot-badge wiggle">✅ VERIFIED</div>
          <span className="section-sticker section-sticker--br rock" style={{ fontSize: '2rem', bottom: '-24px', right: '-24px' }}>💎</span>
        </div>
      </div>
    </section>
  );
}
