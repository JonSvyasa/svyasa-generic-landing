/** Why-S-VYASA feature box: PNG spot icon over label, orange-glow shadow. */
export interface FeatureBoxProps {
  /** PNG icon path, e.g. assets/icons/home-why-icon-1.png */
  icon: string;
  label: string;
  /** Staggered column offset (.home-why-box-m-t) */
  raised?: boolean;
}
export declare function FeatureBox(props: FeatureBoxProps): JSX.Element;
