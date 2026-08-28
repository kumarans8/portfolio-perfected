import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";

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
    flip: false,
  },
  {
    n: "02",
    year: "2025",
    title: "Animal Detector — IoT",
    role: "System design",
    summary:
      "Motion, camera and PIR sensor fusion that flags animal intrusion across farmland, forest edges and residential plots, triggering on-site alarms and mobile alerts within seconds of detection.",
    stack: ["IoT", "Sensor Fusion", "Python", "Alerts"],
    flip: true,
  },
  {
    n: "03",
    year: "2024",
    title: "Heat & Sun Risk Checker",
    role: "Prototype",
    summary:
      "Environmental monitor reading temperature and sunlight intensity to warn of heat exposure and dehydration risk — built for healthcare wards, field agriculture and outdoor workplaces.",
    stack: ["Sensors", "Monitoring", "Data Logging"],
    flip: false,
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
    current: true,
  },
  {
    period: "Feb 2024 — Mar 2024",
    role: "Artificial Intelligence Intern",
    org: "Emglitz Technologies",
    note: "Applied ML fundamentals and model evaluation workflows.",
    current: false,
  },
  {
    period: "2023 — Present",
    role: "B.Tech, Artificial Intelligence & Data Science",
    org: "V.S.B College of Engineering Technical Campus, Coimbatore",
    note: "CGPA 7.9",
    current: true,
  },
  {
    period: "2022 — 2023",
    role: "Higher Secondary Certificate",
    org: "Geetha Matriculation Hr. Sec. School, Thoothukudi",
    note: "82%",
    current: false,
  },
];

