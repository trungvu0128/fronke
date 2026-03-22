export default function HowToBuy({ token }) {
  const steps = [
    {
      num: '1',
      emoji: '👛',
      title: 'Get a Wallet',
      desc: 'Download Phantom or Solflare wallet from your app store. Create a new wallet and guard your seed phrase like a dragon guards its gold.',
      accent: '#F5A623',
      sticker: '🔐',
    },
    {
      num: '2',
      emoji: '💰',
      title: 'Load Up SOL',
      desc: 'Buy SOL from Coinbase, Binance, or any major exchange. Send it straight to your shiny new Phantom wallet address.',
      accent: '#4A9E3F',
      sticker: '⛽',
    },
    {
      num: '3',
      emoji: '🔄',
      title: 'Swap for $FRONKE',
      desc: 'Head to PumpSwap or Jupiter. Paste the FRONKE contract address below, set your slippage, and smash that swap button!',
      accent: '#E8682A',
      sticker: '🎯',
    },
    {
      num: '4',
      emoji: '🐸',
      title: 'HODL & Vibe',
      desc: "You're now part of the FRONKE army! Diamond hands on. Join the community, spread the memes, and enjoy the ride to the moon.",
      accent: '#9945FF',
      sticker: '💎',
    },
  ];

  return (
    <section className="htb" id="howtobuy">
      <div className="container">
        <h2 className="htb__title animate-in">
          <span className="rock" style={{ display: 'inline-block' }}>🛒</span> How to Buy
        </h2>
        <p className="htb__subtitle animate-in delay-1">
          Four easy steps to become a FRONKE holder
        </p>

        <div className="htb__path">
          {steps.map((step, i) => (
            <div key={i} className={`htb__step animate-in delay-${i + 1}`}>
              <div className="htb__step-card jelly-hover" style={{ '--step-accent': step.accent }}>
                {/* Floating sticker */}
                <span className="htb__step-sticker rock">{step.sticker}</span>

                {/* Big emoji circle */}
                <div className="htb__step-icon" style={{ background: step.accent }}>
                  <span className="htb__step-emoji">{step.emoji}</span>
                  <span className="htb__step-num">{step.num}</span>
                </div>

                <div className="htb__step-content">
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </div>

              {/* Connector line — placed AFTER card */}
              {i < steps.length - 1 && (
                <div className="htb__connector">
                  <span className="htb__connector-dot" />
                  <span className="htb__connector-dot" />
                  <span className="htb__connector-dot" />
                  <span className="htb__connector-arrow">↓</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CA bar at the bottom */}
        <div className="htb__ca-section animate-in delay-5">
          <p className="htb__ca-label">📋 Contract Address — Copy & Paste into your DEX:</p>
          <div className="htb__ca-display">
            <code>{token.ca}</code>
          </div>
          <div className="htb__final-btns">
            <a
              href={`https://dexscreener.com/solana/${token.pairAddress}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary jelly-hover"
            >
              Buy $FRONKE Now 🚀
            </a>
            <a href="#chart" className="btn-secondary jelly-hover">
              Check the Chart 📊
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
