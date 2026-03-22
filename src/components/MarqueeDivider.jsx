export default function MarqueeDivider() {
  const items = [
    '🐸 FRONKE', '🔥 $FRONKE', '🏆 SOLANA',
    '⚡ EVOLVE OR CROAK', '🌵 CACTUS FROG ENERGY', '💰 BUY NOW',
    '🚀 TO THE MOON', '🎮 DEGEN LIFESTYLE', '✨ MEME MAGIC',
    // Duplicates for seamless loop
    '🐸 FRONKE', '🔥 $FRONKE', '🏆 SOLANA',
    '⚡ EVOLVE OR CROAK', '🌵 CACTUS FROG ENERGY', '💰 BUY NOW',
    '🚀 TO THE MOON', '🎮 DEGEN LIFESTYLE', '✨ MEME MAGIC',
  ];

  return (
    <div className="marquee-divider">
      <div className="marquee-divider__track">
        {items.map((text, i) => (
          <span key={i} className="marquee-divider__item">{text}</span>
        ))}
      </div>
    </div>
  );
}
