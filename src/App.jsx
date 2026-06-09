import { useEffect, useState, useRef } from "react";
import { BrowserRouter, Routes, Route, useLocation, Link } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Pencil } from "lucide-react";

// Components
import { SiteHeader } from "./components/site-header";
import { SiteFooter } from "./components/site-footer";
import { HeroFrames } from "./components/hero-frames";
import { HomeSections } from "./components/home-sections";
import { JourneyRoadmap } from "./components/journey-roadmap";

// ScrollToTop Helper Component
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Meta tags controller Helper Component
function Meta({ title, description }) {
  useEffect(() => {
    if (title) {
      document.title = title;
    }
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.name = "description";
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", description);
    }
  }, [title, description]);
  return null;
}

// Pages
function IndexPage() {
  return (
    <>
      <Meta
        title="Regil Space — AI-Assisted Architectural Design"
        description="An AI-assisted design intelligence studio. Architectural Design, Detail and Interiors."
      />
      <HeroFrames />
      <HomeSections />
    </>
  );
}

const TIMELINE = [
  {
    year: "2023 – 2024",
    tag: "Passion-Led Beginning",
    short: "Basic design service consultant. Creativity led the way.",
    desc: "Started the journey driven by passion for architecture, focusing on creative design solutions using traditional methods — intuition-based design, manual workflows, and understanding client needs.",
  },
  {
    year: "2024 – 2025",
    tag: "Real-Time Project Hurdles",
    short: "Learning through experience. Challenges exposed the gaps.",
    desc: "Real-world projects revealed critical challenges — execution errors on site, client satisfaction challenges, design vs reality mismatch, multiple revisions & delays, and no measurable validation.",
  },
  {
    year: "End of 2025",
    tag: "Shift in Thinking",
    short: "Transition to AI-driven approach. Understanding design.",
    desc: "A mindset shift from intuition-based design to data-driven thinking. Exploration of AI in architecture, focus on analysis & prediction, and performance-based design.",
  },
  {
    year: "2026",
    tag: "Breakthrough System",
    short: "AI Design Intelligence System. Preventing problems.",
    desc: "A structured system developed to transform design into an intelligent, measurable process — compare design options, optimize cost, efficiency, performance, reduce risks before execution, and make data-driven decisions.",
  },
];

const FOUNDER_MESSAGE_TXT = `Every client deserves to see their space before a single brick is laid. Not a rough sketch. Not a mood board. A simulated, fully realised design — plans, elevations, and outcomes — delivered as a clear, professional report.

Early in my career, I struggled with the same frustrations many architects face — limited design options, instincts that couldn't be communicated, and site outcomes that only revealed themselves after decisions were already made. I knew there had to be a better way to bridge imagination and reality.

At Regil Space, we have built that bridge. Our simulation-first approach means design decisions are informed, confident, and grounded in the specific character of each site. We don't just design buildings — we give you the complete picture, so you can choose, refine, and move forward with certainty.

This is architecture the way it should always have been — transparent, purposeful, and entirely yours.`;

function TypingText({ text, delay = 15 }) {
  const [visibleText, setVisibleText] = useState("");

  useEffect(() => {
    let currentIndex = 0;
    const interval = window.setInterval(() => {
      currentIndex += 1;
      setVisibleText(text.slice(0, currentIndex));

      if (currentIndex >= text.length) {
        window.clearInterval(interval);
      }
    }, delay);

    return () => window.clearInterval(interval);
  }, [delay, text]);

  return (
    <span className="whitespace-pre-wrap leading-8">
      {visibleText}
      <span className="inline-block h-6 w-[1px] bg-background/80 align-middle animate-[blink_1.2s_steps(2,infinite)]" />
    </span>
  );
}

