// S-VYASA website UI kit — header + footer chrome
const { Button } = window.SVYASADesignSystem_80490c;

function SiteHeader({ onNav, active }) {
  const top = ['Home', 'About Us', 'Academics', 'Our Campuses', 'Life @ S-Vyasa', 'Mandatory Disclosure', 'Examinations', 'Careers', 'COE', 'Blog'];
  return (
    <header style={{ background: 'var(--color-white)', boxShadow: '0 2px 5px 0 rgba(0,0,0,.12)', position: 'relative', zIndex: 5 }}>
      <div style={{ background: 'var(--color-two)', padding: '6px 40px', display: 'flex', gap: 26, justifyContent: 'flex-end' }}>
        {top.map(t => (
          <a key={t} href="#" onClick={e => { e.preventDefault(); onNav(t === 'Home' ? 'home' : null); }}
             style={{ color: 'var(--color-white)', fontSize: 12, textDecoration: 'none', transition: 'all .4s ease' }}
             onMouseEnter={e => e.target.style.color = 'var(--color-one)'}
             onMouseLeave={e => e.target.style.color = 'var(--color-white)'}>{t}</a>
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 40px' }}>
        <a href="#" onClick={e => { e.preventDefault(); onNav('home'); }}><img src="/_blob/b4336d088ed9b3c33b09b20d1cf5e885" alt="S-VYASA" style={{ height: 62 }} /></a>
        <nav style={{ display: 'flex', gap: 30, alignItems: 'center' }}>
          {[['Programs', 'programs'], ['News & Events', 'news'], ['Admissions', 'programs']].map(([label, key]) => (
            <a key={label} href="#" onClick={e => { e.preventDefault(); onNav(key); }}
               style={{ fontSize: 14, fontWeight: 500, color: active === key ? 'var(--color-one)' : 'var(--color-black)', textDecoration: 'none', transition: 'all .4s ease' }}>{label}</a>
          ))}
          <Button variant="one" fill style={{ marginTop: 0 }}>CONTACT US</Button>
        </nav>
      </div>
    </header>
  );
}

function SiteFooter() {
  const linkStyle = { color: 'var(--color-white)', fontSize: 15, textDecoration: 'none', transition: 'all .4s ease' };
  const h4 = { color: 'var(--color-white)', fontSize: 18, fontWeight: 500, margin: '0 0 12px 0' };
  const col = { display: 'flex', flexDirection: 'column', gap: 10 };
  const Link = ({ children }) => (
    <a href="#" style={linkStyle}
       onMouseEnter={e => { e.target.style.color = 'var(--color-one)'; e.target.style.paddingLeft = '2px'; }}
       onMouseLeave={e => { e.target.style.color = 'var(--color-white)'; e.target.style.paddingLeft = '0'; }}>{children}</a>
  );
  return (
    <footer style={{ marginTop: 80 }}>
      <section style={{ position: 'relative', top: -20, padding: '0 40px' }}>
        <div style={{
          background: 'url(/_blob/ee283a79a80750e7d3c5e8311051e0ec) center / cover', borderRadius: 20, padding: 50,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, flexWrap: 'wrap', color: 'var(--color-white)',
        }}>
          <span style={{ fontSize: 31, fontWeight: 400 }}>Be a part of S-VYASA</span>
          <Button variant="one" fill style={{ marginTop: 0 }}>Apply now for Global City Campus</Button>
          <Button variant="one" fill style={{ marginTop: 0 }}>Apply now for Prashanti Campus</Button>
          <Button variant="one" fill={false} style={{ marginTop: 0, background: 'transparent', color: 'var(--color-white)' }}>Contact Us</Button>
        </div>
      </section>
      <section style={{ background: 'var(--color-two)', color: 'var(--color-white)', padding: '60px 40px 30px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: 40 }}>
          <div>
            <h4 style={h4}>About Us</h4>
            <img src="/_blob/00c1e8f33f55e0fb1be76eace4d1253f" alt="S-VYASA" style={{ width: 180, marginBottom: 14 }} />
            <p style={{ fontSize: 14, lineHeight: '22px', textAlign: 'justify', margin: 0, opacity: .9 }}>
              S-VYASA is a NAAC A+ accredited Deemed-to-be University committed to excellence in higher education,
              research, and holistic development across diverse disciplines.
            </p>
          </div>
          <div style={col}>
            <h4 style={h4}>Global City Campus</h4>
            <Link>BBA</Link><Link>BCA</Link><Link>B.Com</Link><Link>B.Tech</Link><Link>MBA</Link><Link>MCA</Link>
          </div>
          <div style={col}>
            <h4 style={h4}>Prashanti Campus</h4>
            <Link>Yoga Programs</Link><Link>Allied and Healthcare Professions</Link><Link>Ph.D Programs</Link><Link>Distance Learning</Link>
          </div>
          <div style={col}>
            <h4 style={h4}>Quick Links</h4>
            <Link>Admissions</Link><Link>Apply Now</Link><Link>Research</Link><Link>IQAC</Link><Link>Mandatory Disclosure</Link><Link>News & Events</Link>
            <div style={{ display: 'flex', gap: 14, marginTop: 8, fontSize: 16 }}>
              <i className="fa-brands fa-linkedin-in"></i><i className="fa-brands fa-facebook-f"></i>
              <i className="fa-brands fa-x-twitter"></i><i className="fa-brands fa-youtube"></i><i className="fa-brands fa-instagram"></i>
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,.25)', marginTop: 40, paddingTop: 18, display: 'flex', justifyContent: 'space-between', fontSize: 13, opacity: .9 }}>
          <span>© 2026 S-VYASA University | All Rights Reserved</span>
          <span>Terms &amp; Conditions | Privacy Policy</span>
        </div>
      </section>
    </footer>
  );
}

Object.assign(window, { SiteHeader, SiteFooter });
