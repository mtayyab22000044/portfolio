import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { PortfolioSidebar } from "@/components/PortfolioSidebar";
import cvAsset from "@/assets/cv.pdf.asset.json";
import portraitAsset from "@/assets/tayyab-portrait.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Muhammad Tayyab — Mechatronics & Automation Engineer" },
      {
        name: "description",
        content:
          "Digital portfolio of Muhammad Tayyab, Mechatronics Engineer from Peshawar specialising in PLC automation, embedded systems and IoT monitoring.",
      },
      { property: "og:title", content: "Muhammad Tayyab — Mechatronics & Automation Engineer" },
      {
        property: "og:description",
        content:
          "Digital portfolio of Muhammad Tayyab, Mechatronics Engineer from Peshawar specialising in PLC automation, embedded systems and IoT monitoring.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

const WHATSAPP = "https://api.whatsapp.com/send?phone=923328711125";
const EMAIL = "mtayyab22000044@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/muhammad-tayyab-750193202/";

const skills = [
  {
    tier: "Core strengths",
    note: "Daily driver — production level",
    items: [
      "Siemens S7-1200 / TIA Portal",
      "Ladder Logic Programming",
      "HMI Interface Design",
      "ESP32 & Arduino Embedded C/C++",
      "VFD Motor Speed & Direction Control",
      "Solar Installation & Inverter Setup",
    ],
  },
  {
    tier: "Intermediate",
    note: "Comfortable, used across projects",
    items: ["SolidWorks 3D Modelling", "AutoCAD 2D Drafting", "Proteus & LogixPro Simulation"],
  },
  {
    tier: "Quick to adopt",
    note: "Working knowledge, ramping fast",
    items: ["Blynk & Real-Time IoT Dashboards", "Generative AI Tooling"],
  },
];

const projects = [
  {
    name: "VITALIS HANDHELD",
    kicker: "Final Year Project",
    summary:
      "A portable handheld acquisition device that reads live health parameters from sensor modules — pulse, temperature and signal quality — and logs them for continuous patient monitoring. Everything runs on-device, so a clinician gets a readable display without a laptop in the loop.",
    stack: ["Embedded C/C++", "Sensor Fusion", "Data Logging", "On-device Display"],
  },
  {
    name: "LUMEN SEQUENCER",
    kicker: "Siemens S7-1200 + HMI",
    summary:
      "Ladder-logic sequencing of 220V AC bulbs through AC/DC relay outputs, wrapped in an HMI where blinking patterns are tuned live. Operators change the effect from the panel — no re-download of the PLC program.",
    stack: ["Siemens S7-1200", "TIA Portal", "Ladder Logic", "HMI"],
  },
  {
    name: "TORQUE DIAL",
    kicker: "VFD Motor Control",
    summary:
      "An industrial motor-control rig with variable frequency drive control over both speed and direction. Built to demonstrate ramp profiles, direction interlocks and safe stopping behaviour on a real motor.",
    stack: ["VFD Parameterisation", "Industrial Wiring", "Motor Control Theory"],
  },
  {
    name: "EQUILIBRIA PLATE",
    kicker: "Fuzzy Logic Control",
    summary:
      "A ball-balancing plate that holds position using a fuzzy logic controller instead of a tuned PID. Real-time sensor feedback drives the tilt actuators, correcting disturbance within a second.",
    stack: ["Fuzzy Logic", "Real-Time Feedback", "Actuator Control"],
  },
  {
    name: "DISCRETE DRIVER",
    kicker: "Analogue Electronics",
    summary:
      "A DC motor driver built from discrete transistors rather than an off-the-shelf H-bridge module. Designed, simulated and then soldered — a ground-up look at how switching stages actually behave.",
    stack: ["Transistor Switching", "Circuit Design", "Proteus"],
  },
];

const certifications = [
  { title: "Industrial Automation Training", org: "KP-RETP", year: "2026" },
  { title: "Generative AI Course", org: "GIZ", year: "Jul – Oct 2026" },
  { title: "IoT System Development & Application", org: "NAVTTC", year: "Feb – May 2024" },
  { title: "Certificate of Participation", org: "Youth Robotech'25, UET Peshawar", year: "2025" },
  {
    title: "Summer School — Ethics & Leadership",
    org: "Islami Jamiat Talaba, Bara Gali",
    year: "2025",
  },
];

const achievements = [
  "1st Position — Truss Bridge Competition, Youth Robotech'25",
  "Technical Head — Youth Robotech'25, UET Peshawar",
  "Logistics Head — Innovation Cell Society, UET Peshawar",
  "Participant — Robo Fiesta 5.0, HITEC University Taxila",
];

function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <div className="mb-10 flex items-baseline gap-4">
      <span className="label-mono">{index}</span>
      <h2 className="text-3xl font-semibold sm:text-4xl">{children}</h2>
      <span className="hidden h-px flex-1 bg-border sm:block" />
    </div>
  );
}

