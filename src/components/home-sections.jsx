import { motion } from "framer-motion";
import { useState } from "react";

const ROADMAP = [
  { year: "1.", title: "Design Intelligence", body: "AI-led analysis bridging creativity and computation." },
  { year: "2.", title: "Generative Concepts", body: "Multiple optioneering driven by site, climate, and brief." },
  { year: "3.", title: "Performance Engine", body: "Cost, daylight, energy and risk simulated before execution." },
  { year: "4.", title: "Automation Suite", body: "Tools that automate repetitive tasks so professionals create." },
];

const QA = [
  { q: "What is the DOS Formula?", a: "A structured, data-driven methodology that turns subjective design into measurable outcomes." },
  { q: "How does it reduce risk?", a: "By simulating cost, daylight, energy and building performance before execution." },
  { q: "Does it limit creativity?", a: "No — it expands it. We generate more options so clients focus on the best ones. It increases the time of conceptual stage in a design." },
  { q: "Can it work at any scale?", a: "Yes. From an interior fitout to a masterplan, the system scales with the brief." },
];

const COMPARE = [
  ["Decision Making", "Experience & intuition", "Data, algorithms & simulations"],
  ["Design Approach", "Subjective & designer-dependent", "Objective & performance-driven"],
  ["Design Options", "Limited (1–2)", "Many generated & tested"],
  ["Workflow", "Linear", "Iterative & optimized"],
  ["Evaluation", "Visual judgement", "Data-based (light, cost, efficiency)"],
  ["Accuracy", "Errors found late", "High — predictive analysis"],
  ["Risk", "High during execution", "Reduced by early simulation"],
  ["Cost Control", "Estimated after design", "Optimized during design"],
  ["Time", "Slower revisions", "Fast automated iterations"],
  ["Innovation", "Bound by exploration", "AI explores many possibilities"],
  ["Outcome", "Design-focused", "Performance + design optimized"],
];

