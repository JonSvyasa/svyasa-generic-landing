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
