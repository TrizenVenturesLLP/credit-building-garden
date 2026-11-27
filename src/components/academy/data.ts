import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Blocks,
  BookOpenCheck,
  BrainCircuit,
  Building2,
  Code2,
  FlaskConical,
  GraduationCap,
  Handshake,
  Lightbulb,
  Presentation,
  Rocket,
} from "lucide-react";

export type AcademyPath =
  | "/"
  | "/about"
  | "/courses"
  | "/courses/applied-ai"
  | "/courses/full-stack-development"
  | "/courses/data-analytics"
  | "/academic-projects"
  | "/research"
  | "/internships"
  | "/workshops"
  | "/institutional-programs"
  | "/student-showcase"
  | "/contact";

export const mainNavigation: { label: string; to: AcademyPath }[] = [
  { label: "Courses", to: "/courses" },
  { label: "Projects & research", to: "/academic-projects" },
  { label: "For institutions", to: "/institutional-programs" },
  { label: "About", to: "/about" },
];

export const footerNavigation: { label: string; to: AcademyPath }[] = [
  { label: "About Trizen Academy", to: "/about" },
  { label: "All courses", to: "/courses" },
  { label: "Academic projects", to: "/academic-projects" },
  { label: "Research guidance", to: "/research" },
  { label: "Internships", to: "/internships" },
  { label: "Workshops", to: "/workshops" },
  { label: "Institutional programs", to: "/institutional-programs" },
  { label: "Student showcase", to: "/student-showcase" },
  { label: "Contact", to: "/contact" },
];

export type Course = {
  title: string;
  shortTitle: string;
  to: AcademyPath;
  icon: LucideIcon;
  summary: string;
  who: string;
  themes: string[];
  project: string;
};

export const courses: Course[] = [
  {
    title: "Applied AI & Generative AI",
    shortTitle: "Applied AI",
    to: "/courses/applied-ai",
    icon: BrainCircuit,
    summary: "Explore how AI systems are designed, evaluated and applied to useful, real-world problems.",
    who: "Students and graduates who want to understand AI concepts and build practical applications.",
    themes: ["AI and machine-learning foundations", "Generative AI concepts", "Prompt design and evaluation", "Building responsible AI-powered applications"],
    project: "A guided AI application shaped around a practical problem and a documented evaluation process.",
  },
  {
    title: "Full-Stack Development",
    shortTitle: "Full-Stack",
    to: "/courses/full-stack-development",
    icon: Code2,
    summary: "Connect interface design, application logic and data into complete web experiences.",
    who: "Learners interested in building and understanding modern web applications from end to end.",
    themes: ["Web fundamentals and interface development", "Reusable application components", "APIs and server-side concepts", "Data modelling, testing and deployment"],
    project: "A complete web application developed in stages, with implementation notes and a final walkthrough.",
  },
  {
    title: "Data Analytics & Data Science",
    shortTitle: "Data Analytics",
    to: "/courses/data-analytics",
    icon: BarChart3,
    summary: "Turn structured data into clear analysis, visual explanations and informed decisions.",
    who: "Students and graduates who want to work confidently with data and analytical methods.",
    themes: ["Data preparation and exploratory analysis", "SQL and Python for working with data", "Statistics and visual storytelling", "Introductory predictive modelling"],
    project: "An end-to-end analysis that explains its data, method, findings and limitations.",
  },
];

export type Service = {
  title: string;
  icon: LucideIcon;
  description: string;
  to: AcademyPath;
  linkLabel: string;
};

export const services: Service[] = [
  {
    title: "Trizen Learning",
    icon: GraduationCap,
    description: "Technical learning that brings core ideas closer to practical application.",
    to: "/courses",
    linkLabel: "Explore courses",
  },
  {
    title: "Projects & Research",
    icon: FlaskConical,
    description: "Guidance for academic projects, implementation, research methods and communication.",
    to: "/academic-projects",
    linkLabel: "Explore project support",
  },
  {
    title: "Institutional Programs",
    icon: Building2,
    description: "Workshops, training and student development initiatives shaped with colleges.",
    to: "/institutional-programs",
    linkLabel: "Discuss a partnership",
  },
];

export const supportPrograms: { title: string; icon: LucideIcon; to: AcademyPath; description: string }[] = [
  { title: "Academic projects", icon: Blocks, to: "/academic-projects", description: "Project planning, implementation and viva preparation." },
  { title: "Research guidance", icon: BookOpenCheck, to: "/research", description: "Methodology, literature review and clear documentation." },
  { title: "Internships", icon: Rocket, to: "/internships", description: "A structured way to connect learning with practical work." },
  { title: "Workshops", icon: Presentation, to: "/workshops", description: "Focused technical sessions for learners and institutions." },
  { title: "College partnerships", icon: Handshake, to: "/institutional-programs", description: "Programs designed around institutional learning needs." },
  { title: "Student ideas", icon: Lightbulb, to: "/student-showcase", description: "A space for reviewed student work and project stories." },
];

export const programOptions = [
  "Applied AI & Generative AI",
  "Full-Stack Development",
  "Data Analytics & Data Science",
  "Academic project mentorship",
  "Research guidance",
  "Internships",
  "Workshops",
  "Institutional programs",
  "Other",
];

export const educationLevels = ["BTech", "MTech", "MSc", "Other undergraduate", "Graduate", "Other"];

export const timelineOptions = ["Within one month", "Within three months", "Next semester", "Next academic year", "To be discussed"];