import { useEffect, useRef } from "react";

export function JourneyRoadmap({ data }) {
  const wrapRef = useRef(null);
  const svgRef = useRef(null);
  const cursorRef = useRef(null);
  const dotsRef = useRef(null);
  const detailRef = useRef(null);
  const fillRef = useRef(null);
  const yrRef = useRef(null);
  const lblRef = useRef(null);

  useEffect(() => {
    const DATA = data;
    const N = DATA.length;
    const jSVG = svgRef.current;
    if (!jSVG) return;
    const jWrap = wrapRef.current;
    const jCur = cursorRef.current;
    const jDots = dotsRef.current;
    const jDet = detailRef.current;
    const hFill = fillRef.current;
    const hYr = yrRef.current;
    const hLbl = lblRef.current;

    const SVGNS = "http://www.w3.org/2000/svg";

    function getLayout() {
      const vw = Math.min(window.innerWidth, 1400);
      const R = Math.max(56, Math.min(108, vw * 0.1));
      const STEP = Math.max(170, Math.min(320, vw * 0.26));
      const AMP = Math.max(60, Math.min(125, vw * 0.1));
      const H = (R + AMP) * 2 + 40;
      const MY = H / 2;
      const PAD = R + 22;
      const W = PAD + (N - 1) * STEP + PAD;
      return { R, STEP, AMP, H, MY, PAD, W };
    }
    const cx = (i, l) => l.PAD + i * l.STEP;
    const cy = (i, l) => (i % 2 === 0 ? l.MY - l.AMP : l.MY + l.AMP);

    // defs
    jSVG.innerHTML = "";
    const defs = document.createElementNS(SVGNS, "defs");
    defs.innerHTML = `
      <filter id="jfGlow" x="-70%" y="-70%" width="240%" height="240%">
        <feGaussianBlur stdDeviation="11" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="jfSoft" x="-45%" y="-45%" width="190%" height="190%">
        <feGaussianBlur stdDeviation="4" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <radialGradient id="jgDim" cx="50%" cy="38%" r="62%">
        <stop offset="0%" stop-color="oklch(1 0 0)"/>
        <stop offset="100%" stop-color="oklch(0.97 0 0)"/>
      </radialGradient>
      <radialGradient id="jgHot" cx="50%" cy="38%" r="62%">
        <stop offset="0%" stop-color="oklch(0.99 0 0)"/>
        <stop offset="100%" stop-color="oklch(0.92 0 0)"/>
      </radialGradient>`;
    jSVG.appendChild(defs);

    const pGrp = document.createElementNS(SVGNS, "g");
    const cGrp = document.createElementNS(SVGNS, "g");
    jSVG.appendChild(pGrp);
    jSVG.appendChild(cGrp);

    let pEls = [];
    let cEls = [];
    let L = getLayout();

    function mkP(d, stroke, sw, da) {
      const p = document.createElementNS(SVGNS, "path");
      p.setAttribute("d", d);
      p.setAttribute("fill", "none");
      p.setAttribute("stroke", stroke);
      p.setAttribute("stroke-width", sw);
      p.setAttribute("stroke-dasharray", da);
      p.setAttribute("stroke-linecap", "round");
      return p;
    }
    function mkC(r, fill, stroke, sw) {
      const c = document.createElementNS(SVGNS, "circle");
      c.setAttribute("r", String(r));
      c.setAttribute("fill", fill);
      c.setAttribute("stroke", stroke);
      c.setAttribute("stroke-width", sw);
      return c;
    }

    function buildSVG(l) {
      pGrp.innerHTML = "";
      cGrp.innerHTML = "";
      pEls = [];
      cEls = [];
      jSVG.setAttribute("viewBox", `0 0 ${l.W} ${l.H}`);
      jSVG.setAttribute("width", String(l.W));
      jSVG.setAttribute("height", String(l.H));

      for (let i = 0; i < N - 1; i++) {
        const x1 = cx(i, l), y1 = cy(i, l), x2 = cx(i + 1, l), y2 = cy(i + 1, l);
        const mx = (x1 + x2) / 2;
        const cpy = i % 2 === 0 ? l.MY + l.AMP * 0.62 : l.MY - l.AMP * 0.62;
        const dp = `M${x1} ${y1} Q${mx} ${cpy} ${x2} ${y2}`;
        const dim = mkP(dp, "oklch(0.78 0 0)", "2", "7 12");
        const glo = mkP(dp, "oklch(0.08 0 0 / 0.9)", "2.5", "7 12");
        glo.setAttribute("filter", "url(#jfSoft)");
        glo.style.cssText = "opacity:0;transition:opacity .5s";
        glo.innerHTML = `<animate attributeName="stroke-dashoffset" from="0" to="-28" dur=".85s" repeatCount="indefinite"/>`;
        pGrp.append(dim, glo);
        pEls.push({ dim, glo });
      }

      DATA.forEach((d, i) => {
        const x = cx(i, l), y = cy(i, l);
        const g = document.createElementNS(SVGNS, "g");
        g.setAttribute("transform", `translate(${x},${y})`);
        const ring = mkC(l.R + 15, "none", "oklch(0.08 0 0 / 0.25)", "1.3");
        ring.setAttribute("filter", "url(#jfGlow)");
        ring.style.cssText = "opacity:0;transition:opacity .6s";
        const bg = mkC(l.R, "url(#jgDim)", "oklch(0.78 0 0)", "1.5");
        bg.style.transition = "stroke .5s, fill .5s";
        const fo = document.createElementNS(SVGNS, "foreignObject");
        fo.setAttribute("x", String(-l.R));
        fo.setAttribute("y", String(-l.R));
        fo.setAttribute("width", String(l.R * 2));
        fo.setAttribute("height", String(l.R * 2));
        const div = document.createElement("div");
        div.setAttribute("xmlns", "http://www.w3.org/1999/xhtml");
        div.className = "yc";
        const num = String(i + 1).padStart(2, "0");
        div.innerHTML = `<div class="yr-lbl">${num}</div><div class="yr-tag">${d.tag}</div><div class="yr-txt">${d.short}</div>`;
        div.addEventListener("click", () => { exitFull(); goTo(i); });
        div.addEventListener("mouseenter", () => { if (!isFull) detail(i); });
        div.addEventListener("mouseleave", () => { if (!isFull) detail(cur); });
        fo.appendChild(div);
        g.append(ring, bg, fo);
        cGrp.appendChild(g);
        cEls.push({ g, bg, ring, div });
      });
    }

    // dots
    jDots.innerHTML = "";
    DATA.forEach((_, i) => {
      const d = document.createElement("div");
      d.className = "j-dot";
      d.addEventListener("click", () => { exitFull(); goTo(i); });
      jDots.appendChild(d);
    });

    let cur = 0, isFull = false, isHover = false, acc = 0;

    function draw(idx) {
      cEls.forEach(({ bg, ring, div }, i) => {
        div.classList.remove("active", "adj", "full");
        ring.style.opacity = "0";
        bg.setAttribute("stroke", "oklch(0.78 0 0)");
        bg.setAttribute("fill", "url(#jgDim)");
        if (i === idx) {
          div.classList.add("active");
          ring.style.opacity = "1";
          bg.setAttribute("stroke", "oklch(0.08 0 0 / 0.95)");
          bg.setAttribute("fill", "url(#jgHot)");
        } else if (Math.abs(i - idx) === 1) {
          div.classList.add("adj");
        }
      });
      pEls.forEach(({ glo }, i) => {
        glo.style.opacity = (i === idx - 1 || i === idx) ? "1" : "0";
      });
      Array.from(jDots.children).forEach((d, i) => d.classList.toggle("active", i === idx));
      if (hFill) hFill.style.width = (idx / (N - 1) * 100) + "%";
      if (hYr) hYr.textContent = DATA[idx].year;
    }

    function pan(idx) {
      const ww = jWrap.offsetWidth;
      const nx = cx(idx, L);
      const off = nx - ww / 2;
      jSVG.style.transformOrigin = "";
      jSVG.style.transform = `translateX(${-off}px)`;
    }

    function detail(idx) {
      if (!jDet) return;
      const d = DATA[idx];
      const num = String(idx + 1).padStart(2, "0");
      jDet.classList.remove("gone");
      jDet.innerHTML = `<div class="j-detail-in">
        <div class="d-yr">${num}</div>
        <div class="d-role">${d.tag} · ${d.year}</div>
        <p class="d-desc">${d.desc}</p>
      </div>`;
    }

    function enterFull() {
      if (isFull) return;
      isFull = true;
      const ww = jWrap.offsetWidth;
      const sc = Math.min(1, ww / L.W);
      const ox = (ww - L.W * sc) / 2;
      jSVG.classList.add("fv");
      jSVG.style.transformOrigin = "0 0";
      jSVG.style.transform = `translateX(${ox}px) scale(${sc})`;
      cEls.forEach(({ bg, ring, div }, i) => {
        div.classList.remove("active", "adj");
        div.classList.add("full");
        ring.style.opacity = i === cur ? ".5" : "0";
        bg.setAttribute("stroke", i === cur ? "oklch(0.08 0 0 / 0.55)" : "oklch(0.78 0 0)");
      });
      pEls.forEach(({ glo }) => { glo.style.opacity = ".28"; });
      jWrap.classList.remove("peek");
      if (jDet) jDet.classList.add("gone");
      if (hLbl) hLbl.textContent = "Click any step · scroll down to continue";
      if (hFill) hFill.style.width = "100%";
    }

    function exitFull() {
      if (!isFull) return;
      isFull = false;
      jSVG.classList.remove("fv");
      jSVG.style.transformOrigin = "";
      jWrap.classList.add("peek");
      if (jDet) jDet.classList.remove("gone");
      if (hLbl) hLbl.textContent = "Scroll inside to explore";
      if (hFill) hFill.style.width = (cur / (N - 1) * 100) + "%";
    }

    function goTo(i) {
      cur = Math.max(0, Math.min(N - 1, i));
      exitFull();
      draw(cur);
      pan(cur);
      detail(cur);
    }

    const THRESH = 65;
    const onWheel = (e) => {
      if (!isHover) return;
      const dn = (e.deltaY > 0 || e.deltaX > 0);
      if (isFull) {
        if (dn) return;
        exitFull(); acc = 0; return;
      }
      e.preventDefault();
      acc += e.deltaY + e.deltaX;
      if (acc > THRESH) {
        acc = 0;
        if (cur < N - 1) goTo(cur + 1); else enterFull();
      } else if (acc < -THRESH) {
        acc = 0;
        if (cur > 0) goTo(cur - 1);
      }
    };
    jWrap.addEventListener("wheel", onWheel, { passive: false });

    const onEnter = () => { isHover = true; if (jCur) jCur.style.opacity = "1"; acc = 0; };
    const onLeave = () => { isHover = false; if (jCur) jCur.style.opacity = "0"; acc = 0; };
    const onMove = (e) => { if (jCur) { jCur.style.left = e.clientX + "px"; jCur.style.top = e.clientY + "px"; } };
    jWrap.addEventListener("mouseenter", onEnter);
    jWrap.addEventListener("mouseleave", onLeave);
    jWrap.addEventListener("mousemove", onMove);

    const onKey = (e) => {
      const r = jWrap.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        if (!isFull) { if (cur < N - 1) goTo(cur + 1); else enterFull(); }
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        if (isFull) { exitFull(); goTo(cur); } else if (cur > 0) goTo(cur - 1);
      }
    };
    document.addEventListener("keydown", onKey);

    let t0 = null;
    const onTS = (e) => { t0 = e.touches[0].clientX; };
    const onTE = (e) => {
      if (t0 === null) return;
      const dx = e.changedTouches[0].clientX - t0;
      if (Math.abs(dx) > 38) {
        if (dx < 0) { if (!isFull) { if (cur < N - 1) goTo(cur + 1); else enterFull(); } }
        else { if (isFull) { exitFull(); goTo(cur); } else if (cur > 0) goTo(cur - 1); }
      }
      t0 = null;
    };
    jWrap.addEventListener("touchstart", onTS, { passive: true });
    jWrap.addEventListener("touchend", onTE, { passive: true });

    let rTimer;
    const onResize = () => {
      L = getLayout();
      buildSVG(L);
      if (isFull) { isFull = false; enterFull(); }
      else { draw(cur); pan(cur); }
    };
    const onWinResize = () => { clearTimeout(rTimer); rTimer = setTimeout(onResize, 100); };
    window.addEventListener("resize", onWinResize);

    L = getLayout();
    buildSVG(L);
    goTo(0);

    return () => {
      jWrap.removeEventListener("wheel", onWheel);
      jWrap.removeEventListener("mouseenter", onEnter);
      jWrap.removeEventListener("mouseleave", onLeave);
      jWrap.removeEventListener("mousemove", onMove);
      document.removeEventListener("keydown", onKey);
      jWrap.removeEventListener("touchstart", onTS);
      jWrap.removeEventListener("touchend", onTE);
      window.removeEventListener("resize", onWinResize);
      clearTimeout(rTimer);
    };
  }, [data]);

  return (
    <div className="journey-root">
      <style>{`
        .journey-root { color: var(--foreground); }
        .journey-root .j-frame {
          position: relative;
          border: 4px solid #000;
          border-radius: 28px;
          background: linear-gradient(180deg, oklch(0.995 0 0), oklch(0.97 0 0));
          padding: 2rem 0.5rem 1.5rem;
          box-shadow: 0 1px 0 oklch(1 0 0) inset, 0 30px 80px -50px oklch(0.08 0 0 / 0.25);
        }
        @media (min-width: 1024px) { .journey-root .j-frame { max-width: 1080px; margin: 0 auto; } }
        @media (min-width: 640px) { .journey-root .j-frame { padding: 2.5rem 1rem 2rem; border-radius: 36px; } }
        .journey-root .j-frame::before {
          content: ""; position: absolute; inset: 8px; border-radius: 22px;
          border: 1px dashed oklch(0.08 0 0 / 0.08); pointer-events: none;
        }
        .journey-root .j-frame-label {
          position: absolute; top: -10px; left: 24px;
          background: var(--background); padding: 0 12px;
          font-size: .6rem; letter-spacing: .3em; text-transform: uppercase;
          color: var(--muted-foreground);
        }
        .journey-root .j-wrap {
          position: relative; width: 100%; overflow: hidden; cursor: none;
          -webkit-user-select: none; user-select: none;
        }
        .journey-root .j-wrap.peek {
          -webkit-mask-image: linear-gradient(to right, transparent 0%, black 9%, black 91%, transparent 100%);
          mask-image: linear-gradient(to right, transparent 0%, black 9%, black 91%, transparent 100%);
        }
        .journey-root .j-cursor {
          position: fixed; pointer-events: none; z-index: 9998;
          width: 46px; height: 46px; border-radius: 50%;
          border: 1.5px solid oklch(0.08 0 0 / 0.75);
          transform: translate(-50%, -50%);
          display: flex; align-items: center; justify-content: center;
          font-size: .52rem; letter-spacing: .05em; color: var(--foreground);
          opacity: 0; transition: opacity .3s;
          background: oklch(1 0 0 / 0.6); backdrop-filter: blur(4px);
        }
        .journey-root .j-cursor::before { content: '← →'; }
        .journey-root #jSVG { display: block; overflow: visible; transition: transform .9s cubic-bezier(.16,1,.3,1); }
        .journey-root #jSVG.fv { transition: transform 1.1s cubic-bezier(.16,1,.3,1); }
        .journey-root .yc {
          position: relative;
          width: 100%; height: 100%; display: flex; flex-direction: column;
          align-items: center; justify-content: center; text-align: center;
          padding: .8rem; border-radius: 50%; cursor: pointer;
          transition: opacity .7s cubic-bezier(.34,1.56,.64,1),
                      transform .7s cubic-bezier(.34,1.56,.64,1),
                      filter .7s, color .5s;
          opacity: .14; transform: scale(.45); filter: blur(5px);
          transform-origin: center center;
          color: var(--foreground);
        }
        .journey-root .yc.adj { opacity: .45; transform: scale(.68); filter: blur(2px); }
        .journey-root .yc.active { opacity: 1; transform: scale(1); filter: blur(0); color: var(--foreground); }
        .journey-root .yc.full { opacity: .92; transform: scale(.82); filter: blur(0); color: var(--foreground); }
        .journey-root .yr-lbl {
          font-family: var(--font-display);
          font-size: clamp(1.3rem, 3.2vw, 2.1rem);
          line-height: 1; margin-bottom: .3rem;
          letter-spacing: .05em; font-weight: 700;
          color: var(--foreground);
        }
        .journey-root .yr-tag {
          font-size: clamp(.46rem, .95vw, .62rem);
          letter-spacing: .14em; text-transform: uppercase;
          opacity: .9; margin-bottom: .3rem; font-weight: 600;
          color: var(--foreground);
        }
        .journey-root .yr-txt {
          font-size: clamp(.46rem, .85vw, .68rem);
          line-height: 1.45; opacity: .8;
          color: var(--foreground);
        }
        .journey-root .yc.active .yr-txt { opacity: 1; }
        .journey-root .yr-desc {
          position: absolute; left: 50%; top: calc(100% + 14px);
          transform: translate(-50%, 6px);
          width: max-content; max-width: min(320px, 80vw);
          background: var(--background);
          border: 1px solid oklch(0.08 0 0 / 0.18);
          border-radius: 14px;
          padding: .85rem 1rem;
          font-size: .72rem; line-height: 1.55;
          color: var(--foreground);
          text-align: left;
          opacity: 0; pointer-events: none;
          transition: opacity .35s ease, transform .35s ease;
          box-shadow: 0 18px 40px -20px oklch(0.08 0 0 / 0.35);
          z-index: 20; white-space: normal;
        }
        .journey-root .yc:hover .yr-desc {
          opacity: 1; transform: translate(-50%, 0);
        }
        .journey-root .j-hint {
          display: flex; align-items: center; justify-content: center;
          gap: .65rem; margin-top: 1.4rem;
          color: var(--muted-foreground);
          font-size: .68rem; letter-spacing: .14em; text-transform: uppercase;
          flex-wrap: wrap; text-align: center;
        }
        .journey-root .ht { width: 64px; height: 3px; background: var(--border); border-radius: 2px; overflow: hidden; }
        .journey-root .hf { height: 100%; background: var(--foreground); border-radius: 2px; transition: width .4s cubic-bezier(.16,1,.3,1); }
        .journey-root .j-dots { display: flex; justify-content: center; gap: 7px; margin-top: 1rem; }
        .journey-root .j-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--border); cursor: pointer; transition: all .3s; }
        .journey-root .j-dot.active { background: var(--foreground); transform: scale(1.5); }
        .journey-root .j-detail {
          max-width: 620px; margin: 1.6rem auto 0; text-align: center;
          min-height: 140px; transition: opacity .4s; padding: 0 1.5rem;
        }
        .journey-root .j-detail.gone { opacity: 0; pointer-events: none; }
        .journey-root .j-detail-in { animation: jFadeUp .45s ease forwards; }
        @keyframes jFadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .journey-root .d-yr {
          font-family: var(--font-display);
          font-size: clamp(2.2rem, 5.5vw, 3.4rem);
          color: var(--foreground); line-height: 1; margin-bottom: .35rem;
          letter-spacing: .04em;
        }
        .journey-root .d-role {
          font-size: .7rem; letter-spacing: .2em; text-transform: uppercase;
          color: var(--muted-foreground); margin-bottom: 1rem;
        }
        .journey-root .d-desc { color: var(--foreground); opacity: .9; font-size: 1rem; line-height: 1.75; }
      `}</style>
      <div className="j-cursor" ref={cursorRef} />
      <div className="j-frame">
        <span className="j-frame-label">Scroll inside</span>
        <div className="j-wrap peek" ref={wrapRef}>
          <svg id="jSVG" ref={svgRef} xmlns="http://www.w3.org/2000/svg" />
        </div>
        <div className="j-hint">
          <span ref={lblRef}>Scroll inside to explore</span>
          <div className="ht"><div className="hf" ref={fillRef} style={{ width: "0%" }} /></div>
          <span ref={yrRef}>{data[0]?.year}</span>
        </div>
        <div className="j-dots" ref={dotsRef} />
      </div>
      <div className="j-detail" ref={detailRef} />
    </div>
  );
}
