//components/StarField.tsx
// Deterministic pseudo-random so server and client render the same stars
// (avoids a hydration mismatch, which plain Math.random() would cause).
// Deterministic pseudo-random so server and client render the same stars
function seeded(n: number) {
  const x = Math.sin(n) * 10000;
  return x - Math.floor(x);
}

export default function StarField({ count = 110 }: { count?: number }) {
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
    </div>
  );
}
