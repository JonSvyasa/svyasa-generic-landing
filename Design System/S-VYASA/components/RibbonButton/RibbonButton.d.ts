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
