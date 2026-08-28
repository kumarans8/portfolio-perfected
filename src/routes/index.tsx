import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Github, Linkedin, Mail, Phone } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Thanga Kumaran S — AI & Data Science Engineer" },
      {
        name: "description",
        content:
          "Portfolio of Thanga Kumaran S, B.Tech AI & Data Science student building IoT and machine-learning systems in Python, Java and SQL.",
      },
      { property: "og:title", content: "Thanga Kumaran S — AI & Data Science Engineer" },
      {
        property: "og:description",
        content:
          "IoT, detection systems and data-driven software. Selected projects, skills and internships.",
      },
    ],
  }),
  component: Portfolio,
});

const projects = [
  {
    n: "01",
    title: "Road Accident Detection System",
    summary:
      "Sensor-driven system that detects vehicle collisions and instantly relays the crash location to emergency contacts and rescue services, shortening response time.",
    stack: ["GPS", "GSM", "Microcontrollers"],
  },
  {
    n: "02",
    title: "Animal Detector — IoT",
    summary:
      "Motion, camera and sensor fusion that flags animal intrusion on farms, forests and residential land, pushing real-time alerts to mobile and on-site alarms.",
    stack: ["IoT", "Sensors", "Real-time alerts"],
  },
  {
    n: "03",
    title: "Heat & Sun Risk Checker",
    summary:
      "Environmental monitor tracking temperature and sunlight intensity to warn of heat exposure and dehydration risk in healthcare, agriculture and workplaces.",
    stack: ["Sensors", "Monitoring", "Alerting"],
  },
];

const skills = [
  { label: "Programming", items: ["Python", "Java", "SQL"] },
  { label: "Developer Tools", items: ["GitHub", "VS Code"] },
  {
    label: "Strengths",
    items: ["Teamwork", "Problem Solving", "Time Management", "Adaptability"],
  },
];

const timeline = [
  {
    period: "Dec 2025 — Jan 2026",
    role: "Data Analytics Intern",
    org: "Vaeto Technologies",
  },
  {
    period: "Feb 2024 — Mar 2024",
    role: "Artificial Intelligence Intern",
    org: "Emglitz Technologies",
  },
  {
    period: "2023 — Present",
    role: "B.Tech, Artificial Intelligence & Data Science · CGPA 7.9",
    org: "V.S.B College of Engineering Technical Campus, Coimbatore",
  },
  {
    period: "2022 — 2023",
    role: "Higher Secondary Certificate · 82%",
    org: "Geetha Matriculation Hr. Sec. School, Thoothukudi",
  },
];

function Portfolio() {
  return (
    <main className="mx-auto w-full max-w-5xl px-5 pb-24 sm:px-8">
      {/* Hero */}
      <header className="flex min-h-[88vh] flex-col justify-center py-20">
        <p className="eyebrow">Coimbatore, India · Open to opportunities</p>
        <h1 className="mt-6 text-5xl leading-[1.05] sm:text-7xl">
          Thanga Kumaran S
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          AI &amp; Data Science engineering student building{" "}
          <span className="text-foreground">detection and monitoring systems</span> that
          turn sensor data into decisions people can act on.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="mailto:kumaran.s42813@gmail.com"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Mail className="size-4" aria-hidden="true" />
            Get in touch
          </a>
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
          >
            View work
          </a>
        </div>
      </header>

      {/* About */}
      <section className="border-t border-border py-16 sm:py-24" id="about">
        <div className="grid gap-8 sm:grid-cols-[9rem_1fr]">
          <p className="eyebrow pt-2">About</p>
          <p className="max-w-2xl text-xl leading-relaxed sm:text-2xl">
            I focus on the practical end of AI — sensors, data pipelines and alerting
            logic that hold up outside a lab. Strong foundation in programming, an eye
            for problem decomposition, and a habit of shipping projects end to end.
          </p>
        </div>
      </section>

      {/* Work */}
      <section className="border-t border-border py-16 sm:py-24" id="work">
        <div className="grid gap-10 sm:grid-cols-[9rem_1fr]">
          <p className="eyebrow pt-2">Selected work</p>
          <div className="space-y-5">
            {projects.map((p) => (
              <article key={p.n} className="surface-card p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-2xl sm:text-3xl">{p.title}</h2>
                  <span className="font-sans text-xs text-muted-foreground">{p.n}</span>
                </div>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                  {p.summary}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="border-t border-border py-16 sm:py-24" id="skills">
        <div className="grid gap-10 sm:grid-cols-[9rem_1fr]">
          <p className="eyebrow pt-2">Capabilities</p>
          <div className="grid gap-8 sm:grid-cols-3">
            {skills.map((g) => (
              <div key={g.label}>
                <h3 className="text-lg text-foreground">{g.label}</h3>
                <ul className="mt-3 space-y-1.5 text-muted-foreground">
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="border-t border-border py-16 sm:py-24" id="experience">
        <div className="grid gap-10 sm:grid-cols-[9rem_1fr]">
          <p className="eyebrow pt-2">Experience &amp; education</p>
          <ol className="space-y-8">
            {timeline.map((t) => (
              <li key={t.period} className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <span className="text-sm text-muted-foreground">{t.period}</span>
                <div>
                  <p className="text-foreground">{t.role}</p>
                  <p className="text-sm text-muted-foreground">{t.org}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <p className="mt-10 text-sm text-muted-foreground sm:ml-[9rem]">
          Languages — English (professional), Tamil (native)
        </p>
      </section>

      {/* Contact */}
      <section className="border-t border-border py-16 sm:py-24" id="contact">
        <h2 className="max-w-2xl text-4xl leading-tight sm:text-6xl">
          Looking for a developer who <span className="text-gradient">finishes what he starts</span>?
        </h2>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ContactLink
            href="mailto:kumaran.s42813@gmail.com"
            icon={<Mail className="size-4" aria-hidden="true" />}
            label="kumaran.s42813@gmail.com"
          />
          <ContactLink
            href="tel:+917558133707"
            icon={<Phone className="size-4" aria-hidden="true" />}
            label="+91 75581 33707"
          />
          <ContactLink
            href="https://github.com/kumarans8"
            icon={<Github className="size-4" aria-hidden="true" />}
            label="github.com/kumarans8"
          />
          <ContactLink
            href="https://www.linkedin.com/in/kumaran-s-8b96a7326"
            icon={<Linkedin className="size-4" aria-hidden="true" />}
            label="LinkedIn"
          />
        </div>
        <p className="mt-16 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Thanga Kumaran S
        </p>
      </section>
    </main>
  );
}

function ContactLink({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm text-foreground transition-colors hover:bg-secondary"
    >
      {icon}
      {label}
      <ArrowUpRight className="size-3.5 text-muted-foreground" aria-hidden="true" />
    </a>
  );
}
