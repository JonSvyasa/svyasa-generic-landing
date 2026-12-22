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
