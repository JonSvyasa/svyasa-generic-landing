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
