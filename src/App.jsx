import { useState, useEffect, useRef, useCallback } from 'react';
import TickerBar from './components/TickerBar';
import Header from './components/Header';
import Hero from './components/Hero';
import MarqueeDivider from './components/MarqueeDivider';
import Tokenomics from './components/Tokenomics';
import Lore from './components/Lore';
import Chart from './components/Chart';
import HowToBuy from './components/HowToBuy';
import Footer from './components/Footer';
import FloatingStickers from './components/FloatingStickers';
import EmojiRain from './components/EmojiRain';

/* ═══════════════════════════════════════
   CONSTANTS
   ═══════════════════════════════════════ */
const CONTRACT_ADDRESS = 'BdYhYFTZKMKK1Z3pCT29TLHb416DnBdtV6kLRcm4pump';

const DEFAULTS = {
  name: 'FRONKE',
  symbol: 'FRONKE',
  ca: CONTRACT_ADDRESS,
  price: '0.000003425',
  mcap: '$3.4K',
  volume: '$355',
  liquidity: '$5.3K',
  buys24h: '9',
  sells24h: '7',
  totalTxns24h: '16',
  priceChange24h: '-2.9%',
  pairAddress: 'EnyXpg6hm88fJJ5TGWumt5TdcuufXxwgBXz9QWdKtFvk',
};

/* ═══════════════════════════════════════
   HELPERS
   ═══════════════════════════════════════ */
function formatNum(n, decimals = 2) {
  if (n >= 1e9) return `${(n / 1e9).toFixed(decimals)}B`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(decimals)}M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(decimals)}K`;
  return n.toLocaleString();
}

/* ═══════════════════════════════════════
   LIVE TOKEN HOOK
   ═══════════════════════════════════════ */
function useLiveToken() {
  const [token, setToken] = useState(DEFAULTS);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(
          `https://api.dexscreener.com/latest/dex/tokens/${DEFAULTS.ca}`
        );
        const data = await res.json();
        const pair = data?.pairs?.[0];
        if (!pair) return;

        const txns = pair.txns?.h24 || {};
        const buys = txns.buys || 0;
        const sells = txns.sells || 0;
        const priceChange = pair.priceChange?.h24 ?? 0;
        const sign = priceChange >= 0 ? '+' : '';

        setToken({
          ...DEFAULTS,
          price: pair.priceUsd || DEFAULTS.price,
          volume: formatNum(pair.volume?.h24 || 0),
          mcap: formatNum(pair.fdv || pair.marketCap || 0),
          liquidity: formatNum(pair.liquidity?.usd || 0),
          buys24h: buys.toLocaleString(),
          sells24h: sells.toLocaleString(),
          totalTxns24h: (buys + sells).toLocaleString(),
          priceChange24h: `${sign}${priceChange.toFixed(1)}%`,
          pairAddress: pair.pairAddress || DEFAULTS.pairAddress,
        });
      } catch (err) {
        console.warn('DexScreener fetch failed, using defaults:', err);
      }
    }
    fetchData();
  }, []);

  return token;
}

/* ═══════════════════════════════════════
   PARTICLES HOOK
   ═══════════════════════════════════════ */
function useParticles(canvasRef) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let particles = [];
    const COLORS = ['#4A9E3F', '#F5A623', '#E8682A', '#6CC25E', '#FFC857'];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // Create particles — more of them!
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 3.5 + 1,
        dx: (Math.random() - 0.5) * 0.5,
        dy: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.18 + 0.05,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        pulse: Math.random() * Math.PI * 2,
      });
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connecting lines between nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = particles[i].color;
            ctx.globalAlpha = (1 - dist / 120) * 0.06;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      particles.forEach((p) => {
        // Pulsing size effect
        p.pulse += 0.02;
        const pulsedR = p.r + Math.sin(p.pulse) * 0.5;

        ctx.beginPath();
        ctx.arc(p.x, p.y, pulsedR, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();

        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
      });
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(draw);
    }
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [canvasRef]);
}

/* ═══════════════════════════════════════
   CURSOR SPARKLE TRAIL
   ═══════════════════════════════════════ */
function useCursorSparkle() {
  useEffect(() => {
    const SPARKLE_EMOJIS = ['✨', '⭐', '💛', '🐸'];
    let throttle = false;

    function onMove(e) {
      if (throttle) return;
      throttle = true;
      setTimeout(() => { throttle = false; }, 120);

      const sparkle = document.createElement('span');
      sparkle.textContent = SPARKLE_EMOJIS[Math.floor(Math.random() * SPARKLE_EMOJIS.length)];
      sparkle.style.cssText = `
        position: fixed;
        left: ${e.clientX}px;
        top: ${e.clientY}px;
        pointer-events: none;
        font-size: ${Math.random() * 12 + 10}px;
        z-index: 10000;
        animation: sparkle-fade 0.8s ease-out forwards;
        transform: translate(-50%, -50%);
      `;
      document.body.appendChild(sparkle);
      setTimeout(() => sparkle.remove(), 800);
    }

    // Add sparkle keyframe
    if (!document.getElementById('sparkle-style')) {
      const style = document.createElement('style');
      style.id = 'sparkle-style';
      style.textContent = `
        @keyframes sparkle-fade {
          0% { opacity: 1; transform: translate(-50%, -50%) scale(1) rotate(0deg); }
          100% { opacity: 0; transform: translate(-50%, -80px) scale(0.3) rotate(180deg); }
        }
      `;
      document.head.appendChild(style);
    }

    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);
}

/* ═══════════════════════════════════════
   SCROLL ANIMATIONS HOOK
   ═══════════════════════════════════════ */
function useScrollAnimations() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.animate-in').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/* ═══════════════════════════════════════
   CONFETTI
   ═══════════════════════════════════════ */
function spawnConfetti() {
  const container = document.createElement('div');
  container.className = 'confetti-container';
  document.body.appendChild(container);

  const colors = ['#4A9E3F', '#F5A623', '#E8682A', '#6CC25E', '#FFC857', '#fff'];
  for (let i = 0; i < 30; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = `${Math.random() * 0.5}s`;
    piece.style.width = `${Math.random() * 8 + 6}px`;
    piece.style.height = `${Math.random() * 8 + 6}px`;
    container.appendChild(piece);
  }

  setTimeout(() => container.remove(), 2000);
}

/* ═══════════════════════════════════════
   GRAIN OVERLAY
   ═══════════════════════════════════════ */
function GrainOverlay() {
  return (
    <div className="overlay-grain">
      <svg width="100%" height="100%">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </div>
  );
}

/* ═══════════════════════════════════════
   MAIN APP
   ═══════════════════════════════════════ */
export default function App() {
  const canvasRef = useRef(null);
  const token = useLiveToken();
  useParticles(canvasRef);
  useScrollAnimations();
  useCursorSparkle();

  const handleCopy = useCallback(() => {
    spawnConfetti();
  }, []);

  return (
    <>
      <GrainOverlay />
      <canvas ref={canvasRef} className="particles-canvas" />
      <FloatingStickers />
      <EmojiRain />

      <div className="sticky-header-wrap">
        <TickerBar token={token} />
        <Header token={token} />
      </div>

      <Hero token={token} onCopy={handleCopy} />
      <MarqueeDivider />
      <Tokenomics token={token} />
      <MarqueeDivider />
      <Lore />
      <MarqueeDivider />
      <Chart token={token} />
      <MarqueeDivider />
      <HowToBuy token={token} />
      <MarqueeDivider />
      <Footer token={token} />
    </>
  );
}
