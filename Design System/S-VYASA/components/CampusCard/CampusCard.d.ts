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