function Portfolio() {
  return (
    <div className="min-h-screen bg-background">
      <PortfolioSidebar cvUrl={cvAsset.url} />

      <main className="lg:ml-[var(--sidebar-width)]">
        {/* HERO */}
        <header className="grid-paper relative overflow-hidden border-b border-border">
          <div className="mx-auto grid max-w-5xl gap-12 px-6 py-20 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="label-mono">PESHAWAR, PAKISTAN.</p>
              <h1 className="mt-6 text-5xl leading-[0.95] font-semibold text-ink sm:text-6xl">
                Muhammad
                <br />
                Tayyab
              </h1>
              <p className="mt-6 max-w-xl font-display text-lg text-foreground sm:text-xl">
                Mechatronics Engineer — PLC &amp; Industrial Automation, Embedded Systems, IoT
              </p>
              <p className="mt-6 max-w-xl border-l-2 border-primary pl-5 text-lg leading-relaxed text-muted-foreground">
                I make machines answer for themselves — sensors in, ladder logic through, motion
                out.
              </p>

              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center rounded-md bg-primary px-6 py-3 font-display text-sm tracking-wide text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  See the build log
                </a>
                <a
                  href={cvAsset.url}
                  download="Muhammad-Tayyab-CV.pdf"
                  className="inline-flex items-center rounded-md border border-border px-6 py-3 font-display text-sm tracking-wide text-foreground transition-colors hover:bg-secondary"
                >
                  Download CV
                </a>
              </div>
            </div>

            <div className="relative">
              <div
                className="absolute -inset-3 rounded-md border border-border"
                aria-hidden="true"
              />
              <img
                src={portraitAsset.url}
                alt="Front profile portrait of Muhammad Tayyab, mechatronics engineer"
                width={800}
                height={800}
                className="relative aspect-[4/5] w-full rounded-md object-cover object-top"
              />
            </div>
          </div>
        </header>

        {/* ABOUT */}
        <section id="about" className="mx-auto max-w-5xl scroll-mt-16 px-6 py-20">
          <Reveal>
            <SectionLabel index="01">About</SectionLabel>
          </Reveal>
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <Reveal>
              <div className="space-y-5 text-lg leading-relaxed text-foreground">
                <p>
                  I graduated in BS Mechatronics Engineering from the University of Engineering
                  &amp; Technology, Peshawar, finishing with a CGPA of 3.06 out of 4.00 — a first
                  division standing built on the control, power and embedded core of the degree
                  rather than on electives. Control Systems, Industrial Automation, Microprocessors
                  and Machine Design are where my strongest marks sit, and they are also the
                  subjects I kept returning to in the lab after hours.
                </p>
                <p>
                  Before that came FSc Pre-Engineering, cleared in the first division, which is
                  where the Physics-and-circuits habit started. Since then the learning has been
                  mostly hands-on: a Siemens S7-1200 on the bench, a VFD wired to a real motor, an
                  ESP32 streaming sensor data, and a solar array that had to actually produce power
                  on a rooftop in May.
                </p>
                <p>
                  I belong to Peshawar, Khyber Pakhtunkhwa, and most of my field work — solar
                  installation, automation training, university robotics — has happened here. I am
                  looking for an entry-level role in automation and control systems where the work
                  is physical and the feedback is immediate.
                </p>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="panel-card space-y-6 p-8">
                <div>
                  <p className="label-mono">Degree</p>
                  <p className="mt-2 font-display text-xl text-ink">BS Mechatronics Engineering</p>
                  <p className="text-sm text-muted-foreground">UET Peshawar — Graduated 2026</p>
                  <p className="mt-3 font-display text-3xl text-primary">3.06 / 4.00</p>
                  <p className="text-sm text-muted-foreground">CGPA — First Division</p>
                </div>
                <div className="rule-top pt-6">
                  <p className="label-mono">Intermediate</p>
                  <p className="mt-2 font-display text-xl text-ink">FSc Pre-Engineering</p>
                  <p className="text-sm text-muted-foreground">
                    BISE Peshawar — First Division (Physics, Mathematics, Chemistry)
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="scroll-mt-16 border-y border-border bg-card/40">
          <div className="mx-auto max-w-5xl px-6 py-20">
            <Reveal>
              <SectionLabel index="02">Skills</SectionLabel>
            </Reveal>
            <div className="grid gap-6 lg:grid-cols-3">
              {skills.map((group, i) => (
                <Reveal key={group.tier} delay={i * 100}>
                  <div className="panel-card h-full p-6">
                    <h3 className="font-display text-xl text-ink">{group.tier}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{group.note}</p>
                    <ul className="mt-6 space-y-3">
                      {group.items.map((item) => (
                        <li key={item} className="flex gap-3 text-foreground">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="mx-auto max-w-5xl scroll-mt-16 px-6 py-20">
          <Reveal>
            <SectionLabel index="03">Projects</SectionLabel>
          </Reveal>
          <div className="grid gap-6">
            {projects.map((project, i) => (
              <Reveal key={project.name} delay={i * 60}>
                <article className="panel-card grid gap-6 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr]">
                  <div>
                    <p className="label-mono">{project.kicker}</p>
                    <h3 className="mt-3 font-display text-2xl tracking-tight text-ink sm:text-3xl">
                      {project.name}
                    </h3>
                    <a
                      href={LINKEDIN}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-2 border-b border-primary pb-0.5 font-display text-sm text-primary"
                    >
                      Explore the project
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                  <div>
                    <p className="leading-relaxed text-foreground">{project.summary}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-border px-3 py-1 font-mono text-xs tracking-wide text-muted-foreground"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section id="workshops" className="scroll-mt-16 border-y border-border bg-card/40">
          <div className="mx-auto max-w-5xl px-6 py-20">
            <Reveal>
              <SectionLabel index="04">Workshops &amp; Certifications</SectionLabel>
            </Reveal>
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <Reveal>
                <ul className="divide-y divide-border">
                  {certifications.map((cert) => (
                    <li key={cert.title} className="flex flex-wrap justify-between gap-2 py-5">
                      <div>
                        <p className="font-display text-lg text-ink">{cert.title}</p>
                        <p className="text-sm text-muted-foreground">{cert.org}</p>
                      </div>
                      <span className="font-mono text-xs text-muted-foreground">{cert.year}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={120}>
                <div className="panel-card p-8">
                  <p className="label-mono">Achievements &amp; Leadership</p>
                  <ul className="mt-6 space-y-4">
                    {achievements.map((item) => (
                      <li key={item} className="flex gap-3 text-foreground">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="grid-paper scroll-mt-16">
          <div className="mx-auto max-w-5xl px-6 py-20">
            <Reveal>
              <SectionLabel index="05">Contact</SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <p className="max-w-2xl text-xl leading-relaxed text-foreground">
                Hiring for automation, controls or embedded work? The fastest route is WhatsApp —
                the CV covers the rest.
              </p>
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noreferrer"
                  className="panel-card p-6 transition-transform hover:-translate-y-1"
                >
                  <p className="label-mono">WhatsApp</p>
                  <p className="mt-3 font-display text-lg text-ink">+92 332 8711125</p>
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  className="panel-card p-6 transition-transform hover:-translate-y-1"
                >
                  <p className="label-mono">Email</p>
                  <p className="mt-3 font-display text-lg break-all text-ink">{EMAIL}</p>
                </a>
                <a
                  href={LINKEDIN}
                  target="_blank"
                  rel="noreferrer"
                  className="panel-card p-6 transition-transform hover:-translate-y-1"
                >
                  <p className="label-mono">LinkedIn</p>
                  <p className="mt-3 font-display text-lg text-ink">muhammad-tayyab</p>
                </a>
                <a
                  href={cvAsset.url}
                  download="Muhammad-Tayyab-CV.pdf"
                  className="rounded-md bg-primary p-6 text-primary-foreground transition-transform hover:-translate-y-1"
                >
                  <p className="font-mono text-xs tracking-[0.22em] uppercase opacity-80">
                    Curriculum Vitae
                  </p>
                  <p className="mt-3 font-display text-lg">Download my CV ↓</p>
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <footer className="border-t border-border">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-8">
            <p className="label-mono">Muhammad Tayyab — Mechatronics Engineer</p>
            <p className="label-mono">© 2567</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
