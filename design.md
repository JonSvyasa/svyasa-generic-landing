# Design Specification — S-VYASA Generic Performance Landing Page

Design and technical specification for the **S-VYASA Deemed to be University** generic admissions performance landing page (`index.html`), covering the **Heritage Maroon** palette override, typography, layout rhythm, component patterns, responsive breakpoints, and interactive behaviors.

---

## 1. Architecture & Stylesheet Cascade

The page is built as a zero-framework, static HTML/CSS/JS site layered on top of the core **S-VYASA Design System**:

1. **Iconography**: Font Awesome `6.5.2` (Free — Solid & Brands) via CDN (`all.min.css`).
2. **Base Tokens** ([`Design System/S-VYASA/tokens.css`](Design%20System/S-VYASA/tokens.css)): Core typography scale, radii, spacing (`--section-pad-y-sm: 80px`, `--radius-band: 20px`, `--radius-pill: 100px`), and default semantic variables.
3. **Component Base** ([`Design System/S-VYASA/components/bundle.css`](Design%20System/S-VYASA/components/bundle.css)): Google Font import (`Poppins` weights `300`, `400`, `500`, `600`, `700`, `900`), base body defaults (`14px / 22px`), border definitions, and transition timing (`0.4s ease`).
4. **Performance Palette Override** ([`performance-palette.css`](performance-palette.css)): Overrides the base S-VYASA Indigo (`#293882`) and Warm Cream (`#fcfaeb`) tokens with the 10-swatch **Heritage Maroon** performance marketing system while keeping CTA Orange (`#f39625`).
5. **Page Styles** ([`styles.css`](styles.css)): Section layouts, interactive components, carousels, native `<dialog>` / `<details>` styling, and responsive media queries.
6. **Interactivity** ([`app.js`](app.js)): Vanilla JS (`defer`) powering the lead form, programmes explorer, inline/modal video & image lightbox, scroll-snap carousels, campus slideshow, 4-step admission process, and scroll-triggered sticky bar / back-to-top controls.

**Delivery Bundle**: [`Output/`](Output/) mirrors the self-contained deployable site (`index.html`, `app.js`, `styles.css`, `performance-palette.css`, `Design System/`, and only the `images/` assets referenced by the page).

---

## 2. Color System — "Heritage Maroon"

Defined in [`performance-palette.css`](performance-palette.css) and mapped onto the base semantic tokens:

### Heritage Maroon Scale
| Token | Hex | Role |
| :--- | :--- | :--- |
| `--pm-maroon-950` | `#470000` | Primary dark headings, footer ground (`--surface-footer`), active tabs, dark pill CTAs |
| `--pm-maroon-900` | `#410809` | Dark band ground (`--surface-dark`) for Student Achievements & media frames |
| `--pm-maroon-850` | `#4d0a0b` | Deep hero gradient stop |
| `--pm-maroon-800` | `#590c0d` | Dark card surfaces & hover states |
| `--pm-maroon-750` | `#650e0f` | Mid gradient stop, active programme item background |
| `--pm-maroon-700` | `#7f2628` | Brand accents (`--color-one`), eyebrow/meta accents, hover borders |
| `--pm-maroon-600` | `#8d3c3e` | Secondary hover/active borders |
| `--pm-maroon-500` | `#9b5254` | Secondary accents |
| `--pm-maroon-400` | `#a9686a` | Muted accents on dark/light |
| `--pm-maroon-300` | `#b88889` | Soft dividers and highlights |