function FounderMessage() {
  return (
    <section className="relative bg-foreground text-background py-24 px-6 sm:px-10 overflow-hidden noise rounded-t-[40px] sm:rounded-t-[80px]">
      <div className="relative mx-auto max-w-6xl grid gap-10 lg:grid-cols-[360px_minmax(0,1fr)] lg:items-start">
        <div className="relative w-full aspect-[4/5]">
          {/* Glowing aura layers */}
          <div className="absolute -inset-8 rounded-[2rem] bg-white/[0.12] blur-xl pointer-events-none" />
          <div className="absolute -inset-16 rounded-[2.5rem] bg-white/[0.06] blur-[60px] pointer-events-none" />
          <div className="absolute -inset-28 rounded-[3rem] bg-white/[0.025] blur-[120px] pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, x: -40, scale: 0.98 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="relative h-full w-full overflow-hidden rounded-[2rem] border border-white/20 bg-zinc-950 shadow-[0_35px_80px_-45px_rgba(0,0,0,0.6)]"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05),transparent_70%)] rounded-[2rem]" />
            <div className="absolute inset-x-0 bottom-0 h-36 rounded-[2rem] bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.35),transparent_65%)] blur-3xl" />
            <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_70%_40%,rgba(255,255,255,0.15),transparent_45%)]" />
            <img src="/photo.webp" alt="Portrait of Ar. Regil" className="relative h-full w-full object-cover" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: "easeOut", delay: 0.1 }}
        >
          <p className="font-display uppercase text-xs tracking-[0.45em] text-background/60 mb-6">
            Founder&apos;s Message
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display leading-tight text-white mb-8">
            Architecture made smarter through clarity, data, and human insight.
          </h2>
          <div className="max-w-2xl text-base sm:text-lg leading-8 text-background/80">
            <p className="max-w-2xl text-base sm:text-lg leading-8 text-background/80">
              <TypingText text={FOUNDER_MESSAGE_TXT} />
            </p>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
            className="mt-10 text-xl text-background/70 font-medium"
          >
            — Ar. Regil
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

function AboutPage() {
  return (
    <>
      <Meta
        title="About — Regil's Space"
        description="The journey of Ar. Regil — from passion-led design to AI Design Intelligence."
      />
      <section className="pt-40 pb-16 px-6">
        <div className="mx-auto max-w-7xl">
          <p className="font-display uppercase text-xs tracking-[0.4em] text-foreground/60 mb-6">Concept Journey</p>
          <h1 className="font-display text-huge">From intuition<br />to intelligence.</h1>
        </div>
      </section>

      {/* Timeline Roadmap */}
      <section className="py-20 px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center mb-10"> 
          <p className="text-foreground/70 text-sm sm:text-base">
            Four chapters of growth. Hover &amp; scroll inside the track to travel each step — one more scroll past the last stop reveals the full map, then keep scrolling to continue down the page.
          </p>
        </div>
        <JourneyRoadmap data={TIMELINE} />
      </section>

      {/* Founder's message */}
      <FounderMessage />
    </>
  );
}

const SERVICES = [
  { t: "AI-Based Site Analysis", d: "Climate, context, regulation and risk — instantly understood." },
  { t: "Performance-Driven Design", d: "Daylight, energy, acoustics, flow — measured before execution." },
  { t: "Cost Optimization", d: "Material, structure and program tuned for value." },
  { t: "Design Comparison & Evaluation", d: "Multiple options ranked on real metrics." },
  { t: "Smart Design Solutions", d: "Generative tools augmenting the designer's intent." },
];

