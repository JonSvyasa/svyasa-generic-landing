import React from 'react';

/** Animated stat counter (.home-stats-box): big number + fa-plus + label. */
export function StatBox({ value, suffix = '', label, divider = true }) {
  const [n, setN] = React.useState(0);
  React.useEffect(() => {
    let raf; const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / 1200, 1);
      setN(Math.round(value * p));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return (
    <div style={{
      fontFamily: 'var(--font-main)', textAlign: 'center', padding: '10px 24px',
      borderRight: divider ? '1px solid rgba(35,31,32,.2)' : 'none',
    }}>
      <div style={{ fontSize: 40, fontWeight: 500, color: 'var(--color-black)', display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 2 }}>
        {n}{suffix}<span style={{ color: 'var(--color-one)', fontSize: 24, fontWeight: 700 }}>+</span>
      </div>
      <div style={{ fontSize: 14, fontWeight: 400, color: 'var(--color-black)', marginTop: 4 }}>{label}</div>
    </div>
  );
}
