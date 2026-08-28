import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Thanga Kumaran S — AI & Data Science Engineer" },
      {
        name: "description",
        content:
          "Portfolio of Thanga Kumaran S, AI & Data Science engineer in Coimbatore building IoT detection and monitoring systems with Python, Java and SQL.",
      },
      { property: "og:title", content: "Thanga Kumaran S — AI & Data Science Engineer" },
      {
        property: "og:description",
        content:
          "IoT detection systems, sensor data pipelines and alerting logic. Selected work, capabilities and experience.",
      },
    ],
  }),
  component: Portfolio,
});

const nav = [
  { href: "#work", label: "Work" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const marquee = [
  "Internet of Things",
  "Sensor Fusion",
  "Machine Learning",
  "Data Analytics",
  "Embedded Systems",
  "Real-time Alerting",
];

const projects = [
  {
    n: "01",
    year: "2025",
    title: "Road Accident Detection System",
    role: "Hardware + firmware",
    summary:
      "Collision-sensing unit fitted to a vehicle. On impact it resolves the crash coordinates and pushes them to emergency contacts and rescue services over GSM, cutting the gap between accident and response.",
    stack: ["GPS", "GSM", "Microcontrollers", "C"],
  },
  {
    n: "02",
    year: "2025",
    title: "Animal Detector — IoT",
    role: "System design",
    summary:
      "Motion, camera and PIR sensor fusion that flags animal intrusion across farmland, forest edges and residential plots, triggering on-site alarms and mobile alerts within seconds of detection.",
    stack: ["IoT", "Sensor Fusion", "Python", "Alerts"],
  },
  {
    n: "03",
    year: "2024",
    title: "Heat & Sun Risk Checker",
    role: "Prototype",
    summary:
      "Environmental monitor reading temperature and sunlight intensity to warn of heat exposure and dehydration risk — built for healthcare wards, field agriculture and outdoor workplaces.",
    stack: ["Sensors", "Monitoring", "Data Logging"],
  },
];

const capabilities = [
  { label: "Programming", items: ["Python", "Java", "SQL"] },
  { label: "Tools", items: ["GitHub", "VS Code"] },
  { label: "Domains", items: ["IoT & Sensors", "Data Analytics", "Machine Learning"] },
  {
    label: "Working style",
    items: ["Teamwork", "Problem Solving", "Time Management", "Adaptability"],
  },
];

const timeline = [
  {
    period: "Dec 2025 — Jan 2026",
    role: "Data Analytics Intern",
    org: "Vaeto Technologies",
    note: "Cleaning, querying and reporting on operational datasets.",
  },
  {
    period: "Feb 2024 — Mar 2024",
    role: "Artificial Intelligence Intern",
    org: "Emglitz Technologies",
    note: "Applied ML fundamentals and model evaluation workflows.",
  },
  {
    period: "2023 — Present",
    role: "B.Tech, Artificial Intelligence & Data Science",
    org: "V.S.B College of Engineering Technical Campus, Coimbatore",
    note: "CGPA 7.9",
  },
  {
    period: "2022 — 2023",
    role: "Higher Secondary Certificate",
    org: "Geetha Matriculation Hr. Sec. School, Thoothukudi",
    note: "82%",
  },
];

function Portfolio() {
  return (
    <div className="min-h-screen">
      <Header />

      <main>
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Capabilities />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="rule-label text-foreground">
          T. Kumaran
        </a>
        <nav className="hidden items-center gap-8 sm:flex" aria-label="Sections">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="link-underline text-sm text-muted-foreground hover:text-foreground">
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href="mailto:kumaran.s42813@gmail.com"
          className="rule-label border border-foreground px-3 py-2 text-foreground transition-colors hover:bg-foreground hover:text-background"
        >
          Available
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="grid-paper border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex items-center gap-3">
          <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
          <span className="rule-label">AI &amp; Data Science Engineer</span>
        </div>

        <h1 className="mt-8 text-[clamp(2.75rem,9vw,7rem)] leading-[0.95]">
          Thanga
          <br />
          Kumaran <span className="italic text-accent">S</span>
        </h1>

        <div className="mt-10 grid gap-8 border-t border-border pt-8 md:grid-cols-[1.4fr_1fr]">
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            I build detection and monitoring systems that turn raw sensor data into
            decisions people can act on — accident response, intrusion alerts and
            environmental risk, wired end to end from hardware to readout.
          </p>
          <dl className="grid grid-cols-2 gap-6 self-start font-mono text-sm">
            <div>
              <dt className="rule-label">Based in</dt>
              <dd className="mt-2 flex items-center gap-1.5">
                <MapPin className="size-3.5 text-accent" aria-hidden="true" />
                Coimbatore, IN
              </dd>
            </div>
            <div>
              <dt className="rule-label">Focus</dt>
              <dd className="mt-2">IoT · ML · Data</dd>
            </div>
          </dl>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="inline-flex items-center gap-2 border border-foreground bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-transparent hover:text-foreground"
          >
            Selected work
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
          <a
            href="mailto:kumaran.s42813@gmail.com"
            className="inline-flex items-center gap-2 border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-foreground"
          >
            <Mail className="size-4" aria-hidden="true" />
            kumaran.s42813@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  return (
    <div className="flex overflow-hidden border-b border-border bg-foreground py-3 text-background">
      {[0, 1].map((k) => (
        <div key={k} className="marquee-track" aria-hidden={k === 1}>
          {marquee.map((m) => (
            <span key={m} className="rule-label whitespace-nowrap text-background/80">
              {m}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="border-b border-border">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[12rem_1fr]">
        <div className="md:sticky md:top-24 md:self-start">
          <p className="rule-label">
            {index} / {title}
          </p>
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}

function About() {
  return (
    <Section id="about" index="01" title="Profile">
      <p className="max-w-3xl text-2xl leading-snug sm:text-3xl">
        I work at the practical end of AI — sensors, data pipelines and alerting logic
        that hold up outside a lab.
      </p>
      <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">
        Currently completing a B.Tech in Artificial Intelligence &amp; Data Science, with
        internship experience in analytics and applied AI. I prefer projects with a
        physical consequence: something that fires an alarm, sends a location, or stops a
        problem before it grows. Comfortable moving between Python, Java and SQL, and
        equally comfortable with a breadboard.
      </p>
    </Section>
  );
}

function Work() {
  return (
    <Section id="work" index="02" title="Selected work">
      <ol className="border-t border-border">
        {projects.map((p) => (
          <li key={p.n} className="group border-b border-border py-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h2 className="text-3xl sm:text-4xl">
                <span className="mr-4 font-mono text-sm align-middle text-accent">{p.n}</span>
                {p.title}
              </h2>
              <span className="rule-label">
                {p.role} · {p.year}
              </span>
            </div>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{p.summary}</p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-muted-foreground">
              {p.stack.map((s) => (
                <li key={s} className="before:mr-2 before:text-accent before:content-['—']">
                  {s}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Capabilities() {
  return (
    <Section id="capabilities" index="03" title="Capabilities">
      <div className="grid gap-px border border-border bg-border sm:grid-cols-2">
        {capabilities.map((g) => (
          <div key={g.label} className="bg-background p-6 sm:p-8">
            <h3 className="rule-label">{g.label}</h3>
            <ul className="mt-4 space-y-2 text-lg">
              {g.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-6 font-mono text-xs text-muted-foreground">
        Languages — English (professional), Tamil (native)
      </p>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" index="04" title="Experience">
      <ol className="border-t border-border">
        {timeline.map((t) => (
          <li
            key={t.period}
            className="grid gap-2 border-b border-border py-6 sm:grid-cols-[12rem_1fr] sm:gap-8"
          >
            <span className="rule-label pt-1">{t.period}</span>
            <div>
              <p className="text-xl">{t.role}</p>
              <p className="mt-1 text-sm text-muted-foreground">{t.org}</p>
              <p className="mt-2 font-mono text-xs text-muted-foreground">{t.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Contact() {
  return (
    <section id="contact" className="grid-paper border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <p className="rule-label">05 / Contact</p>
        <h2 className="mt-6 max-w-3xl text-[clamp(2rem,6vw,4.5rem)] leading-[1.02]">
          Open to graduate roles in{" "}
          <span className="italic text-accent">AI, data and embedded systems</span>.
        </h2>
        <div className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2">
          <ContactLink
            href="mailto:kumaran.s42813@gmail.com"
            icon={<Mail className="size-4" aria-hidden="true" />}
            label="Email"
            value="kumaran.s42813@gmail.com"
          />
          <ContactLink
            href="tel:+917558133707"
            icon={<Phone className="size-4" aria-hidden="true" />}
            label="Phone"
            value="+91 75581 33707"
          />
          <ContactLink
            href="https://github.com/kumarans8"
            icon={<Github className="size-4" aria-hidden="true" />}
            label="GitHub"
            value="github.com/kumarans8"
          />
          <ContactLink
            href="https://www.linkedin.com/in/kumaran-s-8b96a7326"
            icon={<Linkedin className="size-4" aria-hidden="true" />}
            label="LinkedIn"
            value="kumaran-s-8b96a7326"
          />
        </div>
      </div>
    </section>
  );
}

function ContactLink({
  href,
  icon,
  label,
  value,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="group flex items-center justify-between gap-4 bg-background p-6 transition-colors hover:bg-secondary sm:p-8"
    >
      <span>
        <span className="rule-label flex items-center gap-2">
          <span className="text-accent">{icon}</span>
          {label}
        </span>
        <span className="mt-2 block break-all text-lg">{value}</span>
      </span>
      <ArrowUpRight
        className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
        aria-hidden="true"
      />
    </a>
  );
}

function Footer() {
  return (
    <footer className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 font-mono text-xs text-muted-foreground sm:px-8">
      <p>© {new Date().getFullYear()} Thanga Kumaran S. All rights reserved.</p>
      <p>Coimbatore, Tamil Nadu, India</p>
    </footer>
  );
}
