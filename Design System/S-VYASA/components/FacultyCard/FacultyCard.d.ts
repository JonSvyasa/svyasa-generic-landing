/** Faculty profile card: round photo overhanging cream card with 0.5px orange border. */
export interface FacultyCardProps {
  image: string;
  name: string;
  /** Designation, e.g. "Professor, Division of Yoga & Life Sciences" */
  title: string;
  href?: string;
}
export declare function FacultyCard(props: FacultyCardProps): JSX.Element;
