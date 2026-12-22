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
