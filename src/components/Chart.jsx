export default function Chart({ token }) {
  const dexUrl = `https://dexscreener.com/solana/${token.pairAddress}?embed=1&theme=dark&info=0`;

  return (
    <section className="chart-section" id="chart">
      <div className="container">
        <h2 className="chart-section__title animate-in">📈 Live Chart</h2>
        <p className="chart-section__subtitle animate-in delay-1">
          Track $FRONKE in real-time on DexScreener
        </p>
        <div className="chart-section__frame animate-in delay-2">
          <iframe
            src={dexUrl}
            title="FRONKE DexScreener chart"
            loading="lazy"
          />
        </div>
        <div className="chart-section__link animate-in delay-3">
          <a
            href={`https://dexscreener.com/solana/${token.pairAddress}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            Open Full Chart ↗
          </a>
        </div>
      </div>
    </section>
  );
}
