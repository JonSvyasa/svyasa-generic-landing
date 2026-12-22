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
