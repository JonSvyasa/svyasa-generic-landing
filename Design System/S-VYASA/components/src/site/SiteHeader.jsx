import React from 'react';
import { Button } from '../buttons/Button.jsx';

const hoverColor = (on) => (e) => { e.currentTarget.style.color = on ? 'var(--color-one)' : e.currentTarget.dataset.rest; };

/** Two-tier site header: indigo utility bar + white logo bar with main nav and CONTACT US pill. */
export function SiteHeader({
  logo,
  logoHref = '#',
  utilityLinks = ['Home', 'About Us', 'Academics', 'Our Campuses', 'Life @ S-Vyasa', 'Mandatory Disclosure', 'Examinations', 'Careers', 'COE', 'Blog'],
  navItems = [{ label: 'Programs' }, { label: 'News & Events' }, { label: 'Admissions' }],
  active,
  ctaLabel = 'CONTACT US',
  ctaHref = '#',
  onNavigate,
}) {
  const go = (item) => (e) => { if (onNavigate) { e.preventDefault(); onNavigate(item); } };
  const norm = (i) => (typeof i === 'string' ? { label: i } : i);
  return (
    <header style={{ background: 'var(--color-white)', boxShadow: 'var(--shadow-site)', position: 'relative', zIndex: 5, fontFamily: 'var(--font-main)' }}>
      <div style={{ background: 'var(--color-two)', padding: '6px 40px', display: 'flex', gap: 26, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
        {utilityLinks.map(norm).map((l) => (
          <a key={l.label} href={l.href || '#'} onClick={go(l)} data-rest="var(--color-white)"
             style={{ color: 'var(--color-white)', fontSize: 12, textDecoration: 'none', transition: 'all .4s ease' }}
             onMouseEnter={hoverColor(true)} onMouseLeave={hoverColor(false)}>{l.label}</a>
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 40px', gap: 30 }}>
        <a href={logoHref}>{logo ? <img src={logo} alt="S-VYASA" style={{ height: 62, display: 'block' }} /> : <span style={{ fontSize: 24, fontWeight: 600, color: 'var(--color-two)' }}>S-VYASA</span>}</a>
        <nav style={{ display: 'flex', gap: 30, alignItems: 'center' }}>
          {navItems.map(norm).map((n) => {
            const rest = active === n.label ? 'var(--color-one)' : 'var(--color-black)';
            return (
              <a key={n.label} href={n.href || '#'} onClick={go(n)} data-rest={rest}
                 style={{ fontSize: 14, fontWeight: 500, color: rest, textDecoration: 'none', transition: 'all .4s ease' }}
                 onMouseEnter={hoverColor(true)} onMouseLeave={hoverColor(false)}>{n.label}</a>
            );
          })}
          {ctaLabel ? <Button variant="one" fill href={ctaHref}>{ctaLabel}</Button> : null}
        </nav>
      </div>
    </header>
  );
}
