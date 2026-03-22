import { useEffect, useRef } from 'react';

const EMOJIS = ['🐸', '🌵', '💎', '🚀', '⚡', '🔥', '🍀', '💰'];

export default function EmojiRain() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const interval = setInterval(() => {
      const emoji = document.createElement('span');
      emoji.className = 'emoji-rain-drop';
      emoji.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
      emoji.style.left = `${Math.random() * 100}%`;
      emoji.style.fontSize = `${Math.random() * 20 + 14}px`;
      emoji.style.animationDuration = `${Math.random() * 3 + 3}s`;
      emoji.style.opacity = `${Math.random() * 0.3 + 0.1}`;
      container.appendChild(emoji);

      setTimeout(() => emoji.remove(), 6000);
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return <div ref={containerRef} className="emoji-rain" aria-hidden="true" />;
}
