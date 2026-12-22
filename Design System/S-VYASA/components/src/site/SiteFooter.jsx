import React from 'react';

const DEFAULT_COLUMNS = [
  { title: 'Global City Campus', links: ['BBA', 'BCA', 'B.Com', 'B.Tech', 'MBA', 'MCA'] },
  { title: 'Prashanti Campus', links: ['Yoga Programs', 'Allied and Healthcare Professions', 'Ph.D Programs', 'Distance Learning'] },
  { title: 'Quick Links', links: ['Admissions', 'Apply Now', 'Research', 'IQAC', 'Mandatory Disclosure', 'News & Events'] },
];

/** Indigo site footer: About column with white logo, link columns, social icons, legal row. */
export function SiteFooter({
  logo,
  about = 'S-VYASA is a NAAC A+ accredited Deemed-to-be University committed to excellence in higher education, research, and holistic development across diverse disciplines.',
  columns = DEFAULT_COLUMNS,
  social = ['linkedin-in', 'facebook-f', 'x-twitter', 'youtube', 'instagram'],
  copyright = '© 2026 S-VYASA University | All Rights Reserved',
  legal = 'Terms & Conditions | Privacy Policy',
}) {
  const h4 = { color: 'var(--color-white)', fontSize: 18, fontWeight: 500, margin: '0 0 12px 0' };
  const link = { color: 'var(--color-white)', fontSize: 15, textDecoration: 'none', transition: 'all .4s ease' };
  const enter = (e) => { e.currentTarget.style.color = 'var(--color-one)'; e.currentTarget.style.paddingLeft = '2px'; };
  const leave = (e) => { e.currentTarget.style.color = 'var(--color-white)'; e.currentTarget.style.paddingLeft = '0'; };
  const norm = (l) => (typeof l === 'string' ? { label: l, href: '#' } : l);
  return (
    <footer style={{ background: 'var(--color-two)', color: 'var(--color-white)', padding: '60px 40px 30px', fontFamily: 'var(--font-main)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: `1.4fr repeat(${columns.length}, 1fr)`, gap: 40 }}>
        <div>
          <h4 style={h4}>About Us</h4>
          {logo ? <img src={logo} alt="S-VYASA" style={{ width: 180, marginBottom: 14, display: 'block' }} /> : null}
          <p style={{ fontSize: 14, lineHeight: '22px', textAlign: 'justify', margin: 0, opacity: 0.9 }}>{about}</p>
        </div>
        {columns.map((c, k) => (
          <div key={c.title} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <h4 style={h4}>{c.title}</h4>
            {c.links.map(norm).map((l) => <a key={l.label} href={l.href} style={link} onMouseEnter={enter} onMouseLeave={leave}>{l.label}</a>)}
            {k === columns.length - 1 && social.length ? (
              <div style={{ display: 'flex', gap: 14, marginTop: 8, fontSize: 16 }}>
                {social.map((s) => <i key={s} className={`fa-brands fa-${s}`} aria-label={s}></i>)}
              </div>
            ) : null}
          </div>
        ))}
      </div>
      <div style={{ borderTop: '1px solid rgba(255,255,255,.25)', marginTop: 40, paddingTop: 18, display: 'flex', justifyContent: 'space-between', gap: 20, fontSize: 13, opacity: 0.9 }}>
        <span>{copyright}</span>
        <span>{legal}</span>
      </div>
    </footer>
  );
}
