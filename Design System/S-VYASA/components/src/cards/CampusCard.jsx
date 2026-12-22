import React from 'react';

/** Campus image card with dark overlay title + Explore pill (.campus-card). */
export function CampusCard({ image, title, cta = 'Explore more', href = '#', height = 320 }) {
  const [hover, setHover] = React.useState(false);
  return (
    <a href={href} style={{ display: 'block', position: 'relative', borderRadius: 20, overflow: 'hidden', textDecoration: 'none', fontFamily: 'var(--font-main)' }}>
      <img src={image} alt={title} style={{ width: '100%', height, objectFit: 'cover', display: 'block' }} />
      <div style={{
        position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
        justifyContent: 'flex-end', alignItems: 'flex-start', padding: 24,
        background: 'linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,.65) 100%)',
      }}>
        <h2 style={{ color: 'var(--color-white)', fontSize: 26, fontWeight: 500, margin: '0 0 6px 0' }}>{title}</h2>
        <span
          onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
          style={{
            display: 'inline-block', border: '2px solid var(--color-one)', borderRadius: 'var(--radius-pill, 100px)',
            padding: '5px 18px', fontSize: 12, fontWeight: 400, transition: 'all .4s ease', cursor: 'pointer',
            background: hover ? 'var(--color-white)' : 'var(--color-one)',
            color: hover ? 'var(--color-one)' : 'var(--color-white)',
          }}>{cta}</span>
      </div>
    </a>
  );
}
