/* @ds-bundle: {"format":4,"namespace":"SVYASADesignSystem_80490c","components":[{"name":"Button","sourcePath":"components/buttons/Button.jsx"},{"name":"CampusCard","sourcePath":"components/cards/CampusCard.jsx"},{"name":"FacultyCard","sourcePath":"components/cards/FacultyCard.jsx"},{"name":"FeatureBox","sourcePath":"components/cards/FeatureBox.jsx"},{"name":"NewsCard","sourcePath":"components/cards/NewsCard.jsx"},{"name":"SectionHeading","sourcePath":"components/typography/SectionHeading.jsx"},{"name":"StatBox","sourcePath":"components/typography/StatBox.jsx"},{"name":"SiteHeader","sourcePath":"components/src/site/SiteHeader.jsx"},{"name":"SiteFooter","sourcePath":"components/src/site/SiteFooter.jsx"},{"name":"CtaBand","sourcePath":"components/src/site/CtaBand.jsx"},{"name":"RibbonButton","sourcePath":"components/src/site/RibbonButton.jsx"},{"name":"ProgramTabs","sourcePath":"components/src/site/ProgramTabs.jsx"}],"sourceHashes":{"components/buttons/Button.jsx":"6d3c4dd58108","components/cards/CampusCard.jsx":"d9343e62c05c","components/cards/FacultyCard.jsx":"8082520c3e8b","components/cards/FeatureBox.jsx":"b52b341186a3","components/cards/NewsCard.jsx":"3939524b059e","components/typography/SectionHeading.jsx":"aecbd3da4347","components/typography/StatBox.jsx":"8e24bd5d1484","ui_kits/website/Chrome.jsx":"b4983f4b59e0","ui_kits/website/HomeScreen.jsx":"a5b96f29c137","ui_kits/website/OtherScreens.jsx":"adffd2e19486"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.SVYASADesignSystem_80490c = window.SVYASADesignSystem_80490c || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/buttons/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * S-VYASA pill button. Variants map to site classes:
 * one = orange, two = indigo; fill toggles .btn-x vs .btn-x-full.
 */