### Derived Surfaces, Accents & Contrast Pairs
| Token / Value | Value | Usage & Contrast |
| :--- | :--- | :--- |
| `--pm-surface-soft` | `#faf3f3` | Soft band ground (`--color-three`, `--surface-soft`), explorer sidebar, FAQ rest state, inactive tabs |
| `--pm-surface-soft-border` | `rgba(127, 38, 40, 0.2)` | Subtle borders on soft cards, tabs, and inputs |
| `--pm-ink-muted` | `#4a3a3b` | Body/subtitle copy (`--color-pureGrey`) — `9.6:1` on `#faf3f3`, `10.6:1` on `#ffffff` |
| `--pm-ink-on-dark-muted` | `#f2e2e2` | Subtitles/captions on dark maroon — `13.1:1` on `#410809`, `12.9:1` on `#470000` |
| `--pm-highlight-on-dark` | `#f7d9d9` | Highlighted text & borders on dark maroon (`12.2:1` on `#470000`) |
| `--pm-cta-orange` | `#f39625` | Primary action CTA fill & active state highlights (`7.26:1` paired with `#470000` text) |
| WhatsApp Action Green | `#15803d` / `#14532d` / `#166534` | Header `.pill-whatsapp` (white ground, `#14532d` ink) & sticky bar `.sticky-action--whatsapp` (`#15803d` fill) |
| Campus Banner Ground | `#fcf4f1` | Warm blush tint for `#discover-campus` blended seamlessly into drone photography |
| `--pm-gradient-band` | `linear-gradient(90deg, #470000 0%, #650e0f 55%, #7f2628 100%)` | Semantic `--gradient-brand` override |

---

## 3. Typography & Type Scale

**Font Family**: `'Poppins', sans-serif` across all headings, UI controls, and body copy.

| Role | Size / Line-Height | Weight | Transform / Spacing |
| :--- | :--- | :--- | :--- |
| Body default (`body`) | `14px` / `22px` | `400` | Normal |
| Section Eyebrow (`.eyebrow-label`) | `18px` (`--text-eyebrow`) / `1.4` | `500` | `uppercase`, `letter-spacing: 1.4px`, `--color-two` (`#470000`) or `#ffffff` on dark bands |
| Section Title (`.section-title`) | `clamp(30px, 4vw, 48px)` / `1.18` | `400` | `text-wrap: balance`, `#231f20` (or `#ffffff` on `.section-title--inverse`) |
| Section Subtitle (`.section-subtitle`) | `16px` / `1.6` | `400` (`strong` for SEO keyword phrases) | `--color-pureGrey` (`#4a3a3b`) or `#f2e2e2` on dark |
| Explorer Degree Title (`.explorer-degree-title`) | `clamp(24px, 3vw, 32px)` / `1.2` | `700` | `#ffffff` |
| Spotlight Programme Title (`.spotlight-prog-title`) | `20px` / `1.3` | `700` | `#470000` |
| Campus Banner Title (`.campus-banner-title`) | `clamp(26px, 3.2vw, 40px)` / `1.18` | `700` | `#111827` |
| Carousel Card / Process Step Heading (`h3`) | `17px–18px` / `1.35` | `600` | `#470000` |
| Small Meta / Pill Tags | `11px–12px` | `600–700` | `uppercase`, `letter-spacing: 0.55px–0.9px` |

---

## 4. Layout, Grid & Surface Motifs

- **Page Container**: `.container` uses `inline-size: min(1240px, 100% - 48px)` centered via `margin-inline: auto`.
- **Section Rhythm**: `.section-block` applies `padding-block: 80px` (`--section-pad-y-sm`). `body` reserves `padding-block-end: 72px` for the fixed bottom sticky bar.
- **Rounded Section Bands** (`border-radius: 20px` / `--radius-band`):
  - `.band-soft`: `#faf3f3` background, `64px 48px` padding (`40px 20px` on `<= 720px`).
  - `.band-dark`: `#410809` background, `#ffffff` text, `68px 48px` padding (`44px 20px` on `<= 720px`).
  - `.band-gradient`: `#faf3f3` background with `1px solid rgba(127, 38, 40, 0.2)` border and `64px 48px` padding (`44px 20px` on `<= 720px`).
- **Elevation & Radii**:
  - Cards & Bands: `20px` (`--radius-band`), `18px` (`.degree-sidebar`, `.explorer-detail`), `16px` (`.spotlight-preview`, `.faq-item`), `10px` (tabs, inputs, degree/programme buttons).
  - Shadows: Campus slideshow `0 24px 60px rgba(71, 0, 0, 0.24)`, CTA orange `0 8px 24px rgba(243, 150, 37, 0.35)`, soft maroon hover `0 20px 50px rgba(71, 0, 0, 0.14)`.

---

## 5. Page Sections & Component Breakdown

