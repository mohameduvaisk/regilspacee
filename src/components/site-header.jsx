import { NavLink, Link } from "react-router-dom";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Service" },
  { to: "/about", label: "About" },
  { to: "/portfolio", label: "Our Portfolio" },
  { to: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 60));

  const widthPct = useTransform(scrollY, [0, 120], ["100%", "78%"]);
  const topPx = useTransform(scrollY, [0, 120], [0, 18]);
  const radius = useTransform(scrollY, [0, 120], [0, 999]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        style={{ top: topPx }}
        className="fixed inset-x-0 z-[70] flex justify-center px-3 sm:px-4"
      >
        <motion.div
          style={{ width: widthPct, borderRadius: radius }}
          transition={{ type: "spring", stiffness: 220, damping: 28 }}
          className={`relative flex items-center justify-between gap-3 sm:gap-4 px-4 sm:px-6 lg:px-8 py-3 sm:py-4 lg:py-5 backdrop-blur-xl transition-colors duration-500 ${
            scrolled
              ? "bg-background/70 border border-foreground/15 shadow-[0_8px_30px_rgb(0_0_0/0.08)]"
              : "bg-transparent border border-transparent"
          }`}
        >
          <Link to="/" className="flex items-center gap-2 shrink-0" onClick={() => setOpen(false)}>
            <img src="/logo.png" alt="Regil's Space" className="h-10 sm:h-11 lg:h-12 w-auto object-contain" />
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                className={({ isActive }) =>
                  `group relative px-3 xl:px-4 py-2 text-sm font-bold uppercase tracking-wider transition-colors ${
                    isActive ? "text-foreground" : "text-foreground/80 hover:text-foreground"
                  }`
                }
              >
                <span className="relative z-10">{n.label}</span>
                <span className="absolute inset-x-3 bottom-1 h-px origin-left scale-x-0 bg-foreground transition-transform duration-300 group-hover:scale-x-100" />
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className="group relative hidden sm:inline-flex items-center gap-2 overflow-hidden rounded-full bg-foreground px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-background transition-transform hover:scale-[1.03]"
            >
              <span className="relative z-10">Get in touch</span>
              <span className="relative z-10 transition-transform group-hover:translate-x-1">→</span>
            </Link>

            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
              className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-full border border-foreground/20 bg-background/60 text-foreground"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </motion.div>
      </motion.header>

      {/* Mobile fullscreen menu */}
      <motion.div
        initial={false}
        animate={{ opacity: open ? 1 : 0, pointerEvents: open ? "auto" : "none" }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-[60] lg:hidden bg-background/95 backdrop-blur-2xl flex flex-col"
      >
        <div className="h-[88px]" />
        <nav className="flex-1 flex flex-col items-start justify-center gap-2 px-8 sm:px-12">
          {NAV.map((n, i) => (
            <motion.div
              key={n.to}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: open ? 1 : 0, x: open ? 0 : -20 }}
              transition={{ delay: open ? 0.1 + i * 0.05 : 0 }}
              className="w-full"
            >
              <NavLink
                to={n.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block py-3 font-display text-4xl sm:text-5xl uppercase tracking-tight text-foreground border-b border-foreground/10 ${
                    isActive ? "opacity-60" : ""
                  }`
                }
              >
                {n.label}
              </NavLink>
            </motion.div>
          ))}
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-bold uppercase tracking-wider text-background"
          >
            Get in touch →
          </Link>
        </nav>
      </motion.div>
    </>
  );
}