function Button({
  variant = 'one',
  fill = true,
  size = 'md',
  href = '#',
  children,
  style,
  ...rest
}) {
  const color = variant === 'two' ? 'var(--color-two)' : 'var(--color-one)';
  const [hover, setHover] = React.useState(false);
  const filled = fill ? !hover : hover;
  const base = {
    display: 'inline-block',
    border: `2px solid ${color}`,
    borderRadius: 'var(--radius-pill, 100px)',
    padding: size === 'lg' ? '10px 30px' : '5px 18px',
    fontSize: size === 'lg' ? 16 : 12,
    fontWeight: size === 'lg' ? 500 : 400,
    fontFamily: 'var(--font-main)',
    textDecoration: 'none',
    cursor: 'pointer',
    transition: 'all .4s ease',
    background: filled ? color : 'var(--color-white)',
    color: filled ? 'var(--color-white)' : color,
    boxShadow: size === 'lg' ? 'var(--shadow-cta)' : 'none',
    ...style
  };
  return /*#__PURE__*/React.createElement("a", _extends({
    href: href,
    style: base,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/Button.jsx", error: String((e && e.message) || e) }); }

// components/cards/CampusCard.jsx
try { (() => {
/** Campus image card with dark overlay title + Explore pill (.campus-card). */
function CampusCard({
  image,
  title,
  cta = 'Explore more',
  href = '#',
  height = 320
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("a", {
    href: href,
    style: {
      display: 'block',
      position: 'relative',
      borderRadius: 20,
      overflow: 'hidden',
      textDecoration: 'none',
      fontFamily: 'var(--font-main)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: title,
    style: {
      width: '100%',
      height,
      objectFit: 'cover',
      display: 'block'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end',
      alignItems: 'flex-start',
      padding: 24,
      background: 'linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,.65) 100%)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      color: 'var(--color-white)',
      fontSize: 26,
      fontWeight: 500,
      margin: '0 0 6px 0'
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'inline-block',
      border: '2px solid var(--color-one)',
      borderRadius: 'var(--radius-pill, 100px)',
      padding: '5px 18px',
      fontSize: 12,
      fontWeight: 400,
      transition: 'all .4s ease',
      cursor: 'pointer',
      background: hover ? 'var(--color-white)' : 'var(--color-one)',
      color: hover ? 'var(--color-one)' : 'var(--color-white)'
    }
  }, cta)));
}
Object.assign(__ds_scope, { CampusCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/CampusCard.jsx", error: String((e && e.message) || e) }); }

// components/cards/FacultyCard.jsx
try { (() => {
/** Faculty card (.inner-faculty-box): round photo overhanging a cream, orange-bordered card. */
function FacultyCard({
  image,
  name,
  title,
  href = '#'
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("a", {
    href: href,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      border: '0.5px solid #F39625',
      borderRadius: 20,
      padding: '0 15px 30px 15px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      margin: '50px 0 10px 0',
      background: hover ? 'var(--color-white)' : '#FCFAEB',
      transition: 'all 0.5s ease-out',
      textDecoration: 'none',
      fontFamily: 'var(--font-main)',
      minHeight: 260
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: name,
    style: {
      width: 150,
      height: 150,
      borderRadius: 100,
      objectFit: 'cover',
      marginTop: -35,
      marginBottom: 20
    }
  }), /*#__PURE__*/React.createElement("h4", {
    style: {
      fontSize: 17,
      fontWeight: 500,
      margin: '0 0 6px 0',
      color: 'var(--color-black)'
    }
  }, name), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      margin: 0,
      color: 'var(--color-pureGrey)',
      textAlign: 'center'
    }
  }, title));
}
Object.assign(__ds_scope, { FacultyCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/FacultyCard.jsx", error: String((e && e.message) || e) }); }

// components/cards/FeatureBox.jsx
try { (() => {
/** "Why S-VYASA" feature box (.home-why-box): PNG icon + label, soft orange glow. */
function FeatureBox({
  icon,
  label,
  raised = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-main)',
      boxShadow: '0 20px 60px 0 #f3962533',
      backdropFilter: 'blur(20px)',
      borderRadius: 20,
      textAlign: 'center',
      padding: '50px 15px',
      color: 'var(--color-one)',
      margin: raised ? '60px 0 12px' : '12px 0',
      background: 'var(--color-white)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: icon,
    alt: "",
    style: {
      width: '35%'
    }
  }), /*#__PURE__*/React.createElement("h4", {
    style: {
      fontSize: 15,
      fontWeight: 400,
      margin: '30px 0 0 0',
      color: 'var(--color-black)'
    }
  }, label));
}
Object.assign(__ds_scope, { FeatureBox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/FeatureBox.jsx", error: String((e && e.message) || e) }); }

// components/cards/NewsCard.jsx
try { (() => {
/** News item for the dark News & Events section (.home-news-box): image + orange-barred caption. */
function NewsCard({
  image,
  date,
  children,
  href = '#',
  onLight = false
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("a", {
    href: href,
    style: {
      display: 'block',
      textDecoration: 'none',
      fontFamily: 'var(--font-main)'
    },
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, image && /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: "",
    style: {
      width: '100%',
      height: 184,
      objectFit: 'cover',
      objectPosition: 'bottom',
      display: 'block'
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      color: onLight ? 'var(--color-black)' : 'var(--color-white)',
      margin: '10px 0 0 0',
      padding: '0 0 0 15px',
      position: 'relative',
      borderLeft: '3px solid var(--color-one)',
      fontSize: 14,
      lineHeight: '22px',
      textAlign: 'left'
    }
  }, date && /*#__PURE__*/React.createElement("span", {
    style: {
      color: hover ? onLight ? 'var(--color-black)' : 'var(--color-white)' : 'var(--color-one)',
      transition: 'all 0.5s ease-out'
    }
  }, date, " \u2014 "), children));
}
Object.assign(__ds_scope, { NewsCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/NewsCard.jsx", error: String((e && e.message) || e) }); }

// components/typography/SectionHeading.jsx
try { (() => {
/** Uppercase indigo eyebrow + large weight-400 statement headline. */
function SectionHeading({
  eyebrow,
  children,
  size = 'md',
  inverse = false,
  accentEyebrow = false,
  style
}) {
  const displaySize = size === 'lg' ? {
    fontSize: 60,
    lineHeight: '66px'
  } : {
    fontSize: 34,
    lineHeight: '40px'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-main)',
      ...style
    }
  }, eyebrow && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 400,
      textTransform: 'uppercase',
      color: accentEyebrow ? 'var(--color-one)' : 'var(--color-two)',
      marginBottom: 15
    }
  }, eyebrow), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontWeight: 400,
      color: inverse ? 'var(--color-white)' : 'var(--color-black)',
      ...displaySize
    }
  }, children));
}
Object.assign(__ds_scope, { SectionHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/typography/SectionHeading.jsx", error: String((e && e.message) || e) }); }

// components/typography/StatBox.jsx
try { (() => {
/** Animated stat counter (.home-stats-box): big number + fa-plus + label. */
function StatBox({
  value,
  suffix = '',
  label,
  divider = true
}) {
  const [n, setN] = React.useState(0);
  React.useEffect(() => {
    let raf;
    const t0 = performance.now();
    const tick = t => {
      const p = Math.min((t - t0) / 1200, 1);
      setN(Math.round(value * p));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-main)',
      textAlign: 'center',
      padding: '10px 24px',
      borderRight: divider ? '1px solid rgba(35,31,32,.2)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 40,
      fontWeight: 500,
      color: 'var(--color-black)',
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'center',
      gap: 2
    }
  }, n, suffix, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-one)',
      fontSize: 24,
      fontWeight: 700
    }
  }, "+")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 400,
      color: 'var(--color-black)',
      marginTop: 4
    }
  }, label));
}
Object.assign(__ds_scope, { StatBox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/typography/StatBox.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Chrome.jsx
try { (() => {
// S-VYASA website UI kit — header + footer chrome
const {
  Button
} = window.SVYASADesignSystem_80490c;
function SiteHeader({
  onNav,
  active
}) {
  const top = ['Home', 'About Us', 'Academics', 'Our Campuses', 'Life @ S-Vyasa', 'Mandatory Disclosure', 'Examinations', 'Careers', 'COE', 'Blog'];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      background: 'var(--color-white)',
      boxShadow: '0 2px 5px 0 rgba(0,0,0,.12)',
      position: 'relative',
      zIndex: 5
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--color-two)',
      padding: '6px 40px',
      display: 'flex',
      gap: 26,
      justifyContent: 'flex-end'
    }
  }, top.map(t => /*#__PURE__*/React.createElement("a", {
    key: t,
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNav(t === 'Home' ? 'home' : null);
    },
    style: {
      color: 'var(--color-white)',
      fontSize: 12,
      textDecoration: 'none',
      transition: 'all .4s ease'
    },
    onMouseEnter: e => e.target.style.color = 'var(--color-one)',
    onMouseLeave: e => e.target.style.color = 'var(--color-white)'
  }, t))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '14px 40px'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNav('home');
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "/_blob/b4336d088ed9b3c33b09b20d1cf5e885",
    alt: "S-VYASA",
    style: {
      height: 62
    }
  })), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 30,
      alignItems: 'center'
    }
  }, [['Programs', 'programs'], ['News & Events', 'news'], ['Admissions', 'programs']].map(([label, key]) => /*#__PURE__*/React.createElement("a", {
    key: label,
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNav(key);
    },
    style: {
      fontSize: 14,
      fontWeight: 500,
      color: active === key ? 'var(--color-one)' : 'var(--color-black)',
      textDecoration: 'none',
      transition: 'all .4s ease'
    }
  }, label)), /*#__PURE__*/React.createElement(Button, {
    variant: "one",
    fill: true,
    style: {
      marginTop: 0
    }
  }, "CONTACT US"))));
}
function SiteFooter() {
  const linkStyle = {
    color: 'var(--color-white)',
    fontSize: 15,
    textDecoration: 'none',
    transition: 'all .4s ease'
  };
  const h4 = {
    color: 'var(--color-white)',
    fontSize: 18,
    fontWeight: 500,
    margin: '0 0 12px 0'
  };
  const col = {
    display: 'flex',
    flexDirection: 'column',
    gap: 10
  };
  const Link = ({
    children
  }) => /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: linkStyle,
    onMouseEnter: e => {
      e.target.style.color = 'var(--color-one)';
      e.target.style.paddingLeft = '2px';
    },
    onMouseLeave: e => {
      e.target.style.color = 'var(--color-white)';
      e.target.style.paddingLeft = '0';
    }
  }, children);
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      marginTop: 80
    }
  }, /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      top: -20,
      padding: '0 40px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'url(/_blob/ee283a79a80750e7d3c5e8311051e0ec) center / cover',
      borderRadius: 20,
      padding: 50,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 14,
      flexWrap: 'wrap',
      color: 'var(--color-white)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 31,
      fontWeight: 400
    }
  }, "Be a part of S-VYASA"), /*#__PURE__*/React.createElement(Button, {
    variant: "one",
    fill: true,
    style: {
      marginTop: 0
    }
  }, "Apply now for Global City Campus"), /*#__PURE__*/React.createElement(Button, {
    variant: "one",
    fill: true,
    style: {
      marginTop: 0
    }
  }, "Apply now for Prashanti Campus"), /*#__PURE__*/React.createElement(Button, {
    variant: "one",
    fill: false,
    style: {
      marginTop: 0,
      background: 'transparent',
      color: 'var(--color-white)'
    }
  }, "Contact Us"))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--color-two)',
      color: 'var(--color-white)',
      padding: '60px 40px 30px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr 1fr 1fr',
      gap: 40
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h4", {
    style: h4
  }, "About Us"), /*#__PURE__*/React.createElement("img", {
    src: "/_blob/00c1e8f33f55e0fb1be76eace4d1253f",
    alt: "S-VYASA",
    style: {
      width: 180,
      marginBottom: 14
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      lineHeight: '22px',
      textAlign: 'justify',
      margin: 0,
      opacity: .9
    }
  }, "S-VYASA is a NAAC A+ accredited Deemed-to-be University committed to excellence in higher education, research, and holistic development across diverse disciplines.")), /*#__PURE__*/React.createElement("div", {
    style: col
  }, /*#__PURE__*/React.createElement("h4", {
    style: h4
  }, "Global City Campus"), /*#__PURE__*/React.createElement(Link, null, "BBA"), /*#__PURE__*/React.createElement(Link, null, "BCA"), /*#__PURE__*/React.createElement(Link, null, "B.Com"), /*#__PURE__*/React.createElement(Link, null, "B.Tech"), /*#__PURE__*/React.createElement(Link, null, "MBA"), /*#__PURE__*/React.createElement(Link, null, "MCA")), /*#__PURE__*/React.createElement("div", {
    style: col
  }, /*#__PURE__*/React.createElement("h4", {
    style: h4
  }, "Prashanti Campus"), /*#__PURE__*/React.createElement(Link, null, "Yoga Programs"), /*#__PURE__*/React.createElement(Link, null, "Allied and Healthcare Professions"), /*#__PURE__*/React.createElement(Link, null, "Ph.D Programs"), /*#__PURE__*/React.createElement(Link, null, "Distance Learning")), /*#__PURE__*/React.createElement("div", {
    style: col
  }, /*#__PURE__*/React.createElement("h4", {
    style: h4
  }, "Quick Links"), /*#__PURE__*/React.createElement(Link, null, "Admissions"), /*#__PURE__*/React.createElement(Link, null, "Apply Now"), /*#__PURE__*/React.createElement(Link, null, "Research"), /*#__PURE__*/React.createElement(Link, null, "IQAC"), /*#__PURE__*/React.createElement(Link, null, "Mandatory Disclosure"), /*#__PURE__*/React.createElement(Link, null, "News & Events"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      marginTop: 8,
      fontSize: 16
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "fa-brands fa-linkedin-in"
  }), /*#__PURE__*/React.createElement("i", {
    className: "fa-brands fa-facebook-f"
  }), /*#__PURE__*/React.createElement("i", {
    className: "fa-brands fa-x-twitter"
  }), /*#__PURE__*/React.createElement("i", {
    className: "fa-brands fa-youtube"
  }), /*#__PURE__*/React.createElement("i", {
    className: "fa-brands fa-instagram"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid rgba(255,255,255,.25)',
      marginTop: 40,
      paddingTop: 18,
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 13,
      opacity: .9
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 S-VYASA University | All Rights Reserved"), /*#__PURE__*/React.createElement("span", null, "Terms & Conditions | Privacy Policy"))));
}
Object.assign(window, {
  SiteHeader,
  SiteFooter
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Chrome.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/HomeScreen.jsx
try { (() => {
// S-VYASA website UI kit — Home screen (recreation of index.php)
const {
  Button,
  SectionHeading,
  StatBox,
  NewsCard,
  CampusCard
} = window.SVYASADesignSystem_80490c;
function Hero() {
  const banners = ['/_blob/9c7d01f9767278cdcfad0df7b1621abe', '/_blob/1d0a9d90e55a5af754c953587ea5dea2'];
  const [i, setI] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setI(v => (v + 1) % banners.length), 4000);
    return () => clearInterval(t);
  }, []);
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative'
    }
  }, banners.map((b, k) => /*#__PURE__*/React.createElement("img", {
    key: b,
    src: b,
    alt: "S-VYASA campus banner",
    style: {
      width: '100%',
      display: 'block',
      transition: 'opacity 1s ease-in-out',
      position: k === 0 ? 'relative' : 'absolute',
      inset: 0,
      opacity: i === k ? 1 : 0
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      right: '5%',
      display: 'flex',
      gap: 10
    }
  }, ['ADMISSIONS', 'APPLY NOW'].map((t, k) => /*#__PURE__*/React.createElement("a", {
    key: t,
    href: "#",
    style: {
      background: k ? 'var(--color-one)' : 'var(--color-two)',
      color: 'var(--color-white)',
      border: '2px solid #fff',
      borderTop: 'none',
      borderRadius: '0 0 5px 5px',
      padding: '10px 30px',
      fontSize: 16,
      fontWeight: 500,
      textDecoration: 'none',
      boxShadow: '0 10px 35px rgba(0,0,0,.35)'
    }
  }, t))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 24,
      right: 40,
      display: 'flex',
      gap: 8
    }
  }, [['fa-angle-left', -1], ['fa-angle-right', 1]].map(([ic, d]) => /*#__PURE__*/React.createElement("button", {
    key: ic,
    onClick: () => setI(v => (v + d + banners.length) % banners.length),
    style: {
      background: 'rgba(19,36,36,.25)',
      border: 'none',
      color: '#fff',
      width: 40,
      height: 40,
      borderRadius: 50,
      cursor: 'pointer',
      fontSize: 16
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: `fa-solid ${ic}`
  })))));
}
function CampusSection() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '48px 40px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 24,
      maxWidth: 1100,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(CampusCard, {
    image: "/_blob/b7d165e6b5fd14298f03f7e146d834fe",
    title: "Prashanti Campus",
    height: 300
  }), /*#__PURE__*/React.createElement(CampusCard, {
    image: "/_blob/eb827a4991c86c27bde781cac8154aae",
    title: "S-VYASA Global City Campus",
    height: 300
  })));
}
const PROGRAMS = {
  UNDERGRADUATE: ['Bachelor of Computer Applications (BCA)', 'B.Sc. - Computer Science', 'Bachelor of Technology (B. Tech.)', 'Bachelor of Commerce (BCom)', 'Bachelor of Business Administration (BBA)', 'Bachelor of Science (B.Sc) in Yoga Therapy', 'B.Sc. Psychology (Clinical)', 'Bachelor of Physiotherapy (BPT)', 'Bachelor of Naturopathy and Yogic Sciences (BNYS)'],
  POSTGRADUATE: ['Master of Computer Applications (MCA)', 'M.Sc. - Computer Science', 'Master of Business Administration (MBA)', 'Master of Science (M.Sc) in Yoga Therapy', 'MD - Yoga', 'M.A. Yoga Darshanam', 'M.Sc (Clinical Psychology)', 'M.Sc (Counselling Psychology)'],
  'Ph.D': ['Ph.D - Computer Science and Applications', 'Ph.D - Computer Science and Engineering', 'Ph.D - Commerce and Management', 'Ph.D - Applied Sciences', 'Ph.D - Yoga', 'Ph.D - Naturopathy'],
  'Certificate Course': ['Yoga Instructor Course', 'Aerial Yoga Teacher Training Course', 'Ayurveda Lifestyle Management Course', 'Self Management of Excessive Tension', 'YIC (Distance Mode)', 'DYT (Distance Mode)']
};
function ProgramsSection() {
  const tabs = Object.keys(PROGRAMS);
  const [tab, setTab] = React.useState(tabs[0]);
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '100px 40px'
    },
    "data-screen-label": "Programs section"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1100,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "Programs",
    size: "lg"
  }, "What's Your Interest?"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 0,
      borderBottom: '1px solid var(--color-black)',
      marginTop: 40
    }
  }, tabs.map(t => /*#__PURE__*/React.createElement("a", {
    key: t,
    href: "#",
    onClick: e => {
      e.preventDefault();
      setTab(t);
    },
    style: {
      margin: '0 46px 0 0',
      padding: '10px 0',
      fontSize: 14,
      textTransform: 'uppercase',
      textDecoration: 'none',
      color: tab === t ? 'var(--color-one)' : 'var(--color-black)',
      borderBottom: tab === t ? '2px solid var(--color-one)' : '2px solid transparent',
      transition: 'all .4s ease'
    }
  }, t))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 12,
      marginTop: 30
    }
  }, PROGRAMS[tab].map(p => /*#__PURE__*/React.createElement("a", {
    key: p,
    href: "#",
    style: {
      border: '1px solid var(--color-grey)',
      borderRadius: 100,
      padding: '8px 20px',
      fontSize: 13,
      color: 'var(--color-black)',
      textDecoration: 'none',
      transition: 'all .4s ease'
    },
    onMouseEnter: e => {
      e.target.style.borderColor = 'var(--color-one)';
      e.target.style.color = 'var(--color-one)';
    },
    onMouseLeave: e => {
      e.target.style.borderColor = 'var(--color-grey)';
      e.target.style.color = 'var(--color-black)';
    }
  }, p))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      marginTop: 30
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "one",
    fill: true
  }, "Apply Now"), /*#__PURE__*/React.createElement(Button, {
    variant: "two",
    fill: false
  }, "Explore Our Programs"))));
}
function LifeSection() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--color-three)',
      padding: '100px 40px'
    },
    "data-screen-label": "Life at S-VYASA"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1100,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "Life @S-VYASA",
    size: "lg"
  }, "Inspiring minds, shaping futures, and building leaders."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 2fr',
      gap: 40,
      marginTop: 50,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Button, {
    variant: "one",
    fill: true,
    style: {
      marginTop: 0
    }
  }, "Explore Facilities"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      marginTop: 30
    }
  }, [['fa-person', 'Yoga & Wellness', 'Hike hills, smash serves, find inner peace. Build strength, resilience, thrive mind and body.'], ['fa-graduation-cap', 'Student Life', 'Thrive beyond textbooks. Build bonds, explore passions, and shine in a caring community.'], ['fa-canadian-maple-leaf', 'Art & Clubs', 'Ignite your spark. Create, code, perform—find your tribe and unleash your talents.']].map(([ic, h, p], k) => /*#__PURE__*/React.createElement("div", {
    key: h,
    style: {
      display: 'flex',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: `${k === 2 ? 'fa-brands' : 'fa-solid'} ${ic}`,
    style: {
      color: 'var(--color-one)',
      fontSize: 26,
      marginTop: 4
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h4", {
    style: {
      margin: '0 0 6px',
      fontSize: 16,
      fontWeight: 500
    }
  }, h), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 13,
      lineHeight: '20px',
      textAlign: 'justify'
    }
  }, p)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "/_blob/66cf2724fd1e958e3c0d2d7e35787a97",
    alt: "Life at S-VYASA",
    style: {
      width: '100%',
      borderRadius: 20,
      display: 'block'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 24,
      right: 24,
      bottom: -30,
      background: 'var(--color-white)',
      borderRadius: 20,
      boxShadow: 'rgba(0,0,0,.35) 0 5px 15px',
      display: 'flex',
      justifyContent: 'center',
      padding: '18px 0'
    }
  }, /*#__PURE__*/React.createElement(StatBox, {
    value: 120,
    label: "Degree Programs"
  }), /*#__PURE__*/React.createElement(StatBox, {
    value: 43,
    label: "Years Of Excellency"
  }), /*#__PURE__*/React.createElement(StatBox, {
    value: 10,
    suffix: "k",
    label: "Graduates",
    divider: false
  }))))));
}
function AboutBand() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '80px 40px 0'
    },
    "data-screen-label": "About band"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1100,
      margin: '0 auto',
      background: 'var(--gradient-brand)',
      padding: 80,
      borderRadius: 20,
      color: 'var(--color-white)',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 40
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 44,
      fontWeight: 400,
      margin: 0,
      lineHeight: '52px'
    }
  }, "About S-VYASA Deemed to be University"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 14,
      lineHeight: '22px',
      textAlign: 'justify'
    }
  }, "Discover the transformative power of education. Explore diverse programs, from undergrad to Ph.D, that blend tradition with modern advancements. At S-VYASA (Deemed To Be University), we prepare you to launch your career by providing a supportive, creative and professional environment.")));
}
function NewsSection({
  compact = true
}) {
  const items = [['/_blob/66cf2724fd1e958e3c0d2d7e35787a97', '21 Jun 2026', 'International Day of Yoga celebrated at Prashanti Kutiram'], ['/_blob/6d527129a7cbbdea9ed221d72b0d8fed', '08 Jul 2026', 'Admissions open for UG & PG programs 2026-27'], ['/_blob/eb827a4991c86c27bde781cac8154aae', '02 Jul 2026', 'Global City Campus hosts industry partnership summit'], ['/_blob/5512233060d78174381f16a2593e936e', '18 Jun 2026', 'Research colloquium: Yoga and cognitive sciences']];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--color-black)',
      padding: '100px 40px',
      marginTop: 80
    },
    "data-screen-label": "News section"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1100,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "News & Events",
    accentEyebrow: true,
    inverse: true
  }, "Latest from campus"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 24,
      marginTop: 40
    }
  }, items.map(([img, d, t]) => /*#__PURE__*/React.createElement(NewsCard, {
    key: t,
    image: img,
    date: d
  }, t)))));
}
function HomeScreen() {
  return /*#__PURE__*/React.createElement("div", {
    "data-screen-label": "Home"
  }, /*#__PURE__*/React.createElement(Hero, null), /*#__PURE__*/React.createElement(CampusSection, null), /*#__PURE__*/React.createElement(ProgramsSection, null), /*#__PURE__*/React.createElement(LifeSection, null), /*#__PURE__*/React.createElement(AboutBand, null), /*#__PURE__*/React.createElement(NewsSection, null));
}
Object.assign(window, {
  HomeScreen,
  ProgramsSection,
  NewsSection,
  PROGRAMS
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/HomeScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/OtherScreens.jsx
try { (() => {
// S-VYASA website UI kit — Programs & News screens
const {
  Button,
  SectionHeading,
  NewsCard,
  FeatureBox
} = window.SVYASADesignSystem_80490c;
function ProgramsScreen() {
  return /*#__PURE__*/React.createElement("div", {
    "data-screen-label": "Programs"
  }, /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--color-three)',
      padding: '60px 40px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1100,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "Academics",
    size: "lg"
  }, "Explore Our Programs"))), /*#__PURE__*/React.createElement(ProgramsSection, null), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--color-three)',
      padding: '80px 40px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1100,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "Why S-VYASA"
  }, "A university like no other"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(6, 1fr)',
      gap: 20,
      marginTop: 40
    }
  }, [['1', 'Holistic Education'], ['2', 'Global Exposure'], ['3', 'Research Driven'], ['4', 'Expert Faculty'], ['5', 'Industry Partnerships'], ['6', 'Vibrant Campus Life']].map(([n, l], k) => /*#__PURE__*/React.createElement(FeatureBox, {
    key: n,
    icon: ({"1":"/_blob/a1e5a9a01a544ed8134521455bfc5fe1","2":"/_blob/bf8141f8c77856b2e3b22ca2aae0054e","3":"/_blob/b88649ba371f3b812caf72b3f34e325b","4":"/_blob/f78ec577f917dcd1b6cdcb00f9fca791","5":"/_blob/f1a3c2141d774f9dbd9a4d9a413b4428","6":"/_blob/4323d591b42465f50cbaf4a7eb352333"})[n],
    label: l,
    raised: k % 2 === 1
  }))))));
}
function NewsScreen() {
  return /*#__PURE__*/React.createElement("div", {
    "data-screen-label": "News & Events"
  }, /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '60px 40px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1100,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "News & Events",
    size: "lg"
  }, "News & Events"))), /*#__PURE__*/React.createElement(NewsSection, null), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '0 40px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1100,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "Announcements"
  }, "Notifications"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      marginTop: 24
    }
  }, [['08 Jul 2026', 'UG/PG Application window for 2026-27 now open'], ['01 Jul 2026', 'Exam schedule released for odd semester'], ['21 Jun 2026', 'Himalaya Yoga Olympiad — registrations closing'], ['12 Jun 2026', 'Ph.D entrance notification 2026']].map(([d, t]) => /*#__PURE__*/React.createElement("a", {
    key: t,
    href: "#",
    style: {
      display: 'flex',
      gap: 20,
      padding: '16px 4px',
      borderBottom: '1px solid var(--color-grey)',
      textDecoration: 'none',
      color: 'var(--color-black)',
      fontSize: 14,
      transition: 'all .4s ease'
    },
    onMouseEnter: e => e.currentTarget.style.color = 'var(--color-one)',
    onMouseLeave: e => e.currentTarget.style.color = 'var(--color-black)'
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-one)',
      minWidth: 90
    }
  }, d), /*#__PURE__*/React.createElement("span", null, t), /*#__PURE__*/React.createElement("i", {
    className: "fa-solid fa-angle-right",
    style: {
      marginLeft: 'auto'
    }
  })))), /*#__PURE__*/React.createElement(Button, {
    variant: "two",
    fill: false
  }, "View all notifications"))));
}
Object.assign(window, {
  ProgramsScreen,
  NewsScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/OtherScreens.jsx", error: String((e && e.message) || e) }); }

// components/site/SiteHeader.jsx
try { (() => {
const { Button } = __ds_scope;
const hoverColor = (on) => (e) => {
  e.currentTarget.style.color = on ? "var(--color-one)" : e.currentTarget.dataset.rest;
};
function SiteHeader({
  logo,
  logoHref = "#",
  utilityLinks = ["Home", "About Us", "Academics", "Our Campuses", "Life @ S-Vyasa", "Mandatory Disclosure", "Examinations", "Careers", "COE", "Blog"],
  navItems = [{ label: "Programs" }, { label: "News & Events" }, { label: "Admissions" }],
  active,
  ctaLabel = "CONTACT US",
  ctaHref = "#",
  onNavigate
}) {
  const go = (item) => (e) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(item);
    }
  };
  const norm = (i) => typeof i === "string" ? { label: i } : i;
  return /* @__PURE__ */ React.createElement("header", { style: { background: "var(--color-white)", boxShadow: "var(--shadow-site)", position: "relative", zIndex: 5, fontFamily: "var(--font-main)" } }, /* @__PURE__ */ React.createElement("div", { style: { background: "var(--color-two)", padding: "6px 40px", display: "flex", gap: 26, justifyContent: "flex-end", flexWrap: "wrap" } }, utilityLinks.map(norm).map((l) => /* @__PURE__ */ React.createElement(
    "a",
    {
      key: l.label,
      href: l.href || "#",
      onClick: go(l),
      "data-rest": "var(--color-white)",
      style: { color: "var(--color-white)", fontSize: 12, textDecoration: "none", transition: "all .4s ease" },
      onMouseEnter: hoverColor(true),
      onMouseLeave: hoverColor(false)
    },
    l.label
  ))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 40px", gap: 30 } }, /* @__PURE__ */ React.createElement("a", { href: logoHref }, logo ? /* @__PURE__ */ React.createElement("img", { src: logo, alt: "S-VYASA", style: { height: 62, display: "block" } }) : /* @__PURE__ */ React.createElement("span", { style: { fontSize: 24, fontWeight: 600, color: "var(--color-two)" } }, "S-VYASA")), /* @__PURE__ */ React.createElement("nav", { style: { display: "flex", gap: 30, alignItems: "center" } }, navItems.map(norm).map((n) => {
    const rest = active === n.label ? "var(--color-one)" : "var(--color-black)";
    return /* @__PURE__ */ React.createElement(
      "a",
      {
        key: n.label,
        href: n.href || "#",
        onClick: go(n),
        "data-rest": rest,
        style: { fontSize: 14, fontWeight: 500, color: rest, textDecoration: "none", transition: "all .4s ease" },
        onMouseEnter: hoverColor(true),
        onMouseLeave: hoverColor(false)
      },
      n.label
    );
  }), ctaLabel ? /* @__PURE__ */ React.createElement(Button, { variant: "one", fill: true, href: ctaHref }, ctaLabel) : null)));
}
Object.assign(__ds_scope, { SiteHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/site/SiteHeader.jsx", error: String((e && e.message) || e) }); }

// components/site/SiteFooter.jsx
try { (() => {
const DEFAULT_COLUMNS = [
  { title: "Global City Campus", links: ["BBA", "BCA", "B.Com", "B.Tech", "MBA", "MCA"] },
  { title: "Prashanti Campus", links: ["Yoga Programs", "Allied and Healthcare Professions", "Ph.D Programs", "Distance Learning"] },
  { title: "Quick Links", links: ["Admissions", "Apply Now", "Research", "IQAC", "Mandatory Disclosure", "News & Events"] }
];
function SiteFooter({
  logo,
  about = "S-VYASA is a NAAC A+ accredited Deemed-to-be University committed to excellence in higher education, research, and holistic development across diverse disciplines.",
  columns = DEFAULT_COLUMNS,
  social = ["linkedin-in", "facebook-f", "x-twitter", "youtube", "instagram"],
  copyright = "\xA9 2026 S-VYASA University | All Rights Reserved",
  legal = "Terms & Conditions | Privacy Policy"
}) {
  const h4 = { color: "var(--color-white)", fontSize: 18, fontWeight: 500, margin: "0 0 12px 0" };
  const link = { color: "var(--color-white)", fontSize: 15, textDecoration: "none", transition: "all .4s ease" };
  const enter = (e) => {
    e.currentTarget.style.color = "var(--color-one)";
    e.currentTarget.style.paddingLeft = "2px";
  };
  const leave = (e) => {
    e.currentTarget.style.color = "var(--color-white)";
    e.currentTarget.style.paddingLeft = "0";
  };
  const norm = (l) => typeof l === "string" ? { label: l, href: "#" } : l;
  return /* @__PURE__ */ React.createElement("footer", { style: { background: "var(--color-two)", color: "var(--color-white)", padding: "60px 40px 30px", fontFamily: "var(--font-main)" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: `1.4fr repeat(${columns.length}, 1fr)`, gap: 40 } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h4", { style: h4 }, "About Us"), logo ? /* @__PURE__ */ React.createElement("img", { src: logo, alt: "S-VYASA", style: { width: 180, marginBottom: 14, display: "block" } }) : null, /* @__PURE__ */ React.createElement("p", { style: { fontSize: 14, lineHeight: "22px", textAlign: "justify", margin: 0, opacity: 0.9 } }, about)), columns.map((c, k) => /* @__PURE__ */ React.createElement("div", { key: c.title, style: { display: "flex", flexDirection: "column", gap: 10 } }, /* @__PURE__ */ React.createElement("h4", { style: h4 }, c.title), c.links.map(norm).map((l) => /* @__PURE__ */ React.createElement("a", { key: l.label, href: l.href, style: link, onMouseEnter: enter, onMouseLeave: leave }, l.label)), k === columns.length - 1 && social.length ? /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 14, marginTop: 8, fontSize: 16 } }, social.map((s) => /* @__PURE__ */ React.createElement("i", { key: s, className: `fa-brands fa-${s}`, "aria-label": s }))) : null))), /* @__PURE__ */ React.createElement("div", { style: { borderTop: "1px solid rgba(255,255,255,.25)", marginTop: 40, paddingTop: 18, display: "flex", justifyContent: "space-between", gap: 20, fontSize: 13, opacity: 0.9 } }, /* @__PURE__ */ React.createElement("span", null, copyright), /* @__PURE__ */ React.createElement("span", null, legal)));
}
Object.assign(__ds_scope, { SiteFooter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/site/SiteFooter.jsx", error: String((e && e.message) || e) }); }

// components/site/CtaBand.jsx
try { (() => {
function CtaBand({ image, heading = "Be a part of S-VYASA", children, style }) {
  return /* @__PURE__ */ React.createElement("section", { style: {
    background: image ? `url(${image}) center / cover` : "var(--color-two)",
    borderRadius: "var(--radius-band, 20px)",
    padding: "var(--band-pad-sm, 50px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 14,
    flexWrap: "wrap",
    color: "var(--color-white)",
    fontFamily: "var(--font-main)",
    ...style
  } }, /* @__PURE__ */ React.createElement("span", { style: { fontSize: 31, fontWeight: 400 } }, heading), children);
}
Object.assign(__ds_scope, { CtaBand });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/site/CtaBand.jsx", error: String((e && e.message) || e) }); }

// components/site/RibbonButton.jsx
try { (() => {
const { Button } = __ds_scope;
const COLORS = {
  one: ["var(--color-one)", "var(--color-one)"],
  two: ["var(--color-two)", "var(--color-two)"],
  alert: ["var(--color-alert-red)", "var(--color-alert-red-hover)"]
};
function RibbonButton({ variant = "one", edge = "top", href = "#", children, style }) {
  const [hover, setHover] = React.useState(false);
  const [rest, over] = COLORS[variant] || COLORS.one;
  const r = "var(--radius-tab-btn, 5px)";
  return /* @__PURE__ */ React.createElement("a", { href, onMouseEnter: () => setHover(true), onMouseLeave: () => setHover(false), style: {
    display: "inline-block",
    background: hover ? over : rest,
    color: "var(--color-white)",
    border: "2px solid var(--color-white)",
    [edge === "top" ? "borderTop" : "borderBottom"]: "none",
    borderRadius: edge === "top" ? `0 0 ${r} ${r}` : `${r} ${r} 0 0`,
    padding: "10px 30px",
    fontSize: 16,
    fontWeight: 500,
    fontFamily: "var(--font-main)",
    textDecoration: "none",
    boxShadow: "var(--shadow-cta)",
    transition: "all .4s ease",
    ...style
  } }, children);
}
Object.assign(__ds_scope, { RibbonButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/site/RibbonButton.jsx", error: String((e && e.message) || e) }); }

// components/site/ProgramTabs.jsx
try { (() => {
const DEFAULT_PROGRAMS = {
  UNDERGRADUATE: ["Bachelor of Computer Applications (BCA)", "B.Sc. - Computer Science", "Bachelor of Technology (B. Tech.)", "Bachelor of Commerce (BCom)", "Bachelor of Business Administration (BBA)", "Bachelor of Science (B.Sc) in Yoga Therapy", "B.Sc. Psychology (Clinical)", "Bachelor of Physiotherapy (BPT)", "Bachelor of Naturopathy and Yogic Sciences (BNYS)"],
  POSTGRADUATE: ["Master of Computer Applications (MCA)", "M.Sc. - Computer Science", "Master of Business Administration (MBA)", "Master of Science (M.Sc) in Yoga Therapy", "MD - Yoga", "M.A. Yoga Darshanam", "M.Sc (Clinical Psychology)", "M.Sc (Counselling Psychology)"],
  "Ph.D": ["Ph.D - Computer Science and Applications", "Ph.D - Computer Science and Engineering", "Ph.D - Commerce and Management", "Ph.D - Applied Sciences", "Ph.D - Yoga", "Ph.D - Naturopathy"],
  "Certificate Course": ["Yoga Instructor Course", "Aerial Yoga Teacher Training Course", "Ayurveda Lifestyle Management Course", "Self Management of Excessive Tension", "YIC (Distance Mode)", "DYT (Distance Mode)"]
};
function ProgramTabs({ programs = DEFAULT_PROGRAMS, defaultTab, onSelect }) {
  const tabs = Object.keys(programs);
  const [tab, setTab] = React.useState(defaultTab && programs[defaultTab] ? defaultTab : tabs[0]);
  const norm = (p) => typeof p === "string" ? { label: p, href: "#" } : p;
  return /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-main)" } }, /* @__PURE__ */ React.createElement("div", { role: "tablist", style: { display: "flex", flexWrap: "wrap", borderBottom: "1px solid var(--color-black)" } }, tabs.map((t) => /* @__PURE__ */ React.createElement("a", { key: t, href: "#", role: "tab", "aria-selected": tab === t, onClick: (e) => {
    e.preventDefault();
    setTab(t);
  }, style: {
    margin: "0 46px 0 0",
    padding: "10px 0",
    fontSize: 14,
    textTransform: "uppercase",
    textDecoration: "none",
    color: tab === t ? "var(--color-one)" : "var(--color-black)",
    borderBottom: tab === t ? "2px solid var(--color-one)" : "2px solid transparent",
    transition: "all .4s ease"
  } }, t))), /* @__PURE__ */ React.createElement("div", { role: "tabpanel", style: { display: "flex", flexWrap: "wrap", gap: 12, marginTop: 30 } }, (programs[tab] || []).map(norm).map((p) => /* @__PURE__ */ React.createElement(
    "a",
    {
      key: p.label,
      href: p.href,
      onClick: onSelect ? (e) => {
        e.preventDefault();
        onSelect(p, tab);
      } : void 0,
      style: {
        border: "1px solid var(--color-grey)",
        borderRadius: "var(--radius-pill, 100px)",
        padding: "8px 20px",
        fontSize: 13,
        color: "var(--color-black)",
        textDecoration: "none",
        transition: "all .4s ease"
      },
      onMouseEnter: (e) => {
        e.currentTarget.style.borderColor = "var(--color-one)";
        e.currentTarget.style.color = "var(--color-one)";
      },
      onMouseLeave: (e) => {
        e.currentTarget.style.borderColor = "var(--color-grey)";
        e.currentTarget.style.color = "var(--color-black)";
      }
    },
    p.label
  ))));
}
Object.assign(__ds_scope, { ProgramTabs, DEFAULT_PROGRAMS });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/site/ProgramTabs.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.CampusCard = __ds_scope.CampusCard;

__ds_ns.FacultyCard = __ds_scope.FacultyCard;

__ds_ns.FeatureBox = __ds_scope.FeatureBox;

__ds_ns.NewsCard = __ds_scope.NewsCard;

__ds_ns.SectionHeading = __ds_scope.SectionHeading;

__ds_ns.StatBox = __ds_scope.StatBox;

__ds_ns.SiteHeader = __ds_scope.SiteHeader;

__ds_ns.SiteFooter = __ds_scope.SiteFooter;

__ds_ns.CtaBand = __ds_scope.CtaBand;

__ds_ns.RibbonButton = __ds_scope.RibbonButton;

__ds_ns.ProgramTabs = __ds_scope.ProgramTabs;


})();
