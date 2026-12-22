/* S-VYASA Design System — component props (documentation). */
import * as React from 'react';

/**
 * S-VYASA pill button (.btn-one / .btn-one-full / .btn-two / .btn-two-full).
 * @startingPoint section="Components" subtitle="Brand pill button — orange or indigo, outline or filled" viewport="700x180"
 */
export interface ButtonProps {
  /** 'one' = brand orange, 'two' = brand indigo */
  variant?: 'one' | 'two';
  /** true = filled (inverts to outline on hover); false = outline (fills on hover) */
  fill?: boolean;
  /** md = 12px standard; lg = hero/slider CTA (16px/500 + shadow) */
  size?: 'md' | 'lg';
  href?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export declare function Button(props: ButtonProps): JSX.Element;

/** Campus photo card with overlay title + orange pill CTA (.campus-card). */
export interface CampusCardProps {
  image: string;
  title: string;
  /** Button label, default "Explore more" */
  cta?: string;
  href?: string;
  /** Image height in px, default 320 */
  height?: number;
}
export declare function CampusCard(props: CampusCardProps): JSX.Element;

/** Faculty profile card: round photo overhanging cream card with 0.5px orange border. */
export interface FacultyCardProps {
  image: string;
  name: string;
  /** Designation, e.g. "Professor, Division of Yoga & Life Sciences" */
  title: string;
  href?: string;
}
export declare function FacultyCard(props: FacultyCardProps): JSX.Element;

/** Why-S-VYASA feature box: PNG spot icon over label, orange-glow shadow. */
export interface FeatureBoxProps {
  /** PNG icon path, e.g. assets/icons/home-why-icon-1.png */
  icon: string;
  label: string;
  /** Staggered column offset (.home-why-box-m-t) */
  raised?: boolean;
}
export declare function FeatureBox(props: FeatureBoxProps): JSX.Element;

/** News & Events item (.home-news-box): 184px image + 3px-orange-bar caption. */
export interface NewsCardProps {
  image?: string;
  /** Date/label rendered in orange within the caption */
  date?: string;
  href?: string;
  /** Set true when used on white background (yoga-news variant) */
  onLight?: boolean;
  children?: React.ReactNode;
}
export declare function NewsCard(props: NewsCardProps): JSX.Element;

/**
 * Section heading pattern: uppercase eyebrow (.home-head) + 400-weight statement.
 * @startingPoint section="Components" subtitle="Eyebrow + statement headline pattern" viewport="700x200"
 */
export interface SectionHeadingProps {
  /** Uppercase label, e.g. "PROGRAMS", "LIFE @S-VYASA" */
  eyebrow?: string;
  /** md = 34px, lg = 60px (full-size section statement) */
  size?: 'md' | 'lg';
  /** White headline for dark sections */
  inverse?: boolean;
  /** Orange eyebrow (used on dark/News sections) */
  accentEyebrow?: boolean;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export declare function SectionHeading(props: SectionHeadingProps): JSX.Element;

/** Counting stat box, e.g. 120+ Degree Programs (.home-stats-box). */
export interface StatBoxProps {
  /** Final number counted up to */
  value: number;
  /** Inserted between number and plus, e.g. "k" for 10k+ */
  suffix?: string;
  label: string;
  /** Right divider line between siblings */
  divider?: boolean;
}
export declare function StatBox(props: StatBoxProps): JSX.Element;

/** Two-tier site header: indigo utility bar + white logo bar with main nav and CONTACT US pill. */
export interface NavLink {
  label: string;
  href?: string;
}
export interface SiteHeaderProps {
  /** Logo URL — the colour mark, assets/Logos/svyasa-logo.svg. Without it the name is set in plain type. */
  logo?: string;
  logoHref?: string;
  /** Small white links in the indigo utility bar (strings or {label, href}). */
  utilityLinks?: Array<string | NavLink>;
  /** Main 14px/500 nav items next to the logo. */
  navItems?: Array<string | NavLink>;
  /** Label of the current nav item (shown in orange). */
  active?: string;
  /** Orange pill CTA at the end of the nav; '' hides it. Default "CONTACT US". */
  ctaLabel?: string;
  ctaHref?: string;
  /** Called instead of following the href when set. */
  onNavigate?: (item: NavLink) => void;
}
export declare function SiteHeader(props: SiteHeaderProps): JSX.Element;

/** Indigo site footer: About column with white logo, link columns, social icons, legal row. */
export interface FooterColumn {
  title: string;
  links: Array<string | { label: string; href: string }>;
}
export interface SiteFooterProps {
  /** White single-ink logo URL — assets/Logos/svyasa-logo-white.svg. */
  logo?: string;
  /** About paragraph (justified, 14/22). */
  about?: string;
  /** Link columns after the About column. Default: Global City Campus, Prashanti Campus, Quick Links. */
  columns?: FooterColumn[];
  /** Font Awesome brand icon names without the fa- prefix, shown under the last column. */
  social?: string[];
  copyright?: string;
  legal?: string;
}
export declare function SiteFooter(props: SiteFooterProps): JSX.Element;

/** Photo-background call-to-action band (20px radius, white heading, pill CTAs) that sits above the footer. */
export interface CtaBandProps {
  /** Background photo URL — assets/Images/footer-cta-bg.webp. Without it the band is indigo. */
  image?: string;
  /** 31px white heading. Default "Be a part of S-VYASA". */
  heading?: string;
  /** The CTAs — Button elements. */
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export declare function CtaBand(props: CtaBandProps): JSX.Element;

/** Ribbon tab button: hangs from the top edge of the hero, or sits on a fixed bottom edge (red Apply / Fee). */
export interface RibbonButtonProps {
  /** one = orange, two = indigo, alert = red #da2032 (darkens on hover). */
  variant?: 'one' | 'two' | 'alert';
  /** top = hangs from the top edge (corners 0 0 5px 5px); bottom = rests on the bottom edge (5px 5px 0 0). */
  edge?: 'top' | 'bottom';
  href?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export declare function RibbonButton(props: RibbonButtonProps): JSX.Element;

/** Uppercase program-level tabs (orange underline on the active one) over a wrap of pill program links. */
export interface ProgramLink {
  label: string;
  href: string;
}
export interface ProgramTabsProps {
  /** Tab name → its programs. Default: the site's UNDERGRADUATE / POSTGRADUATE / Ph.D / Certificate Course lists. */
  programs?: Record<string, Array<string | ProgramLink>>;
  /** Tab open at first. Default: the first key. */
  defaultTab?: string;
  /** Called instead of following the link when set. */
  onSelect?: (program: ProgramLink, tab: string) => void;
}
export declare function ProgramTabs(props: ProgramTabsProps): JSX.Element;
