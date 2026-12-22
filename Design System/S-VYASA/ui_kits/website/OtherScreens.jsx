// S-VYASA website UI kit — Programs & News screens
const { Button, SectionHeading, NewsCard, FeatureBox } = window.SVYASADesignSystem_80490c;

function ProgramsScreen() {
  return (
    <div data-screen-label="Programs">
      <section style={{ background: 'var(--color-three)', padding: '60px 40px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <SectionHeading eyebrow="Academics" size="lg">Explore Our Programs</SectionHeading>
        </div>
      </section>
      <ProgramsSection />
      <section style={{ background: 'var(--color-three)', padding: '80px 40px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <SectionHeading eyebrow="Why S-VYASA">A university like no other</SectionHeading>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 20, marginTop: 40 }}>
            {[['1', 'Holistic Education'], ['2', 'Global Exposure'], ['3', 'Research Driven'], ['4', 'Expert Faculty'], ['5', 'Industry Partnerships'], ['6', 'Vibrant Campus Life']].map(([n, l], k) => (
              <FeatureBox key={n} icon={({"1":"/_blob/a1e5a9a01a544ed8134521455bfc5fe1","2":"/_blob/bf8141f8c77856b2e3b22ca2aae0054e","3":"/_blob/b88649ba371f3b812caf72b3f34e325b","4":"/_blob/f78ec577f917dcd1b6cdcb00f9fca791","5":"/_blob/f1a3c2141d774f9dbd9a4d9a413b4428","6":"/_blob/4323d591b42465f50cbaf4a7eb352333"})[n]} label={l} raised={k % 2 === 1} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function NewsScreen() {
  return (
    <div data-screen-label="News & Events">
      <section style={{ padding: '60px 40px 0' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <SectionHeading eyebrow="News & Events" size="lg">News &amp; Events</SectionHeading>
        </div>
      </section>
      <NewsSection />
      <section style={{ padding: '0 40px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <SectionHeading eyebrow="Announcements">Notifications</SectionHeading>
          <div style={{ display: 'flex', flexDirection: 'column', marginTop: 24 }}>
            {[['08 Jul 2026', 'UG/PG Application window for 2026-27 now open'],
              ['01 Jul 2026', 'Exam schedule released for odd semester'],
              ['21 Jun 2026', 'Himalaya Yoga Olympiad — registrations closing'],
              ['12 Jun 2026', 'Ph.D entrance notification 2026']].map(([d, t]) => (
              <a key={t} href="#" style={{
                display: 'flex', gap: 20, padding: '16px 4px', borderBottom: '1px solid var(--color-grey)',
                textDecoration: 'none', color: 'var(--color-black)', fontSize: 14, transition: 'all .4s ease',
              }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--color-one)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--color-black)'}>
                <span style={{ color: 'var(--color-one)', minWidth: 90 }}>{d}</span>
                <span>{t}</span>
                <i className="fa-solid fa-angle-right" style={{ marginLeft: 'auto' }}></i>
              </a>
            ))}
          </div>
          <Button variant="two" fill={false}>View all notifications</Button>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { ProgramsScreen, NewsScreen });
