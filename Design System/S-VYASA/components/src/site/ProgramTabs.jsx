import React from 'react';

export const DEFAULT_PROGRAMS = {
  UNDERGRADUATE: ['Bachelor of Computer Applications (BCA)', 'B.Sc. - Computer Science', 'Bachelor of Technology (B. Tech.)', 'Bachelor of Commerce (BCom)', 'Bachelor of Business Administration (BBA)', 'Bachelor of Science (B.Sc) in Yoga Therapy', 'B.Sc. Psychology (Clinical)', 'Bachelor of Physiotherapy (BPT)', 'Bachelor of Naturopathy and Yogic Sciences (BNYS)'],
  POSTGRADUATE: ['Master of Computer Applications (MCA)', 'M.Sc. - Computer Science', 'Master of Business Administration (MBA)', 'Master of Science (M.Sc) in Yoga Therapy', 'MD - Yoga', 'M.A. Yoga Darshanam', 'M.Sc (Clinical Psychology)', 'M.Sc (Counselling Psychology)'],
  'Ph.D': ['Ph.D - Computer Science and Applications', 'Ph.D - Computer Science and Engineering', 'Ph.D - Commerce and Management', 'Ph.D - Applied Sciences', 'Ph.D - Yoga', 'Ph.D - Naturopathy'],
  'Certificate Course': ['Yoga Instructor Course', 'Aerial Yoga Teacher Training Course', 'Ayurveda Lifestyle Management Course', 'Self Management of Excessive Tension', 'YIC (Distance Mode)', 'DYT (Distance Mode)'],
};

/** Uppercase program-level tabs (orange underline on the active one) over a wrap of pill program links. */
export function ProgramTabs({ programs = DEFAULT_PROGRAMS, defaultTab, onSelect }) {
  const tabs = Object.keys(programs);
  const [tab, setTab] = React.useState(defaultTab && programs[defaultTab] ? defaultTab : tabs[0]);
  const norm = (p) => (typeof p === 'string' ? { label: p, href: '#' } : p);
  return (
    <div style={{ fontFamily: 'var(--font-main)' }}>
      <div role="tablist" style={{ display: 'flex', flexWrap: 'wrap', borderBottom: '1px solid var(--color-black)' }}>
        {tabs.map((t) => (
          <a key={t} href="#" role="tab" aria-selected={tab === t} onClick={(e) => { e.preventDefault(); setTab(t); }} style={{
            margin: '0 46px 0 0', padding: '10px 0', fontSize: 14, textTransform: 'uppercase', textDecoration: 'none',
            color: tab === t ? 'var(--color-one)' : 'var(--color-black)',
            borderBottom: tab === t ? '2px solid var(--color-one)' : '2px solid transparent', transition: 'all .4s ease',
          }}>{t}</a>
        ))}
      </div>
      <div role="tabpanel" style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 30 }}>
        {(programs[tab] || []).map(norm).map((p) => (
          <a key={p.label} href={p.href} onClick={onSelect ? (e) => { e.preventDefault(); onSelect(p, tab); } : undefined} style={{
            border: '1px solid var(--color-grey)', borderRadius: 'var(--radius-pill, 100px)', padding: '8px 20px', fontSize: 13,
            color: 'var(--color-black)', textDecoration: 'none', transition: 'all .4s ease',
          }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-one)'; e.currentTarget.style.color = 'var(--color-one)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--color-grey)'; e.currentTarget.style.color = 'var(--color-black)'; }}>{p.label}</a>
        ))}
      </div>
    </div>
  );
}
