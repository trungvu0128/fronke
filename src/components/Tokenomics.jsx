export default function Tokenomics({ token }) {
  const cards = [
    {
      label: 'Current Price',
      value: `$${token.price}`,
      badge: token.priceChange24h,
      wide: true,
      color: '#F5A623',
    },
    {
      label: 'Market Cap',
      value: `$${token.mcap}`,
      color: '#4A9E3F',
    },
    {
      label: '24H Volume',
      value: `$${token.volume}`,
      color: '#E8682A',
    },
    {
      label: 'Liquidity',
      value: `$${token.liquidity}`,
      color: '#FFC857',
    },
    {
      label: 'Total Txns (24H)',
      value: token.totalTxns24h,
      color: '#6CC25E',
    },
    {
      label: 'Buys / Sells (24H)',
      value: `${token.buys24h} / ${token.sells24h}`,
      color: '#4A9E3F',
    },
    {
      label: 'Chain',
      value: 'SOLANA',
      color: '#9945FF',
    },
    {
      label: 'Total Supply',
      value: '1B',
      color: '#F5A623',
    },
  ];

  return (
    <section className="tokenomics" id="tokenomics">
      <div className="container">
        <h2 className="tokenomics__title animate-in">
          <span className="rock" style={{ display: 'inline-block' }}>📊</span> Tokenomics
        </h2>
        <p className="tokenomics__subtitle animate-in delay-1">
          Live stats powered by DexScreener ⚡
        </p>
        <div className="tokenomics__grid">
          {cards.map((card, i) => {
            const isPositive = card.badge && !card.badge.startsWith('-');
            return (
              <div
                key={i}
                className={`tokenomics-card jelly-hover animate-in delay-${Math.min(i + 1, 5)} ${card.wide ? 'tokenomics-card--wide' : ''}`}
                style={{ '--card-color': card.color }}
              >
                <span className="tokenomics-card__label">{card.label}</span>
                <div className="tokenomics-card__row">
                  <span className="tokenomics-card__value">{card.value}</span>
                  {card.badge && (
                    <span className={`tokenomics-badge ${isPositive ? 'positive' : 'negative'}`}>
                      {card.badge}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
