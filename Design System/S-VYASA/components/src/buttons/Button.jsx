import React from 'react';

/**
 * S-VYASA pill button. Variants map to site classes:
 * one = orange, two = indigo; fill toggles .btn-x vs .btn-x-full.
 */
export function Button({ variant = 'one', fill = true, size = 'md', href = '#', children, style, ...rest }) {
  const color = variant === 'two' ? 'var(--color-two)' : 'var(--color-one)';
  const [hover, setHover] = React.useState(false);
  const filled = fill ? !hover : hover;
  const base = {
    display: 'inline-block',
    border: `2px solid ${color}`,
    borderRadius: 'var(--radius-pill, 100px)',
    padding: size === 'lg' ? '10px 30px' : '5px 18px',
    fontSize: size === 'lg' ? 16 : 12,
    fontWeight: size === 'lg' ? 500 : 400,
    fontFamily: 'var(--font-main)',
    textDecoration: 'none',
    cursor: 'pointer',
    transition: 'all .4s ease',
    background: filled ? color : 'var(--color-white)',
    color: filled ? 'var(--color-white)' : color,
    boxShadow: size === 'lg' ? 'var(--shadow-cta)' : 'none',
    ...style,
  };
  return (
    <a href={href} style={base} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} {...rest}>
      {children}
    </a>
  );
}
