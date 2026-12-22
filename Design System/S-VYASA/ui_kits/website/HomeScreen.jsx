// S-VYASA website UI kit — Home screen (recreation of index.php)
const { Button, SectionHeading, StatBox, NewsCard, CampusCard } = window.SVYASADesignSystem_80490c;

function Hero() {
  const banners = ['/_blob/9c7d01f9767278cdcfad0df7b1621abe', '/_blob/1d0a9d90e55a5af754c953587ea5dea2'];
  const [i, setI] = React.useState(0);
  React.useEffect(() => { const t = setInterval(() => setI(v => (v + 1) % banners.length), 4000); return () => clearInterval(t); }, []);
  return (
    <section style={{ position: 'relative' }}>
      {banners.map((b, k) => (
        <img key={b} src={b} alt="S-VYASA campus banner" style={{
          width: '100%', display: 'block', transition: 'opacity 1s ease-in-out',
          position: k === 0 ? 'relative' : 'absolute', inset: 0, opacity: i === k ? 1 : 0,
        }} />
      ))}
      <div style={{ position: 'absolute', top: 0, right: '5%', display: 'flex', gap: 10 }}>
        {['ADMISSIONS', 'APPLY NOW'].map((t, k) => (
          <a key={t} href="#" style={{
            background: k ? 'var(--color-one)' : 'var(--color-two)', color: 'var(--color-white)',
            border: '2px solid #fff', borderTop: 'none', borderRadius: '0 0 5px 5px', padding: '10px 30px',
            fontSize: 16, fontWeight: 500, textDecoration: 'none', boxShadow: '0 10px 35px rgba(0,0,0,.35)',
          }}>{t}</a>
        ))}
      </div>
      <div style={{ position: 'absolute', bottom: 24, right: 40, display: 'flex', gap: 8 }}>
        {[['fa-angle-left', -1], ['fa-angle-right', 1]].map(([ic, d]) => (
          <button key={ic} onClick={() => setI(v => (v + d + banners.length) % banners.length)} style={{
            background: 'rgba(19,36,36,.25)', border: 'none', color: '#fff', width: 40, height: 40,
            borderRadius: 50, cursor: 'pointer', fontSize: 16,
          }}><i className={`fa-solid ${ic}`}></i></button>
        ))}
      </div>
    </section>
  );
}