function ServicesPage() {
  const ref = useRef(null);
  const [showLoader, setShowLoader] = useState(true);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const titleX = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const fillPct = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const textBg = useTransform(
    fillPct,
    (v) => `linear-gradient(90deg, oklch(0.08 0 0) ${v}, oklch(0.85 0 0) ${v})`
  );

  useEffect(() => {
    const timer = window.setTimeout(() => setShowLoader(false), 3000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div ref={ref} className="relative pt-32 bg-background">
      <Meta
        title="Services — Regil's Space"
        description="AI-Based Site Analysis, Performance-Driven Design, Cost Optimization, Design Evaluation, Smart Design Solutions."
      />
      <AnimatePresence>
        {showLoader && (
          <motion.div
            key="services-loader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black text-white"
          >
            <motion.div
              initial={{ x: 0, y: 0, rotate: -20, opacity: 0 }}
              animate={{ x: "100vw", y: "-100vh", rotate: 10, opacity: [0, 1, 1] }}
              transition={{ duration: 3, ease: "linear" }}
              className="absolute left-0 bottom-0 pointer-events-none"
            >
              <Pencil className="h-16 w-16 text-white" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="relative flex flex-col items-center gap-8"
            >
              <div className="text-center px-4">
                <p
                  className="font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-[0.1em] text-white font-black leading-tight mb-4"
                  style={{ fontFamily: "Nevera, 'Inter Tight', system-ui, sans-serif" }}
                >
                  Architectural design
                  <br />
                  and
                  <br />
                  Interiors
                </p>
                <div className="mx-auto h-1 w-64 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ x: "-100%" }}
                    animate={{ x: ["-100%", "120%"] }}
                    transition={{ duration: 10, ease: "easeInOut", repeat: Infinity }}
                    className="h-full w-full rounded-full bg-white"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="hidden md:flex sticky top-0 z-0 h-screen items-center overflow-hidden pointer-events-none">
        <motion.h1
          style={{
            x: titleX,
            backgroundImage: textBg,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
          className="font-display whitespace-nowrap text-[clamp(8rem,30vw,28rem)] leading-none tracking-tighter"
        >
          SERVICE · SERVICE ·
        </motion.h1>
      </div>

      {/* Mobile heading */}
      <div className="md:hidden px-6 pb-8">
        <p className="font-display uppercase text-xs tracking-[0.4em] text-foreground/60 mb-4">Services</p>
        <h1 className="font-display text-5xl sm:text-6xl leading-[0.9] tracking-tight">What we offer.</h1>
      </div>

      <div className="relative z-10 md:-mt-[100vh]">
        <div className="mx-auto max-w-7xl px-6 py-12 md:py-20 flex flex-col items-center gap-8 md:gap-10">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.t}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.05 * i }}
              className="aspect-square sm:aspect-[4/3] md:aspect-square w-full max-w-lg rounded-3xl bg-foreground text-background p-8 sm:p-10 flex flex-col justify-between border border-foreground/20 relative overflow-hidden group"
            >
              <div className="absolute inset-0 z-0">
                <video
                  src={`/sr${i + 1}.mp4`}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/60 transition-opacity duration-500 group-hover:opacity-50" />
              </div>
              <span className="font-display text-6xl relative z-10">0{i + 1}</span>
              <div className="relative z-10">
                <h3 className="font-display text-3xl sm:text-4xl">{s.t}</h3>
                <p className="mt-3 text-background/70">{s.d}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PortfolioPage() {
  return (
    <>
      <Meta
        title="Portfolio — Regil's Space"
        description="Selected work — coming soon."
      />
      <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <p className="font-display uppercase text-xs tracking-[0.4em] text-foreground/60 mb-8">Our Portfolio</p>
        <h1 className="font-display text-huge">Coming<br />Soon.</h1>
        <p className="mt-8 max-w-md text-foreground/70">
          A curated selection of our architectural and AI-driven work is on its way.
        </p>
      </section>
    </>
  );
}

const CONTACT_ITEMS = [
  { label: "Email", value: "regilsspace@gmail.com", href: "mailto:regilsspace@gmail.com" },
  { label: "Phone", value: "+91 77088 87710", href: "tel:+917708887710" },
  { label: "Studio", value: "10 Antony Garden, Palakarai, Trichy", href: "https://maps.google.com/?q=10+Antony+Garden+Palakarai+Trichy" },
];

function ContactPage() {
  return (
    <>
      <Meta
        title="Contact — Regil's Space"
        description="Get in touch with Regil's Space — architectural design, detail & interiors."
      />
      <section className="min-h-screen pt-32 sm:pt-40 pb-20 sm:pb-32 px-5 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="font-display uppercase text-[10px] sm:text-xs tracking-[0.4em] text-foreground/60 mb-4 sm:mb-6">Contact</p>
          <h1 className="font-display text-6xl sm:text-7xl md:text-massive leading-[0.9]">Let's<br />build.</h1>
          <p className="mt-6 sm:mt-8 max-w-xl text-base sm:text-lg text-foreground/70">
            Let us know about the project. Site, brief, requirements — anything that helps us understand the scope of the work.
          </p>

          <div className="mt-12 sm:mt-20 grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CONTACT_ITEMS.map((it, i) => (
              <motion.a
                key={it.label}
                href={it.href}
                target={it.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="group block rounded-2xl sm:rounded-3xl border border-foreground/15 bg-secondary p-6 sm:p-8 hover:bg-foreground hover:text-background transition-colors duration-500"
              >
                <span className="font-display uppercase text-[10px] sm:text-xs tracking-[0.3em] opacity-60">{it.label}</span>
                <p className="mt-4 sm:mt-6 text-xl sm:text-2xl font-semibold break-words">{it.value}</p>
                <span className="mt-6 sm:mt-8 inline-flex items-center gap-2 text-sm">
                  Open <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </motion.a>
            ))}
          </div>

          <div className="mt-16 sm:mt-24 overflow-hidden rounded-2xl sm:rounded-3xl border border-foreground/15">
            <div className="bg-foreground text-background py-8 sm:py-16 px-5 sm:px-6 text-center">
              <p className="mt-3 sm:mt-4 font-display text-xl sm:text-3xl md:text-5xl leading-tight">Analyze · Design · Decide</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <SiteHeader />
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<IndexPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route
            path="*"
            element={
              <div className="flex min-h-screen items-center justify-center bg-background px-4">
                <div className="max-w-md text-center">
                  <h1 className="text-7xl font-bold text-foreground">404</h1>
                  <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    The page you're looking for doesn't exist or has been moved.
                  </p>
                  <div className="mt-6">
                    <Link
                      to="/"
                      className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                      Go home
                    </Link>
                  </div>
                </div>
              </div>
            }
          />
        </Routes>
      </main>
      <SiteFooter />
    </BrowserRouter>
  );
}
