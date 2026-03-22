import { useEffect, useState } from 'react';

const STICKERS = ['🐸', '🌵', '🔥', '💎', '🚀', '⚡', '🎮', '💰', '🏆', '✨', '🐱', '🍀'];

export default function FloatingStickers() {
  const [stickers, setStickers] = useState([]);

  useEffect(() => {
    const items = [];
    for (let i = 0; i < 18; i++) {
      items.push({
        id: i,
        emoji: STICKERS[i % STICKERS.length],
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 28 + 18,
        duration: Math.random() * 8 + 10,
        delay: Math.random() * 6,
        rotate: Math.random() * 40 - 20,
        opacity: Math.random() * 0.12 + 0.06,
      });
    }
    setStickers(items);
  }, []);

  return (
    <div className="floating-stickers" aria-hidden="true">
      {stickers.map((s) => (
        <span
          key={s.id}
          className="floating-sticker"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            fontSize: `${s.size}px`,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
            transform: `rotate(${s.rotate}deg)`,
            opacity: s.opacity,
          }}
        >
          {s.emoji}
        </span>
      ))}
    </div>
  );
}
