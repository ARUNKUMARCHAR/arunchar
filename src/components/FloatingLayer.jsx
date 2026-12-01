import { useMemo } from 'react';

const rnd = (a, b) => a + Math.random() * (b - a);

// Reusable decorative layer: petals, hearts and swaying flowers (CSS transform animations only)
export default function FloatingLayer({ petals = 18, hearts = 10, flowers = true }) {
  const items = useMemo(() => {
    const k = window.innerWidth < 600 ? 0.55 : 1; // fewer items on phones
    const make = (n, type, chars, dMin, dMax, sMin, sMax) =>
      Array.from({ length: Math.round(n * k) }, (_, i) => ({
        key: `${type}${i}`, type, c: chars[i % chars.length],
        left: rnd(0, 100), delay: rnd(-dMax, 0), dur: rnd(dMin, dMax), size: rnd(sMin, sMax),
      }));
    return [
      ...make(petals, 'petal', ['a', 'b'], 8, 15, 10, 20),
      ...make(hearts, 'heart', ['❤️', '💖', '💗', '💕'], 7, 13, 16, 30),
    ];
  }, [petals, hearts]);

  return (
    <div className="float-layer" aria-hidden="true">
      {items.map((it) => (
        <span key={it.key}
          className={it.type === 'petal' ? `petal petal-${it.c}` : 'float-heart'}
          style={{ left: `${it.left}%`, animationDelay: `${it.delay}s`, animationDuration: `${it.dur}s`,
                   ...(it.type === 'petal' ? { width: it.size, height: it.size * 1.3 } : { fontSize: it.size }) }}>
          {it.type === 'heart' ? it.c : ''}
        </span>
      ))}
      {flowers && (
        <div className="flower-row">
          {['🌹', '🌷', '🌸', '🌹', '🌺', '🌷', '🌹', '🌸'].map((f, i) => (
            <span key={i} className="flower" style={{ animationDelay: `${i * 0.3}s` }}>{f}</span>
          ))}
        </div>
      )}
    </div>
  );
}
