import logoImg from '../assets/logo.png';

export default function Footer({ token }) {
  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__brand">
            <img src={logoImg} alt="FRONKE" />
            <span>FRONKE</span>
          </div>

          <div className="footer__links">
            <a href="#tokenomics">Tokenomics</a>
            <a href="#lore">Lore</a>
            <a href="#chart">Chart</a>
            <a href="#howtobuy">How to Buy</a>
            <a href="https://www.fronke.fun/" target="_blank" rel="noopener noreferrer">Website</a>
          </div>

          <div className="footer__socials">
            <a
              href="https://x.com/i/communities/2025284175784513720/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-btn"
              title="X / Twitter"
            >
              𝕏
            </a>
            <a
              href={`https://dexscreener.com/solana/${token.pairAddress}`}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-btn"
              title="DexScreener"
            >
              📊
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>$FRONKE is a meme coin with no intrinsic value or expectation of financial return. Not financial advice. DYOR.</p>
          <p>© 2026 FRONKE. All rights reserved. 🐸</p>
        </div>
      </div>
    </footer>
  );
}
