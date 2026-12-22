import React from 'react';

/** Photo-background call-to-action band (20px radius, white heading, pill CTAs) that sits above the footer. */
export function CtaBand({ image, heading = 'Be a part of S-VYASA', children, style }) {
  return (
    <section style={{
      background: image ? `url(${image}) center / cover` : 'var(--color-two)',
      borderRadius: 'var(--radius-band, 20px)', padding: 'var(--band-pad-sm, 50px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, flexWrap: 'wrap',
      color: 'var(--color-white)', fontFamily: 'var(--font-main)', ...style,
    }}>
      <span style={{ fontSize: 31, fontWeight: 400 }}>{heading}</span>
      {children}
    </section>
  );
}
