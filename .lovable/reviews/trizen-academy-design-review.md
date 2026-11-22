# Trizen Academy — design review

## Approval checkpoint

The supplied brief asks for the sitemap, homepage wireframe, and design direction to be approved before full development. This document is that first review draft; no website pages, paid image assets, or backend have been built yet.

## Proposed position

**Trizen Academy — Bridging Education and Industry.** Present the academy as a practical learning partner for both students and colleges—not as a coaching centre or a project-only service.

## Sitemap

```text
Home /
├── About Us /about
├── Courses /courses
│   ├── Applied AI & Generative AI /courses/applied-ai
│   ├── Full-Stack Development /courses/full-stack-development
│   └── Data Analytics & Data Science /courses/data-analytics
├── Academic Projects /academic-projects
├── Research /research
├── Internships /internships
├── Workshops /workshops
├── Institutional Programs /institutional-programs
├── Student Showcase /student-showcase
└── Contact Us /contact
```

The main navigation groups Courses, Projects & Research, and Institutional Programs while keeping a clear “Enquire” action visible. Students and institutions get distinct enquiry routes and forms; course pages use one reusable detail-page structure.

## Homepage wireframe

```text
┌──────────────────────────────────────────────────────────────┐
│ TRIZEN ACADEMY   Programs  Projects  Institutions  About     │
│                                            [Enquire]          │
├──────────────────────────────────────────────────────────────┤
│ BRIDGING EDUCATION AND INDUSTRY.        Real students working│
│ Practical skills, guided projects,      together in a modern  │
│ and programs built with institutions.  technology lab         │
│ [Explore Programs] [Partner With Us]                           │
├──────────────────────────────────────────────────────────────┤
│ Academy introduction — learning connected to practical work  │
├──────────────────────────────────────────────────────────────┤
│ Three divisions: Trizen Learning | Projects & Research |     │
│ Institutional Programs                                        │
├──────────────────────────────────────────────────────────────┤
│ Featured courses: Applied AI | Full-Stack | Data Analytics    │
├──────────────────────────────────────────────────────────────┤
│ Academic projects + research mentorship                       │
├──────────────────────────────────────────────────────────────┤
│ Internships + practical learning                              │
├──────────────────────────────────────────────────────────────┤
│ Institutional partnerships — formats, outcomes, next step     │
├──────────────────────────────────────────────────────────────┤
│ Why Trizen Academy — practical, guided, institution-aware     │
├──────────────────────────────────────────────────────────────┤
│ Student project highlights + verified testimonials            │
├──────────────────────────────────────────────────────────────┤
│ Institutional collaborations (only confirmed proof)           │
├──────────────────────────────────────────────────────────────┤
│ Student enquiry                         Institution enquiry   │
├──────────────────────────────────────────────────────────────┤
│ Footer: programs, contact, social links, Trizen relationship  │
└──────────────────────────────────────────────────────────────┘
```

## Visual direction

- **Character:** precise, confident, welcoming, and institution-ready.
- **Palette:** deep navy for authority, vivid blue for action, white and cool light-grey surfaces, with a restrained aqua accent for practical-learning highlights.
- **Type:** a geometric display sans for headings paired with a highly readable sans for longer course and program details.
- **Photography:** documentary-style images of students collaborating in real labs, workshops, and project reviews; avoid generic stock poses and decorative illustrations.
- **Layout:** generous whitespace, clear section rhythm, crisp dividers, restrained motion, and compact course/program tiles. On mobile, keep the two audience journeys immediately visible.
- **Proof:** show only confirmed testimonials, institutional work, or outcomes; use no placement, publication, or recognition guarantees.

The content hierarchy and practical-learning emphasis take cues from institutional education sites such as [E&ICT Academy at IIT Roorkee](https://eict.iitr.ac.in/) and [E&ICT Academy at IIT Kanpur](https://www.eicta.iitk.ac.in/), while keeping Trizen Academy’s identity independent.

## Course and enquiry templates

Each course detail page will cover the overview, intended learners, skills, curriculum, duration, mode, practical projects, trainer details, enquiry-based fees, FAQs, and an enquiry action. Until confirmed prices, trainers, dates, and duration are supplied, these will remain enquiry-led rather than invented.

The student form will capture name, phone, email, college, education level, course/service, and message. The institutional form will capture institution, contact person, designation, phone, email, program, expected student count, timeline, and message.

## Recommended technology and ongoing care

The project already uses **React 19, TanStack Start, and Tailwind CSS 4**; keep that stack for the public website and its search-friendly pages. After design approval, **Lovable Cloud** is the recommended way to store enquiries and manage approved content. Keep this phase LMS-free, with course pages structured so an LMS can be connected later.

Ongoing care would include keeping course and institutional details current, reviewing enquiries, checking form delivery and spam, updating verified student work/testimonials, and monitoring analytics and search indexing. Email alerts need a sender setup; WhatsApp needs the correct business number; analytics and Search Console need their IDs/access. No analytics or email credentials were included in the brief.

## Not included in this approval draft

This is a written design review, not an editable Figma file. No Figma connector is available in this workspace, so a true Figma handoff remains unavailable here. The code build and image generation are intentionally held until this direction is approved; this also avoids spending today’s image-generation credits before the visual direction is confirmed.