export function HomeSections() {
  return (
    <>
      {/* DOS Studio — overlapping section */}
      <section className="relative z-10 -mt-2 rounded-t-[40px] sm:rounded-t-[80px] bg-foreground text-background py-24 sm:py-36 px-6 overflow-hidden noise">
        <div className="mx-auto max-w-7xl">
          <p className="uppercase text-xs tracking-[0.4em] text-background/85 font-semibold mb-6">01 — Studio</p>
          <h2 className="font-display text-huge">
            AI-assisted design<br />
            intelligence studio<br />
            <span className="text-background/40">powered by DOS.</span>
          </h2>

          <div className="mt-20 grid gap-8 md:grid-cols-2 items-start">
            <p className="text-lg sm:text-xl leading-relaxed text-background/80 max-w-xl">
              We blend architectural craft with computation. Every line, mass and material is questioned, measured and optimized — so design decisions are no longer guesses.
            </p>
            <div className="space-y-6">
              <p className="font-display uppercase text-xs tracking-[0.3em] text-background/60">Roadmap</p>
              {ROADMAP.map((r, i) => (
                <motion.div
                  key={r.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className="flex gap-5 border-t border-background/15 pt-5"
                >
                  <span className="font-display text-2xl w-20 shrink-0">{r.year}</span>
                  <div>
                    <h3 className="font-display text-xl">{r.title}</h3>
                    <p className="text-sm text-background/70 mt-1">{r.body}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DOS Formula */}
      <section className="relative z-20 -mt-10 rounded-t-[40px] sm:rounded-t-[80px] bg-background text-foreground py-24 sm:py-36 px-6">
        <div className="mx-auto max-w-7xl">
          <p className="uppercase text-xs tracking-[0.4em] text-foreground/90 font-semibold mb-6">02 — The Method</p>
          <h2 className="font-display text-huge">DOS-Design Optimization Score.</h2>
          <p className="mt-8 max-w-2xl text-lg text-foreground/70 leading-relaxed">
            Architecture, transformed from a subjective process into a structured, data-driven methodology — reducing risks, improving accuracy and elevating design quality. The bridge between creativity and computation.
          </p>

          <div className="mt-16 space-y-4">
            {QA.map((item) => (
              <FormulaCard key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="relative z-30 -mt-10 rounded-t-[40px] sm:rounded-t-[80px] bg-foreground text-background py-24 sm:py-36 px-6 overflow-hidden">
        <div className="mx-auto max-w-7xl">
          <p className="uppercase text-xs tracking-[0.4em] text-background/85 font-semibold mb-6">03 — Practice</p>
          <h2 className="font-display text-huge mb-16">What we do?</h2>

          <div className="grid gap-12 md:grid-cols-12 items-start">
            <div className="md:col-span-5 md:sticky md:top-32">
              <p className="text-lg sm:text-xl leading-relaxed text-background/80">
                Traditional architecture relies on experience and intuition. We combine design with artificial intelligence to make every decision <em className="not-italic font-display">measurable, comparable and optimized</em> — to reduce cost, improve efficiency and maximize returns.
              </p>
            </div>
            <div className="md:col-span-7 grid sm:grid-cols-2 gap-4">
              {[
                { t: "Measure", d: "Quantify daylight, energy, flow, cost.", img: "/measure.png" },
                { t: "Compare", d: "Stack option side by side, objectively.", img: "/compare.png" },
                { t: "Optimize", d: "Iterate to the best performing design.", img: "/optimize.png" },
                { t: "Decide", d: "Choose with data, not opinion.", img: "/decide.png" },
              ].map((c, i) => (
                <motion.div
                  key={c.t}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className="aspect-square border border-background/20 rounded-3xl overflow-hidden relative group cursor-pointer bg-zinc-950"
                >
                  {/* Background Image and Gradient Overlay */}
                  {c.img && (
                    <div className="absolute inset-0 z-0">
                      <img
                        src={c.img}
                        alt={c.t}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      {/* Premium gradient overlay for absolute readability */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/20 transition-opacity duration-500 group-hover:opacity-85" />
                    </div>
                  )}

                  {/* Content Overlay */}
                  <div className="relative z-10 h-full p-6 flex flex-col justify-between text-background">
                    <span className="font-display text-5xl opacity-80 group-hover:opacity-100 transition-opacity duration-300">0{i + 1}</span>
                    <div>
                      <h3 className="font-display text-2xl group-hover:translate-x-1 transition-transform duration-300">{c.t}</h3>
                      <p className="text-sm opacity-70 mt-2 group-hover:opacity-90 transition-opacity duration-300">{c.d}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="relative z-40 -mt-10 rounded-t-[40px] sm:rounded-t-[80px] bg-background text-foreground py-24 sm:py-36 px-6">
        <div className="mx-auto max-w-7xl">
          <p className="uppercase text-xs tracking-[0.4em] text-foreground/90 font-semibold mb-6">04 — Comparison</p>
          <h2 className="font-display text-huge">
            Tradition <span className="text-foreground/30">vs</span> Intelligence.
          </h2>

          <div className="mt-16 overflow-hidden rounded-3xl border border-foreground/15 font-normal">
            <div className="grid grid-cols-3 bg-foreground text-background uppercase text-xs sm:text-sm tracking-wider">
              <div className="p-4 sm:p-6 font-bold">Aspect</div>
              <div className="p-4 sm:p-6 border-l border-background/20 font-bold">Traditional</div>
              <div className="p-4 sm:p-6 border-l border-background/20 font-bold">AI-Driven</div>
            </div>
            {COMPARE.map(([a, t, ai], i) => (
              <motion.div
                key={a}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.04, duration: 0.4 }}
                className={`grid grid-cols-3 text-sm sm:text-base font-normal ${i % 2 ? "bg-secondary" : "bg-background"}`}
              >
                <div className="p-4 sm:p-6 font-bold text-foreground">{a}</div>
                <div className="p-4 sm:p-6 border-l border-foreground/10 text-foreground/90">{t}</div>
                <div className="p-4 sm:p-6 border-l border-foreground/10 font-bold text-foreground">{ai}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function FormulaCard({ q, a }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="group relative w-full overflow-hidden rounded-[2rem] border border-foreground/15 bg-secondary px-8 sm:px-16 py-8 sm:py-10 cursor-pointer min-h-[140px] sm:min-h-[170px] flex items-center justify-center text-center transition-all duration-500 hover:border-foreground/40 hover:shadow-2xl hover:shadow-foreground/10"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(circle_at_center,oklch(0.2_0_0/0.06),transparent_70%)]" />
      <div className="hidden md:flex w-full h-full items-center justify-center relative">
        <h3 className={`font-display text-2xl sm:text-3xl lg:text-4xl leading-tight transition-all duration-500 ${hover ? "blur-md opacity-10 scale-95" : ""}`}>
          {q}
        </h3>
        <motion.p
          initial={false}
          animate={{ opacity: hover ? 1 : 0, y: hover ? 0 : 12, scale: hover ? 1 : 0.97 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 flex items-center justify-center px-8 sm:px-16 text-lg sm:text-xl lg:text-2xl font-medium text-foreground text-center leading-snug"
        >
          {a}
        </motion.p>
      </div>
      <div className="md:hidden w-full text-center">
        <h3 className="font-display text-2xl">{q}</h3>
        <p className="mt-4 text-foreground/70 text-base">{a}</p>
      </div>
    </div>
  );
}