### 1. Sticky Site Header (`.site-header`)
- Sticky top (`z-index: 40`), frosted white `rgba(255, 255, 255, 0.96)` with `backdrop-filter: blur(10px)` and `--shadow-site`.
- Left: S-VYASA Maroon SVG brand logo (`168x48`).
- Right (`.header-actions`):
  - **WhatsApp Connect** (`.pill.pill-whatsapp`): White pill with `#15803d` border/icon and `#14532d` text; label hides on `<= 600px` leaving an icon pill.
  - **Apply Now** (`.pill.pill-orange`, `[data-open-apply-modal]`): `#f39625` fill with `#470000` uppercase label, opening the native `#apply-dialog` modal form.

### 2. Hero Banner (`.hero-section`)
- Hero banner photograph (`images/Banner/Campus Life in Sattva Global City.png`, `fetchpriority="high"`) sized at `1208x720` (`inline-size: min(1208px, 100%); block-size: auto; aspect-ratio: 1208 / 720; max-block-size: 720px; margin-inline: auto; object-fit: cover;`).
- Carries `.visually-hidden` semantic `<h1>` and university stats (`UGC Recognised`, `50+ Years`, `32+ Programme Pathways`) for SEO and screen readers.

### 2b. Key Highlights Band (`#highlights`, `.highlights-band`)
- Standalone `20px`-rounded Heritage Maroon band (`.highlights-shell` inside `.container`, `#470000` -> `#590c0d` -> `#410809` with subtle radial orange glow) sitting on the white page ground between the hero banner and **Education Meets Industry**.
- 4-column card grid (`repeat(4, minmax(0, 1fr))` desktop, 2x2 `<= 960px`, 1-col `<= 520px`) spotlighting **NAAC A+**, **Inside a Tech Park**, **₹15 LPA**, and **Merit Scholarships** with bold `#f39625` headings (`clamp(24px, 2.3vw, 30px)`, weight `900`) and glass-maroon borders.

### 3. Programmes Explorer (`#programmes`)
- Centered header: `Education Meets Industry` / `Find Your Programme. Shape Your Future.`
- **Level Tabs** (`.level-tablist`, `role="tablist"`): `Undergraduate` (6 degrees) and `Postgraduate` (4 degrees) with keyboard Left/Right arrow support.
- **2-Column Explorer Grid** (`.explorer-grid`: `240px minmax(0, 1fr)`):
  - **Left Sidebar** (`.degree-sidebar`, `role="listbox"`): `B.Tech.` (9), `BCA` (2), `BBA` (2), `B.Com.` (1), `B.Sc.` (1), `BOT` (1) for UG; `M.Tech.` (6), `MCA` (3), `MBA` (8), `M.Sc.` (6) for PG.
  - **Right Detail Panel** (`#explorer-detail`, `aria-live="polite"`):
    - Dark `#470000` header banner (`.explorer-banner`) with `#f39625` school & option count metadata.
    - Inner 2-column `.spotlight-grid` (`1fr 1.05fr`): clickable/hoverable `.spotlight-item-btn` list on the left paired with `.spotlight-preview` card on the right (`16 / 10` `.webp` photo, degree eyebrow, programme title, tagline, and **Apply Now** `.pill-orange` button that dynamically deep-links to WhatsApp with the selected programme pre-filled).
    - On mobile (`<= 768px`), `.spotlight-mobile-cta` exposes a full-width WhatsApp **Apply Now** button beneath the programme list.

### 4. Industry Expert Sessions (`#industry-sessions`)
- Wrapped in `.band-soft` (`#faf3f3`).
- Header: `INDUSTRY CONNECT` / `Learn from the Leaders Shaping Industry.`
- **3-Column Multi-Card Scroll-Snap Carousel** (`.carousel-track--multi`, 7 video cards; 2 columns `<= 980px`, 1 column `<= 640px`):
  - `16 / 10` thumbnail button (`.video-thumb-btn`) with dark duration badge (`.video-duration`) and centered `#f39625` play circle (`.play-circle`).
  - Clicking plays the `.mp4` inline on the card (`.card-inline-video`), pausing/restoring any previously active card.
  - Card body holds `.slide-tag` pill, `<h3>`, and short description, plus bottom dot markers (`.carousel-markers`).

