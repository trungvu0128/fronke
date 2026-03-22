import loreImg from '../assets/lore.png';

export default function Lore() {
  return (
    <section className="lore" id="lore">
      <div className="container">
        <div className="lore__banner animate-in">
          <span className="lore__banner-label">🐸 THE LORE OF FRONKE 🌵</span>
        </div>

        <div className="lore__inner">
          <div className="lore__image-wrap animate-in delay-1">
            <div className="lore__image-frame">
              <img src={loreImg} alt="FRONKE lore illustration" />
            </div>
          </div>

          <div className="lore__notepad animate-in delay-2">
            <div className="lore__notepad-tab">LORE.TXT</div>
            <h3>🐸 The Birth of FRONKE</h3>
            <p className="lore__quote">
              "Not a frog. Not a cat. Not a cactus. Something... better."
            </p>
            <p>
              Deep in the swamps of <span className="highlight-green">Solana's blockchain</span>,
              a mysterious experiment was underway. Scientists tried to create the ultimate meme —
              by splicing the DNA of <span className="highlight-gold">Pepe the Frog</span>, a stray
              cat, and a <span className="highlight-green">prickly desert cactus</span>.
            </p>
            <p>
              The result? <span className="highlight-gold">FRONKE</span> — a bumpy, spikey,
              grinning creature with cat ears and toad skin. He wasn't supposed to survive.
              But FRONKE doesn't just survive — he <span className="highlight-red">THRIVES</span>.
            </p>

            <div className="lore__callout">
              <p>
                👉 "They said he was an abomination. The community said he was a <span className="highlight-gold">legend</span>.
                FRONKE now roams the Solana mempool, spreading vibes and collecting degen energy."
              </p>
            </div>

            <p>
              Armed with his phone and a mischievous grin, FRONKE scrolls crypto Twitter 24/7,
              sniffing out the next alpha. If you see him in your wallet,
              <span className="highlight-green"> you've been blessed</span>. 🍀
            </p>

            <div className="lore__btns">
              <a
                href="https://dexscreener.com/solana/EnyXpg6hm88fJJ5TGWumt5TdcuufXxwgBXz9QWdKtFvk"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Buy $FRONKE 🚀
              </a>
              <a href="#chart" className="btn-secondary">
                View Chart 📊
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
