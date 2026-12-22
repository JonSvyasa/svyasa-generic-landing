# S-VYASA Design System

Design system for **S-VYASA Deemed to be University** (Swami Vivekananda Yoga Anusandhana Samsthana), Bengaluru, India — a NAAC A+ accredited Deemed-to-be University blending yoga/wellness tradition with modern academics (B.Tech, BBA, BCA, B.Des, Yoga Therapy, Naturopathy, Psychology, Ph.D programs). Two campuses: **Prashanti Kutiram Campus** (Jigani — yoga, naturopathy, healthcare) and **Global City Campus** (Mysore Road — School of Advanced Studies: engineering, management, design, computing).

**Source**: user-attached local folder `svyasa-backup-1` — the full PHP codebase of www.svyasa.edu.in (Bootstrap 5 + custom `css/s-vyasa.css`, ~15.6k lines). This is the single source of truth; all token values are lifted verbatim from it.

**Product surfaces**: one product — the marketing/university website (svyasa.edu.in). It also contains an admin CMS (`admin/`), which is off-brand boilerplate and not represented here.

---

## CONTENT FUNDAMENTALS

- **Voice**: institutional but aspirational; addresses the prospective student as "you". Example: "Discover the transformative power of education… we prepare you to launch your career by providing a supportive, creative and professional environment."
- **Headline pattern**: small UPPERCASE eyebrow label ("PROGRAMS", "LIFE @S-VYASA") followed by a large, warm statement headline in sentence case: "What's Your Interest?", "Inspiring minds, shaping futures, and building leaders."
- **CTAs are ALL-CAPS imperatives**: "APPLY NOW", "ADMISSIONS", "ENQUIRE NOW", "CONTACT US"; softer inline CTAs are sentence case: "Explore more", "Explore Facilities", "Explore Our Programs".
- **Micro-copy is energetic tri-phrase**: "Hike hills, smash serves, find inner peace." "Create, code, perform—find your tribe."
- **Numbers as proof**: animated counters — "120+ Degree Programs", "43+ Years Of Excellency", "10k+ Graduates".
- **Program names are formal and fully spelled** with abbreviation in parentheses: "Bachelor of Computer Applications (BCA)".
- Body paragraphs are `text-align: justify`. No emoji anywhere. "S-VYASA" always all-caps with hyphen ("S-Vyasa" appears only in nav casing).

## VISUAL FOUNDATIONS

- **Palette**: white pages punctuated by warm brand orange `#F39625` (--color-one) and deep indigo `#293882` (--color-two); warm cream `#FCFAEB` (--color-three) for soft sections; near-black `#231F20` for text and the dark News section. Alert red `#da2032` only for fixed "Apply/Fee" ribbon buttons.
- **Type**: Poppins only (Google Fonts). Body 14px/400/22px. Display statements 60px weight 400 (not bold!). Hero slides 72px/700. Eyebrows 18px uppercase indigo.
- **Buttons**: pills (radius 100px), 2px solid border, 12px text, padding 5px 18px. Filled orange inverts to white-with-orange-text on hover; outline variants fill on hover. Large hero variant: padding 10px 30px, 16px/500, white border + big shadow.
- **Layout motif — rounded bands**: full sections often wrap their `.container` in a 20px-radius "band" with heavy padding (80px) and either a photo background (`background-attachment: fixed` parallax), the cream color, or the signature **indigo→orange gradient** `linear-gradient(90deg,#293882 0,#f39625 100%)`.
- **Cards**: 20px radius; white cards on cream get `rgba(0,0,0,.35) 0 5px 15px` shadow or soft orange glow `0 20px 60px #f3962533`; faculty cards use 0.5px orange border + cream fill; images rounded 20px; avatars fully round.
- **Dark section**: News & Events sits on near-black with white text; news items carry a 3px orange left bar; dates/spans in orange.
- **Footer**: solid indigo `#293882`, white text, orange hover; preceded by a photo-background CTA band (radius 20, white text, pill CTAs).
- **Motion**: everything transitions `all .4s ease`; carousels crossfade; counters count up; hover = color inversion or slight padding shift (footer links indent 2px). No bounces.
- **Imagery**: warm, sunny campus photography (saffron/orange clothing, greenery); full-bleed hero banners with video; parallax photo bands.
- **Selection color**: orange background, white text.

## ICONOGRAPHY

- **Font Awesome 6** (free, solid + brands) is the site's icon system: `fa-solid fa-graduation-cap`, `fa-brands fa-linkedin-in`, chevrons/arrows in menus, `fa-plus` after counters. Load from CDN: `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css`.
- **PNG spot icons** for feature boxes ("Why S-VYASA") — copied to `assets/Icons/home-why-icon-1..6.png`.
- No emoji, no unicode glyph icons. Logos are SVG (`assets/Logos/`).

## Index

- `tokens.json` — colors, type, spacing, radii, shadows (compiled to `tokens.css`); `components/bundle.css` — the gradient, borders, motion and type-size variables
- `assets/Logos/` — svyasa-logo.svg (color), svyasa-logo-white.svg, svyasa-university-logo.svg, logo-element.png (orange swoosh), svyasa-logo-naac.png
- `assets/Images/` — campus/lifestyle photography + footer CTA background + gradient text texture
- `assets/Icons/` — PNG feature icons
- `components/<Comp>/` — Button, SectionHeading, StatBox, NewsCard, CampusCard, FeatureBox, FacultyCard; site chrome: SiteHeader, SiteFooter, CtaBand, RibbonButton, ProgramTabs
- `ui_kits/website/` — homepage recreation (index.html + screen JSX)
- `templates/` — B.Tech, MBA (SAS) and Career & Placement landing-page templates

## Notes / intentional additions

- No self-hosted font binaries exist in the source; Poppins loads from Google Fonts exactly as the live site does (`head/main-font.php`).
- Admin CMS screens intentionally excluded (generic Bootstrap, not brand).
