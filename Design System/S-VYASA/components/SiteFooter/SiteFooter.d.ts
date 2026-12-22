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
