import { Link } from "react-router-dom";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-4">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 md:gap-6">
          <div>
            <h4 className="font-display text-sm uppercase tracking-wider mb-4">Office Address</h4>
            <p className="text-sm leading-relaxed text-background/80">
              10 Antony Garden,<br />Palakarai,<br />Trichy
            </p>
          </div>
          <div>
            <h4 className="font-display text-sm uppercase tracking-wider mb-4">More Info</h4>
            <ul className="space-y-2 text-sm text-background/80">
              <li><Link to="/services" className="hover:text-background">Services</Link></li>
              <li><Link to="/about" className="hover:text-background">About</Link></li>
              <li><Link to="/portfolio" className="hover:text-background">Portfolio</Link></li>
              <li><Link to="/contact" className="hover:text-background">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm uppercase tracking-wider mb-4">Terms</h4>
            <ul className="space-y-2 text-sm text-background/80">
              <li>Terms &amp; Conditions</li>
              <li>Privacy Policy</li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-background/80">
              <li>regilsspace@gmail.com</li>
              <li>+91 77088 87710</li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm uppercase tracking-wider mb-4">Studio</h4>
            <ul className="space-y-2 text-sm text-background/80">
              <li>Architectural Design</li>
              <li>Detail</li>
              <li>Interiors</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 sm:mt-16 w-full select-none px-1 sm:px-2">
          <svg
            viewBox="0 0 1200 220"
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-auto block"
            aria-hidden="true"
          >
            <text
              x="70"
              y="180"
              textAnchor="start"
              textLength="1060"
              lengthAdjust="spacingAndGlyphs"
              className="font-display fill-background"
              style={{ fontSize: "220px" }}
            >
              regilspace
            </text>
          </svg>
        </div>

        <div className="mt-2 flex flex-col md:flex-row md:items-end md:justify-between gap-4 text-xs text-background/60">
          <p>2026 © RegilSpace. All rights reserved.</p>
          <p className="max-w-xl">
            AI-Assisted Design Intelligence System. Architectural Design · Detail · Interiors. Made with intent.
          </p>
        </div>
      </div>
    </footer>
  );
}