function Portfolio() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        <Hero />
        <Marquee />
        <About />
        <Work />
        <CapabilitiesExperience />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 md:px-12">
        <a href="#top" className="rule-label text-foreground">
          TK.S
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
          className="rule-label border-2 border-accent px-3 py-2 text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          Available
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="border-b-2 border-accent">
      <div className="mx-auto flex w-full max-w-7xl flex-col justify-center px-6 py-20 md:px-12 md:py-28">
        <span className="rule-label mb-6 block">AI &amp; Data Science Engineer</span>

        <h1 className="text-[clamp(2.75rem,10vw,9rem)] leading-[0.9] text-foreground">
          Thanga
          <br />
          Kumaran <span className="text-accent">S</span>
        </h1>

        <div className="mt-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <p className="max-w-xl text-xl leading-relaxed text-foreground/80 md:text-2xl">
            I build detection and monitoring systems that turn raw sensor data into
            decisions people can act on — accident response, intrusion alerts and
            environmental risk, wired end to end from hardware to readout.
          </p>
          <div className="flex items-center gap-6">
            <dl className="grid grid-cols-2 gap-6 text-sm">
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
            <a
              href="#work"
              aria-label="Scroll to selected work"
              className="flex size-12 shrink-0 items-center justify-center border border-accent text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <ArrowDown className="size-5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="inline-flex items-center gap-2 bg-accent px-6 py-3 text-sm font-semibold uppercase tracking-widest text-accent-foreground transition-colors hover:bg-foreground hover:text-background"
          >
            Selected work
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
          <a
            href="mailto:kumaran.s42813@gmail.com"
            className="inline-flex items-center gap-2 border border-border px-6 py-3 text-sm font-semibold uppercase tracking-widest transition-colors hover:border-accent hover:text-accent"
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
    <div className="flex overflow-hidden border-b-2 border-background bg-accent py-4 text-accent-foreground">
      {[0, 1].map((k) => (
        <div key={k} className="marquee-track" aria-hidden={k === 1}>
          {marquee.map((m) => (
            <span
              key={m}
              className="whitespace-nowrap font-display text-2xl uppercase tracking-tight"
            >
              {m} <span className="mx-3 text-accent-foreground/50">•</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

function About() {
  return (
    <section id="about" className="border-b-2 border-accent bg-secondary">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 px-6 py-24 md:grid-cols-2 md:px-12">
        <div>
          <p className="rule-label mb-4">01 / Profile</p>
          <h2 className="text-4xl leading-tight md:text-5xl">
            The Core
            <br />
            <span className="text-accent">Philosophy</span>
          </h2>
          <p className="mt-8 text-lg leading-relaxed">
            I work at the practical end of AI — sensors, data pipelines and alerting logic
            that hold up outside a lab.
          </p>
          <p className="mt-6 text-lg leading-relaxed text-foreground/70">
            Currently completing a B.Tech in Artificial Intelligence &amp; Data Science, with
            internship experience in analytics and applied AI. I prefer projects with a
            physical consequence: something that fires an alarm, sends a location, or stops a
            problem before it grows. Comfortable moving between Python, Java and SQL, and
            equally comfortable with a breadboard.
          </p>
        </div>
        <div className="relative aspect-square overflow-hidden border-2 border-accent bg-background">
          <div className="amber-glow absolute inset-0 opacity-30" aria-hidden="true" />
          <div className="diag-stripes absolute inset-0 opacity-40" aria-hidden="true" />
          <div className="absolute bottom-6 left-6">
            <span className="font-display text-xl uppercase">Est. 2023</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="border-b-2 border-accent">
      <div className="mx-auto w-full max-w-7xl px-6 py-24 md:px-12">
        <div className="mb-16 flex items-end justify-between">
          <div>
            <p className="rule-label mb-4">02 / Selected Work</p>
            <h2 className="text-4xl md:text-5xl">
              Selected
              <br />
              Work
            </h2>
          </div>
          <span className="font-display text-6xl text-accent opacity-20">03</span>
        </div>

        <ol className="grid grid-cols-1 gap-12">
          {projects.map((p) => (
            <li key={p.n} className="group border-t border-border pb-12 pt-12">
              <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
                <div className="md:col-span-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-display text-2xl text-accent">{p.n}</span>
                    <span className="rule-label">
                      {p.role} · {p.year}
                    </span>
                  </div>
                  <h3 className="mt-4 text-3xl uppercase transition-colors group-hover:text-accent">
                    {p.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-foreground/70">{p.summary}</p>
                  <ul className="mt-6 flex flex-wrap gap-3">
                    {p.stack.map((s) => (
                      <li
                        key={s}
                        className="border border-foreground/30 px-3 py-1 text-sm uppercase tracking-wider text-foreground/80"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="md:col-span-7">
                  <div className="aspect-video overflow-hidden border-2 border-accent/30 bg-secondary transition-all group-hover:border-accent">
                    <div
                      className={`diag-stripes size-full ${p.flip ? "-scale-x-100" : ""}`}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function CapabilitiesExperience() {
  return (
    <section id="capabilities" className="border-b-2 border-accent bg-secondary">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-24 px-6 py-24 md:px-12 lg:grid-cols-2">
        <div>
          <p className="rule-label mb-4">03 / Capabilities</p>
          <h2 className="mb-12 text-4xl">Capabilities</h2>
          <div className="grid grid-cols-1 gap-px border border-accent/20 bg-accent/20 sm:grid-cols-2">
            {capabilities.map((g, gi) => (
              <div key={g.label} className="bg-background p-8">
                <h3 className="font-display text-lg text-accent">
                  {String(gi + 1).padStart(2, "0")}
                </h3>
                <p className="rule-label mt-2 text-foreground/60">{g.label}</p>
                <ul className="mt-4 space-y-1 font-semibold">
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs uppercase tracking-[0.2em] text-foreground/50">
            Languages — English (professional), Tamil (native)
          </p>
        </div>

        <div id="experience">
          <p className="rule-label mb-4">04 / Experience</p>
          <h2 className="mb-12 text-4xl">Timeline</h2>
          <ol className="space-y-8">
            {timeline.map((t) => (
              <li
                key={t.period}
                className={`relative border-l-2 pl-8 ${t.current ? "border-accent" : "border-foreground/20"}`}
              >
                <div
                  className={`absolute -left-[9px] top-0 size-4 ${t.current ? "bg-accent" : "bg-foreground/20"}`}
                  aria-hidden="true"
                />
                <span className={`text-sm font-semibold ${t.current ? "text-accent" : "text-foreground/40"}`}>
                  {t.period}
                </span>
                <p className="mt-1 text-xl font-bold">{t.role}</p>
                <p className="text-sm text-foreground/60">{t.org}</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-foreground/50">{t.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact">
      <div className="mx-auto w-full max-w-7xl px-6 py-24 md:px-12">
        <div className="bg-accent p-12 text-center text-accent-foreground md:p-24">
          <p className="rule-label mb-4 text-accent-foreground/70">05 / Contact</p>
          <h2 className="text-4xl md:text-7xl">Start a Project</h2>
          <a
            href="mailto:kumaran.s42813@gmail.com"
            className="mt-8 inline-block border-b-4 border-accent-foreground text-2xl font-bold transition-opacity hover:opacity-70 md:text-4xl"
          >
            kumaran.s42813@gmail.com
          </a>
        </div>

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
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 text-sm md:flex-row md:px-12">
        <div className="font-display text-xl uppercase">TK.S</div>
        <div className="flex gap-8 uppercase tracking-widest text-muted-foreground">
          <a href="https://github.com/kumarans8" target="_blank" rel="noreferrer" className="link-underline hover:text-accent">
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/kumaran-s-8b96a7326"
            target="_blank"
            rel="noreferrer"
            className="link-underline hover:text-accent"
          >
            LinkedIn
          </a>
        </div>
        <div className="text-foreground/40">
          © {new Date().getFullYear()} Thanga Kumaran S. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
