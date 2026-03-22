export default function TickerBar({ token }) {
  const items = [
    { label: '$FRONKE', value: token.price ? `$${token.price}` : '...' },
    { label: 'MCap', value: token.mcap },
    { label: '24H Vol', value: token.volume },
    { label: 'Liquidity', value: token.liquidity },
    { label: '24H', value: token.priceChange24h },
    { label: 'Txns', value: token.totalTxns24h },
    // Duplicates for seamless loop
    { label: '$FRONKE', value: token.price ? `$${token.price}` : '...' },
    { label: 'MCap', value: token.mcap },
    { label: '24H Vol', value: token.volume },
    { label: 'Liquidity', value: token.liquidity },
    { label: '24H', value: token.priceChange24h },
    { label: 'Txns', value: token.totalTxns24h },
  ];

  return (
    <div className="ticker-bar">
      <div className="ticker-bar__track">
        {items.map((item, i) => (
          <span key={i} className="ticker-bar__item">
            <span className="ticker-bar__label">{item.label}:</span>
            <span className="ticker-bar__value">{item.value}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
