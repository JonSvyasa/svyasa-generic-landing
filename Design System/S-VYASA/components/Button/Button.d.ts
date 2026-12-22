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
