export type Locale = "zh" | "en";

export type DataMode = "sample" | "emulator" | "firebase";

export type EventStatus =
  | "past"
  | "past_plan"
  | "needs_confirmation"
  | "proposed";

export type AlumniEvent = {
  id: string;
  date: string | null;
  end_date: string | null;
  date_precision: "day" | "year" | null;
  timeframe_zh: string | null;
  timeframe_en: string | null;
  title_zh: string;
  title_en: string;
  status: EventStatus;
  location: string | null;
  description_zh: string | null;
  description_en: string | null;
  partners: string[];
  photo: string | null;
};

export type EventsFile = {
  as_of: string;
  timezone: string;
  events: AlumniEvent[];
};

export type AlumniProfile = {
  uid: string;
  displayName: string;
  classYear: string;
  college: string;
  industry: string;
  city: string;
  linkedin: string;
  visible: boolean;
  updatedAt: string;
};

export type MembershipInquiry = {
  name: string;
  email: string;
  classYear: string;
  college: string;
  city: string;
  message: string;
  locale: Locale;
};

export type AuthUser = {
  uid: string;
  displayName: string;
  email: string | null;
  photoURL: string | null;
};
