import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight } from "lucide-react";

import { courses, services, supportPrograms } from "../components/academy/data";
import labImage from "../assets/trizen-academy-lab.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Trizen Academy | Learn by building" },
      {
        name: "description",
        content:
          "Practical technology learning, academic project guidance and institutional programs at Trizen Academy.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200/80 bg-slate-50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-5 py-3 sm:px-8">
          <a href="#" className="flex items-center" aria-label="Trizen Academy home">
            <img
              src="/trizen-logo.png"
              alt="Trizen Academy"
              width={140}
              height={32}
              className="h-7 w-auto sm:h-8"
            />
          </a>

          <nav
            aria-label="Main navigation"
            className="order-3 flex w-full items-center gap-6 overflow-x-auto pt-3 md:order-none md:w-auto md:gap-8 md:pt-0"
          >
            <a
              className="shrink-0 text-sm font-medium text-slate-600 transition hover:text-indigo-700"
              href="#programs"
            >
              Programs
            </a>
            <a
              className="shrink-0 text-sm font-medium text-slate-600 transition hover:text-indigo-700"
              href="#courses"
            >
              Courses
            </a>
            <a
              className="shrink-0 text-sm font-medium text-slate-600 transition hover:text-indigo-700"
              href="#support"
            >
              Project support
            </a>
            <a
              className="shrink-0 text-sm font-medium text-slate-600 transition hover:text-indigo-700"
              href="#about"
            >
              About
            </a>
          </nav>

          <a
            href="#contact"
            className="rounded-full bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Let&apos;s talk
          </a>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1fr_1.02fr] lg:gap-16 lg:py-24">
        <div className="max-w-xl">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-indigo-800">
            <span className="size-2 rounded-full bg-indigo-600" />
            Learn it. Build it. Grow.
          </p>
          <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
            Turn your
            <span className="block text-indigo-700">curiosity</span>
            into capability.
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-8 text-slate-600">
            Practical technology learning and project guidance for students ready to make their next
            idea real.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#courses"
              className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Explore learning paths
              <ArrowRight aria-hidden="true" size={17} />
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 px-3 py-3 text-sm font-semibold text-slate-700 transition hover:text-indigo-700"
            >
              Discover Trizen
              <ArrowDown aria-hidden="true" size={16} />
            </a>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-slate-200 pt-6 text-sm text-slate-600">
            <span>Hands-on learning</span>
            <span>Mentor-guided projects</span>
            <span>For students &amp; colleges</span>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-5 -top-5 size-28 rounded-full bg-indigo-200/60 blur-2xl sm:-left-8 sm:-top-8 sm:size-40" />
          <img
            src={labImage}
            alt="Students collaborating on a robotics project in a learning lab"
            className="relative aspect-[1.18] w-full rounded-[2rem] object-cover object-center shadow-xl shadow-slate-900/10 sm:aspect-[1.25]"
          />
          <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-lg backdrop-blur sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-xs sm:p-5">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-indigo-700">
              Learning by doing
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              Build real skills through thoughtful guidance, practice and projects that matter.
            </p>
          </div>
        </div>
      </section>

      <section id="programs" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-700">
                What we do
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                A place to learn and move forward.
              </h2>
            </div>
            <p className="max-w-md leading-7 text-slate-600">
              Choose a learning path, get support for your academic work, or create a program for
              your institution.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {services.map(({ title, icon: Icon, description, linkLabel }) => (
              <article
                key={title}
                className="rounded-3xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg hover:shadow-slate-900/5 sm:p-7"
              >
                <span className="flex size-12 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700">
                  <Icon aria-hidden="true" size={23} />
                </span>
                <h3 className="mt-6 text-xl font-semibold text-slate-950">{title}</h3>
                <p className="mt-3 min-h-14 leading-7 text-slate-600">{description}</p>
                <a
                  href={title === "Trizen Learning" ? "#courses" : "#support"}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 hover:text-indigo-800"
                >
                  {linkLabel}
                  <ArrowRight aria-hidden="true" size={16} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="courses" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="mb-9">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-700">
            Learning paths
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Start with what inspires you.
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {courses.map(({ title, icon: Icon, summary }) => (
            <article
              key={title}
              className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-7"
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-800">
                <Icon aria-hidden="true" size={23} />
              </span>
              <h3 className="mt-5 text-xl font-semibold text-slate-950">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{summary}</p>
              <a
                href="#contact"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 hover:text-indigo-800"
              >
                Ask about this course
                <ArrowRight aria-hidden="true" size={16} />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="support" className="bg-slate-950 py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-300">
              More ways to grow
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Your next step, supported.
            </h2>
            <p className="mt-5 max-w-md leading-7 text-slate-300">
              From a first idea to a finished presentation, get focused guidance at each stage of
              your journey.
            </p>
            <a
              href="#contact"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-indigo-100"
            >
              Find your next step
              <ArrowRight aria-hidden="true" size={16} />
            </a>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {supportPrograms.map(({ title, icon: Icon, description }) => (
              <article
                key={title}
                className="rounded-2xl border border-white/10 bg-white/[0.06] p-5"
              >
                <div className="flex items-center gap-3">
                  <Icon aria-hidden="true" className="shrink-0 text-indigo-300" size={21} />
                  <h3 className="font-semibold">{title}</h3>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-300">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-8 rounded-[2rem] bg-indigo-50 p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:p-14">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-800">
              About Trizen Academy
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Grow your skills with purpose.
            </h2>
            <p className="mt-4 leading-7 text-slate-700">
              We bring technical concepts closer to practice through clear learning, thoughtful
              mentorship and projects that help you understand how things work.
            </p>
          </div>
          <a
            id="contact"
            href="mailto:academy@trizenventures.com"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Contact the academy
            <ArrowRight aria-hidden="true" size={17} />
          </a>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span className="font-semibold tracking-wide text-slate-800">TRIZEN ACADEMY</span>
          <span>Learn by building. Grow with guidance.</span>
        </div>
      </footer>
    </main>
  );
}
