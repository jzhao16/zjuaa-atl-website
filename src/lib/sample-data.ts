import type { AlumniProfile } from "./types";

export const SAMPLE_PROFILES: AlumniProfile[] = [
  {
    uid: "sample-chen",
    displayName: "陈明 / Ming Chen",
    classYear: "2012",
    college: "计算机科学与技术学院",
    industry: "软件 / Software",
    city: "Atlanta, GA",
    linkedin: "",
    visible: true,
    updatedAt: "2026-12-01T00:00:00.000Z",
  },
  {
    uid: "sample-li",
    displayName: "李华 / Hua Li",
    classYear: "2015",
    college: "经济学院",
    industry: "金融 / Finance",
    city: "Alpharetta, GA",
    linkedin: "https://www.linkedin.com/in/example-hua-li",
    visible: true,
    updatedAt: "2026-12-01T00:00:00.000Z",
  },
  {
    uid: "sample-wang",
    displayName: "王芳 / Fang Wang",
    classYear: "2018",
    college: "医学院",
    industry: "医疗 / Healthcare",
    city: "Savannah, GA",
    linkedin: "",
    visible: true,
    updatedAt: "2026-12-01T00:00:00.000Z",
  },
];

export const SAMPLE_SIGN_IN_USER = {
  uid: "sample-self",
  displayName: "示例校友 / Sample Alumnus",
  email: "sample.alumnus@example.com",
  photoURL: null,
};