function CampusSection() {
  return (
    <section style={{ padding: '48px 40px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, maxWidth: 1100, margin: '0 auto' }}>
        <CampusCard image="/_blob/b7d165e6b5fd14298f03f7e146d834fe" title="Prashanti Campus" height={300} />
        <CampusCard image="/_blob/eb827a4991c86c27bde781cac8154aae" title="S-VYASA Global City Campus" height={300} />
      </div>
    </section>
  );
}

const PROGRAMS = {
  UNDERGRADUATE: ['Bachelor of Computer Applications (BCA)', 'B.Sc. - Computer Science', 'Bachelor of Technology (B. Tech.)', 'Bachelor of Commerce (BCom)', 'Bachelor of Business Administration (BBA)', 'Bachelor of Science (B.Sc) in Yoga Therapy', 'B.Sc. Psychology (Clinical)', 'Bachelor of Physiotherapy (BPT)', 'Bachelor of Naturopathy and Yogic Sciences (BNYS)'],
  POSTGRADUATE: ['Master of Computer Applications (MCA)', 'M.Sc. - Computer Science', 'Master of Business Administration (MBA)', 'Master of Science (M.Sc) in Yoga Therapy', 'MD - Yoga', 'M.A. Yoga Darshanam', 'M.Sc (Clinical Psychology)', 'M.Sc (Counselling Psychology)'],
  'Ph.D': ['Ph.D - Computer Science and Applications', 'Ph.D - Computer Science and Engineering', 'Ph.D - Commerce and Management', 'Ph.D - Applied Sciences', 'Ph.D - Yoga', 'Ph.D - Naturopathy'],
  'Certificate Course': ['Yoga Instructor Course', 'Aerial Yoga Teacher Training Course', 'Ayurveda Lifestyle Management Course', 'Self Management of Excessive Tension', 'YIC (Distance Mode)', 'DYT (Distance Mode)'],
};

function ProgramsSection() {
  const tabs = Object.keys(PROGRAMS);
  const [tab, setTab] = React.useState(tabs[0]);
  return (
    <section style={{ padding: '100px 40px' }} data-screen-label="Programs section">
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <SectionHeading eyebrow="Programs" size="lg">What's Your Interest?</SectionHeading>
        <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid var(--color-black)', marginTop: 40 }}>
          {tabs.map(t => (
            <a key={t} href="#" onClick={e => { e.preventDefault(); setTab(t); }} style={{
              margin: '0 46px 0 0', padding: '10px 0', fontSize: 14, textTransform: 'uppercase', textDecoration: 'none',
              color: tab === t ? 'var(--color-one)' : 'var(--color-black)',
              borderBottom: tab === t ? '2px solid var(--color-one)' : '2px solid transparent', transition: 'all .4s ease',
            }}>{t}</a>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 30 }}>
          {PROGRAMS[tab].map(p => (
            <a key={p} href="#" style={{
              border: '1px solid var(--color-grey)', borderRadius: 100, padding: '8px 20px', fontSize: 13,
              color: 'var(--color-black)', textDecoration: 'none', transition: 'all .4s ease',
            }}
              onMouseEnter={e => { e.target.style.borderColor = 'var(--color-one)'; e.target.style.color = 'var(--color-one)'; }}
              onMouseLeave={e => { e.target.style.borderColor = 'var(--color-grey)'; e.target.style.color = 'var(--color-black)'; }}>{p}</a>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 14, marginTop: 30 }}>
          <Button variant="one" fill>Apply Now</Button>
          <Button variant="two" fill={false}>Explore Our Programs</Button>
        </div>
      </div>
    </section>
  );
}

function LifeSection() {
  return (
    <section style={{ background: 'var(--color-three)', padding: '100px 40px' }} data-screen-label="Life at S-VYASA">
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <SectionHeading eyebrow="Life @S-VYASA" size="lg">
          Inspiring minds, shaping futures, and building leaders.
        </SectionHeading>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 40, marginTop: 50, alignItems: 'start' }}>
          <div>
            <Button variant="one" fill style={{ marginTop: 0 }}>Explore Facilities</Button>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24, marginTop: 30 }}>
              {[['fa-person', 'Yoga & Wellness', 'Hike hills, smash serves, find inner peace. Build strength, resilience, thrive mind and body.'],
                ['fa-graduation-cap', 'Student Life', 'Thrive beyond textbooks. Build bonds, explore passions, and shine in a caring community.'],
                ['fa-canadian-maple-leaf', 'Art & Clubs', 'Ignite your spark. Create, code, perform—find your tribe and unleash your talents.']].map(([ic, h, p], k) => (
                <div key={h} style={{ display: 'flex', gap: 16 }}>
                  <i className={`${k === 2 ? 'fa-brands' : 'fa-solid'} ${ic}`} style={{ color: 'var(--color-one)', fontSize: 26, marginTop: 4 }}></i>
                  <div>
                    <h4 style={{ margin: '0 0 6px', fontSize: 16, fontWeight: 500 }}>{h}</h4>
                    <p style={{ margin: 0, fontSize: 13, lineHeight: '20px', textAlign: 'justify' }}>{p}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ position: 'relative' }}>
            <img src="/_blob/66cf2724fd1e958e3c0d2d7e35787a97" alt="Life at S-VYASA" style={{ width: '100%', borderRadius: 20, display: 'block' }} />
            <div style={{
              position: 'absolute', left: 24, right: 24, bottom: -30, background: 'var(--color-white)',
              borderRadius: 20, boxShadow: 'rgba(0,0,0,.35) 0 5px 15px', display: 'flex', justifyContent: 'center', padding: '18px 0',
            }}>
              <StatBox value={120} label="Degree Programs" />
              <StatBox value={43} label="Years Of Excellency" />
              <StatBox value={10} suffix="k" label="Graduates" divider={false} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutBand() {
  return (
    <section style={{ padding: '80px 40px 0' }} data-screen-label="About band">
      <div style={{
        maxWidth: 1100, margin: '0 auto', background: 'var(--gradient-brand)', padding: 80,
        borderRadius: 20, color: 'var(--color-white)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40,
      }}>
        <h3 style={{ fontSize: 44, fontWeight: 400, margin: 0, lineHeight: '52px' }}>About S-VYASA Deemed to be University</h3>
        <p style={{ margin: 0, fontSize: 14, lineHeight: '22px', textAlign: 'justify' }}>
          Discover the transformative power of education. Explore diverse programs, from undergrad to Ph.D,
          that blend tradition with modern advancements. At S-VYASA (Deemed To Be University), we prepare you to
          launch your career by providing a supportive, creative and professional environment.
        </p>
      </div>
    </section>
  );
}

function NewsSection({ compact = true }) {
  const items = [
    ['/_blob/66cf2724fd1e958e3c0d2d7e35787a97', '21 Jun 2026', 'International Day of Yoga celebrated at Prashanti Kutiram'],
    ['/_blob/6d527129a7cbbdea9ed221d72b0d8fed', '08 Jul 2026', 'Admissions open for UG & PG programs 2026-27'],
    ['/_blob/eb827a4991c86c27bde781cac8154aae', '02 Jul 2026', 'Global City Campus hosts industry partnership summit'],
    ['/_blob/5512233060d78174381f16a2593e936e', '18 Jun 2026', 'Research colloquium: Yoga and cognitive sciences'],
  ];
  return (
    <section style={{ background: 'var(--color-black)', padding: '100px 40px', marginTop: 80 }} data-screen-label="News section">
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <SectionHeading eyebrow="News & Events" accentEyebrow inverse>Latest from campus</SectionHeading>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, marginTop: 40 }}>
          {items.map(([img, d, t]) => <NewsCard key={t} image={img} date={d}>{t}</NewsCard>)}
        </div>
      </div>
    </section>
  );
}

function HomeScreen() {
  return (
    <div data-screen-label="Home">
      <Hero />
      <CampusSection />
      <ProgramsSection />
      <LifeSection />
      <AboutBand />
      <NewsSection />
    </div>
  );
}

Object.assign(window, { HomeScreen, ProgramsSection, NewsSection, PROGRAMS });