### 5. Student Achievements & Milestones (`#projects`)
- Wrapped in `.band-dark` (`#410809`).
- Header: `STUDENT SPOTLIGHT` / `Driven by Ideas. Defined by Achievements.`
- **4-Column Auto-Sliding Poster Carousel** (`.carousel-track--achievements`, `data-auto-slide="3800"`, 9 `4 / 5` aspect cards; 2 columns `<= 980px`, 1 column `<= 560px`).
- Pauses on hover/focus or while `#media-dialog` is open; clicking any card opens the full image in `#media-dialog`.

### 6. Campus Life Gallery (`#campus`)
- Header: `CAMPUS LIFE` / `Experience Life at S-VYASA.` with 3 `.campus-pill` checkmark badges (`Vibrant Campus Life`, `Research Opportunities`, `Global Exposure`).
- **Single-Slide Full-Width Slideshow** (`#campus-slideshow`, 17 slides):
  - Viewport aspect ratio: `16 / 7.5` desktop, `16 / 9` `<= 960px`, `4 / 3.4` `<= 560px`.
  - Opening 3 slides highlight the S-VYASA 50-year Golden Jubilee visit of Hon'ble PM Shri Narendra Modi (`14090546.jpeg`, `14090558.jpeg`, `14090571.jpeg` with custom `object-position` framing), followed by 14 campus & cultural `.webp` photos.
  - Features translucent maroon pill tag (`.campus-slide-tag`), `1 / 17` counter (`.campus-slide-counter`), prev/next circular buttons, dot indicators, touch swipe, keyboard Left/Right navigation, `5000ms` autoplay, and click-to-open `#media-dialog`.

### 7. Your Admission Journey (`#admission-journey`)
- Wrapped in `.band-gradient` (`#faf3f3` + soft border).
- **4-Step Interactive Process Track** (`.process-track`: `repeat(4, minmax(0, 1fr))` desktop, `repeat(2, 1fr)` `<= 960px`, `1fr` `<= 560px`):
  - Steps: `01 Explore Programmes` -> `02 Apply Online` -> `03 Entrance Test` -> `04 Confirm Your Admission`.
  - Animated `#f39625` progress line (`.process-progress-track` / `.process-progress-fill`, `inset-inline: 12%`) driven by `--process-progress` (`0%` to `100%`), paired with `.is-active` (orange node + glow) and `.is-completed` (solid `#470000` node) states.

### 8. Discover Campus Banner (`#discover-campus`)
- Horizontal split card (`.campus-banner-card`, `min-block-size: 270px`, `#fcf4f1` ground).
- Left content: Bold heading + subtitle; Right `66%` media area cycles through 3 Techpark aerial photographs every `4000ms` behind a horizontal gradient scrim (`#fcf4f1` -> transparent). Stacks vertically on `<= 768px`.

### 9. Frequently Asked Questions (`#faqs`)
- Centered container (`max-inline-size: 920px`) with 7 native `<details class="faq-item">` accordions (`01` About S-VYASA open by default, through `07` Learning and Academic Support).
- Smooth disclosure animation via `::details-content` + `interpolate-size: allow-keywords` (`prefers-reduced-motion: no-preference`).
- Numbered `.faq-num` pill transitions from `#470000` to `#f39625` when `[open]`.

