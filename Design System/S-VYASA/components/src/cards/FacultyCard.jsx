import React from 'react';

/** Faculty card (.inner-faculty-box): round photo overhanging a cream, orange-bordered card. */
export function FacultyCard({ image, name, title, href = '#' }) {
  const [hover, setHover] = React.useState(false);
  return (
    <a href={href} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} style={{
      border: '0.5px solid #F39625', borderRadius: 20, padding: '0 15px 30px 15px',
      display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
      margin: '50px 0 10px 0', background: hover ? 'var(--color-white)' : '#FCFAEB',
      transition: 'all 0.5s ease-out', textDecoration: 'none', fontFamily: 'var(--font-main)', minHeight: 260,
    }}>
      <img src={image} alt={name} style={{ width: 150, height: 150, borderRadius: 100, objectFit: 'cover', marginTop: -35, marginBottom: 20 }} />
      <h4 style={{ fontSize: 17, fontWeight: 500, margin: '0 0 6px 0', color: 'var(--color-black)' }}>{name}</h4>
      <p style={{ fontSize: 13, margin: 0, color: 'var(--color-pureGrey)', textAlign: 'center' }}>{title}</p>
    </a>
  );
}
