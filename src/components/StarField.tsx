// Deterministic pseudo-random so server and client render the same stars
// (avoids a hydration mismatch, which plain Math.random() would cause).
function seeded(n: number) {
  const x = Math.sin(n) * 10000;
  return x - Math.floor(x);
}

// Fixed placements for the two whimsical extras — kept small and sparse
// so they read as a quiet easter egg, not the main attraction.
const shootingStars = [
  { top: 10, left: 78, delay: 2 },
  { top: 26, left: 32, delay: 7.5 },
];

const pawStars = [
  { top: 16, left: 10, scale: 0.9, rotate: -14 },
  { top: 58, left: 86, scale: 0.75, rotate: 16 },
  { top: 72, left: 20, scale: 0.65, rotate: -4 },
];

export default function StarField({ count = 90 }: { count?: number }) {
  const stars = Array.from({ length: count }, (_, i) => {
    const size = 1 + seeded(i * 37.1) * 2.6;
    return {
      top: seeded(i * 12.9898) * 100,
      left: seeded(i * 78.233) * 100,
      size,
      delay: seeded(i * 93.7) * 6,
      duration: 3 + seeded(i * 15.3) * 4,
      glow: size > 2.7,
    };
  });

  return (
    <div aria-hidden="true" className="star-field">
      {stars.map((s, i) => (
        <span
          key={i}
          className={`star${s.glow ? " star--glow" : ""}`}
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}

      {shootingStars.map((s, i) => (
        <span
          key={`shoot-${i}`}
          className="shooting-star"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}

      {pawStars.map((p, i) => (
        <div
          key={`paw-${i}`}
          className="paw-star"
          style={{
            top: `${p.top}%`,
            left: `${p.left}%`,
            transform: `scale(${p.scale}) rotate(${p.rotate}deg)`,
          }}
        >
          <span className="paw-star__toe--1" />
          <span className="paw-star__toe--2" />
          <span className="paw-star__toe--3" />
          <span className="paw-star__toe--4" />
          <span className="paw-star__pad" />
        </div>
      ))}
    </div>
  );
}