### 10. Footer, Sticky Bar, Back-to-Top & Dialogs
- **Site Footer** (`.site-footer`): `#470000` ground, white SVG logo, campus address & copyright, phone (`tel:+918067178000`) & WhatsApp Connect link.
- **Sticky Bottom Bar** (`.sticky-bar`): Fixed bottom (`z-index: 45`), hidden until `#campus` reaches `80%` of viewport height (`is-visible`), pairing a solid green WhatsApp button with a **Call Admissions** (`tel:+918067178000`) `.pill-orange` CTA.
- **Back to Top** (`#back-to-top`): Circular `#470000` button (`46x46`) observed via `IntersectionObserver` on `.site-footer` so it appears only near the bottom of the page.
- **Media Dialog** (`#media-dialog`): Native `<dialog closedby="any">` lightbox with `#470000` header bar, `16 / 9` stage (supporting both images and lazy-loaded `.mp4` playback), description, and **Apply Now** button (`#dialog-apply-btn`) that opens `#apply-dialog`.
- **Apply Now / Admission Portal Flow (Test Form)** (`#apply-dialog` + [`portal.html`](portal.html)):
  - **Modal (`#apply-dialog`, `.portal-dialog`)**: Native `<dialog closedby="any">` in **QA Test / Demo Mode** (`novalidate`, pre-filled test applicant defaults, `TEST FORM · DEMO MODE` banner, `Fill Test Data` / `Reset` controls, and `Quick Test: Skip OTP & Continue` bypass):
    - **Step 1 (`1. Verify Mobile`)**: Wide split-pane (`min(1160px, 95vw)`, `min-block-size: 620px`) with a dark Heritage Maroon left brand pane (`Logo White.svg`, `ADMISSIONS 2027–2028`, perks, accreditation footer) and spacious right form pane (pre-filled Full Name, Email ID, country-coded Mobile/WhatsApp input, consent checkbox, inline OTP preview accepting any/blank code in test mode, plus a one-click skip-OTP button).
    - **Step 2 (`2. Role & Status`)**: Verified phone badge, `Student` / `Parent` radio cards, current academic status dropdown, `Undergraduate (UG)` / `Postgraduate (PG)` programme level split filtering the Global City Campus programme selector (16 UG / 23 PG options), and `APPLY NOW` CTA (saves draft to `localStorage` + query params and navigates to `portal.html`).
  - **Standalone Portal Page ([`portal.html`](portal.html))**: Dedicated full-page 3-column portal (`max-inline-size: 1320px`) hydrated from query parameters / `localStorage` with sticky top bar (`TEST MODE` badge, `Reset Test`, `Contact Us`, `Admission Process`, `Back to Site`, `Autosave active`), 7-step left rail, `Student Details` autosave-on-blur form + dark counsellor banner + `Key Dates` table, and right admissions summary rail (`15 LPA`, highlights, hiring partners, outcomes).

---

## 6. Responsive Breakpoints Summary

| Breakpoint | Key Layout Adaptations |
| :--- | :--- |
| `<= 980px` | Multi-card video carousel -> 2 columns; Achievement cards -> 2 columns; Portal workspace (`#portal-workspace-view`) collapses to 1 column |
| `<= 960px` | Highlights grid -> 2x2; Spotlight grid -> `1fr 1fr`; Campus slideshow -> `16 / 9`; Process track -> 2x2 grid (progress line hidden) |
| `<= 860px` | Programmes Explorer grid -> 1 column; Degree list -> responsive `auto-fit` grid (`minmax(120px, 1fr)`) |
| `<= 768px` | Portal modal split-pane (`.portal-split`) & details rows stack to 1 column; Spotlight grid -> 1 column; Mobile WhatsApp Apply CTA revealed; Discover Campus banner stacks vertically |
| `<= 720px` | `.band-soft`, `.band-dark`, `.band-gradient` padding tightens to `40px–44px 20px` |
| `<= 640px` | Multi-card video carousel -> 1 column |
| `<= 600px` | Header WhatsApp text hidden (icon-only pill); Explorer banner/body padding tightens to `22px 18px` |
| `<= 560px` | Achievement cards -> 1 column; Process track -> 1 column; Campus slideshow -> `4 / 3.4`; Sticky bar buttons expand to `flex: 1` side-by-side |

---

## 7. Performance & Accessibility Guidelines

- **Above-the-Fold Priority**: `index.html` preloads the primary banner and marks `.hero-bg-img` with `fetchpriority="high"`; below-the-fold gallery, achievement, spotlight, and Techpark images use `loading="lazy"` and `decoding="async"`.
- **On-Demand Video Loading**: No `<video>` streams download on initial load; `.mp4` sources are assigned only when a user clicks a session card (`encodeURI(videoSrc)`).
- **Idle Asset Warming**: `app.js` preloads artwork for the currently selected degree's programmes via `requestIdleCallback` so hover/click previews swap instantaneously.
- **Reduced Motion**: Smooth scrolling, CSS slide transitions, FAQ height transitions, and JS auto-advance timers (`#projects`, `#campus`, `#discover-campus`) respect `(prefers-reduced-motion: reduce)`.
- **ARIA & Keyboard Support**: Proper `role="tablist"` / `role="tab"` / `role="listbox"` / `role="option"` semantics, `aria-live="polite"` status announcers on carousels and the explorer detail pane, native `<dialog>` backdrop/escape handling, and `2px solid` `:focus-visible` outlines.
