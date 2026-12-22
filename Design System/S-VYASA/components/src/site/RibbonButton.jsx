import React from 'react';

const COLORS = {
  one: ['var(--color-one)', 'var(--color-one)'],
  two: ['var(--color-two)', 'var(--color-two)'],
  alert: ['var(--color-alert-red)', 'var(--color-alert-red-hover)'],
};

/** Ribbon tab button: hangs from the top edge of the hero (ADMISSIONS / APPLY NOW) or sits on a fixed bottom edge (red Apply / Fee). */
export function RibbonButton({ variant = 'one', edge = 'top', href = '#', children, style }) {
  const [hover, setHover] = React.useState(false);
  const [rest, over] = COLORS[variant] || COLORS.one;
  const r = 'var(--radius-tab-btn, 5px)';
  return (
    <a href={href} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} style={{
      display: 'inline-block', background: hover ? over : rest, color: 'var(--color-white)',
      border: '2px solid var(--color-white)', [edge === 'top' ? 'borderTop' : 'borderBottom']: 'none',
      borderRadius: edge === 'top' ? `0 0 ${r} ${r}` : `${r} ${r} 0 0`,
      padding: '10px 30px', fontSize: 16, fontWeight: 500, fontFamily: 'var(--font-main)',
      textDecoration: 'none', boxShadow: 'var(--shadow-cta)', transition: 'all .4s ease', ...style,
    }}>{children}</a>
  );
}
