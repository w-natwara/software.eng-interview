/**
 * Shared data types.
 * All content lives in plain TypeScript objects under src/data so it can be
 * edited without touching any component.
 */

export type IconKey =
  | "users"
  | "workflow"
  | "database"
  | "alert"
  | "shield";

/** A bullet that is either a confirmed fact or explicitly still pending. */
export interface NoteItem {
  text: string;
  /** "pending" = the document states this is not yet known / must be confirmed. */
  status?: "fact" | "pending" | "synthesis";
}

export interface NoteGroup {
  heading: string;
  /** Optional tone used to color the group (e.g. As-Is vs Future). */
  tone?: "default" | "future" | "warning";
  items: NoteItem[];
}

export interface TimelineStep {
  title: string;
  detail?: string;
  pending?: string;
}

export interface TimelineFlow {
  title: string;
  subtitle?: string;
  kind: "as-is" | "future";
  steps: TimelineStep[];
  footnote?: string;
}

export interface Phase {
  no: number;
  titleTh: string;
  titleEn: string;
  icon: IconKey;
  /** One-line highlight shown on the card header. */
  summary: string;
  groups: NoteGroup[];
  flows?: TimelineFlow[];
  artifacts: {
    available?: string[];
    request: string[];
  };
}

export interface CodedItem {
  code: string;
  text: string;
  label?: string;
}

export interface Photo {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface Interview {
  id: "INT-001" | "INT-002";
  slug: "int-001" | "int-002";
  shortTitle: string;
  interviewee: string;
  position: string;
  dateTh: string;
  dateRaw: string;
  time: string;
  place: { value: string; note?: string; pending?: boolean };
  team: { name: string; role: string }[];
  objectives: string[];
  focus: string;
  focusTags: string[];
  photo: Photo;
  phases: Phase[];
  synthesis: {
    statements: string[];
    assumptions: CodedItem[];
    questions: CodedItem[];
    fr: CodedItem[];
    nfr: CodedItem[];
  };
}
