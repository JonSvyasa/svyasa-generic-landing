import React from 'react';

/** News item for the dark News & Events section (.home-news-box): image + orange-barred caption. */
export function NewsCard({ image, date, children, href = '#', onLight = false }) {
  const [hover, setHover] = React.useState(false);
  return (
    <a href={href} style={{ display: 'block', textDecoration: 'none', fontFamily: 'var(--font-main)' }}
       onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      {image && <img src={image} alt="" style={{ width: '100%', height: 184, objectFit: 'cover', objectPosition: 'bottom', display: 'block' }} />}
      <p style={{
        color: onLight ? 'var(--color-black)' : 'var(--color-white)',
        margin: '10px 0 0 0', padding: '0 0 0 15px', position: 'relative',
        borderLeft: '3px solid var(--color-one)', fontSize: 14, lineHeight: '22px', textAlign: 'left',
      }}>
        {date && <span style={{ color: hover ? (onLight ? 'var(--color-black)' : 'var(--color-white)') : 'var(--color-one)', transition: 'all 0.5s ease-out' }}>{date} — </span>}
        {children}
      </p>
    </a>
  );
}
