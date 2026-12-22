import React from 'react';

/** Uppercase indigo eyebrow + large weight-400 statement headline. */
export function SectionHeading({ eyebrow, children, size = 'md', inverse = false, accentEyebrow = false, style }) {
  const displaySize = size === 'lg' ? { fontSize: 60, lineHeight: '66px' } : { fontSize: 34, lineHeight: '40px' };
  return (
    <div style={{ fontFamily: 'var(--font-main)', ...style }}>
      {eyebrow && (
        <div style={{
          fontSize: 18, fontWeight: 400, textTransform: 'uppercase',
          color: accentEyebrow ? 'var(--color-one)' : 'var(--color-two)',
          marginBottom: 15,
        }}>{eyebrow}</div>
      )}
      <h3 style={{ margin: 0, fontWeight: 400, color: inverse ? 'var(--color-white)' : 'var(--color-black)', ...displaySize }}>
        {children}
      </h3>
    </div>
  );
}
