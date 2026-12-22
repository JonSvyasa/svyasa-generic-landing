/** Counting stat box, e.g. 120+ Degree Programs (.home-stats-box). */
export interface StatBoxProps {
  /** Final number counted up to */
  value: number;
  /** Inserted between number and plus, e.g. "k" for 10k+ */
  suffix?: string;
  label: string;
  /** Right divider line between siblings */
  divider?: boolean;
}
export declare function StatBox(props: StatBoxProps): JSX.Element;
