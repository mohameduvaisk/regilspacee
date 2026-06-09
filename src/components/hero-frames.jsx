import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion, useMotionValueEvent } from "framer-motion";

const FRAME_COUNT = 36;
const framePath = (i) => `/frames/${String(4 * i - 3).padStart(3, "0")}.jpg`;

export function HeroFrames() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef(Array(FRAME_COUNT).fill(undefined));
  const queuedFramesRef = useRef(Array(FRAME_COUNT).fill(false));
  const queuedPriorityRef = useRef(Array(FRAME_COUNT).fill(-1));
  const loadedFramesRef = useRef(Array(FRAME_COUNT).fill(false));
  const queueRef = useRef([]);
  const activeLoadsRef = useRef(0);
  const lastRequestedFrameRef = useRef(0);
  const lastDrawnFrameRef = useRef(null);
  const lastScrollDirectionRef = useRef(1);
  const [loaded, setLoaded] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);
  const titleX = useTransform(scrollYProgress, [0, 0.5, 1], ["0%", "-10%", "-30%"]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 1, 0]);

  const draw = (idx) => {
    lastRequestedFrameRef.current = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(idx)));
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const target = lastRequestedFrameRef.current;
    const isFrameReady = (frame) => {
      const image = imagesRef.current[frame];
      return Boolean(
        image &&
        loadedFramesRef.current[frame] &&
        image.complete &&
        image.naturalWidth > 0,
      );
    };

    let frameToDraw = target;
    if (!isFrameReady(frameToDraw)) {
      let preferredFrame = null;
      const direction = lastScrollDirectionRef.current;

      for (let radius = 1; radius <= 14; radius++) {
        const forward = target + radius * direction;
        const backward = target - radius * direction;

        if (forward >= 0 && forward < FRAME_COUNT && isFrameReady(forward)) {
          preferredFrame = forward;
          break;
        }
        if (backward >= 0 && backward < FRAME_COUNT && isFrameReady(backward)) {
          preferredFrame = backward;
          break;
        }
      }

      if (preferredFrame === null) {
        for (let radius = 1; radius <= 20; radius++) {
          const previous = target - radius;
          const next = target + radius;
          if (previous >= 0 && isFrameReady(previous)) {
            preferredFrame = previous;
            break;
          }
          if (next < FRAME_COUNT && isFrameReady(next)) {
            preferredFrame = next;
            break;
          }
        }
      }

      frameToDraw = preferredFrame ?? lastDrawnFrameRef.current ?? 0;
      if (!isFrameReady(frameToDraw)) return;
    }
    const img = imagesRef.current[frameToDraw];
    if (!img) return;
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // cover fit
    const scale = Math.max(w / img.width, h / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    const dx = (w - dw) / 2;
    const dy = (h - dh) / 2;
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, dx, dy, dw, dh);
    lastDrawnFrameRef.current = frameToDraw;
  };

  const pumpQueue = () => {
    const loadLimit = 6;

    while (activeLoadsRef.current < loadLimit && queueRef.current.length > 0) {
      queueRef.current.sort((a, b) => queuedPriorityRef.current[b] - queuedPriorityRef.current[a]);

      const frame = queueRef.current.shift();
      if (frame === undefined) return;

      if (loadedFramesRef.current[frame]) {
        queuedFramesRef.current[frame] = false;
        queuedPriorityRef.current[frame] = -1;
        continue;
      }

      activeLoadsRef.current += 1;
      queuedFramesRef.current[frame] = false;
      queuedPriorityRef.current[frame] = -1;

      const img = new Image();
      if (frame === 0) {
        img.fetchPriority = "high";
      }
      img.decoding = "async";
      img.src = framePath(frame + 1);
      imagesRef.current[frame] = img;

      const finalize = (didLoad) => {
        activeLoadsRef.current -= 1;
        if (didLoad) {
          loadedFramesRef.current[frame] = true;
          setLoaded((current) => current + 1);
          draw(lastRequestedFrameRef.current);
        }
        pumpQueue();
      };

      img.onload = () => finalize(true);
      img.onerror = () => finalize(false);
    }
  };

  const queueFrame = (frame, priority = 0) => {
    if (frame < 0 || frame >= FRAME_COUNT) return;
    if (loadedFramesRef.current[frame]) return;

    if (!queuedFramesRef.current[frame]) {
      queuedFramesRef.current[frame] = true;
      queueRef.current.push(frame);
    }

    queuedPriorityRef.current[frame] = Math.max(queuedPriorityRef.current[frame], priority);
  };

  const prioritizeAround = (idx) => {
    const target = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(idx)));
    const anchor = lastDrawnFrameRef.current ?? target;
    const direction = target >= anchor ? 1 : -1;

    lastScrollDirectionRef.current = direction;

    queueFrame(target, 1000);

    for (let frame = anchor; direction === 1 ? frame <= target : frame >= target; frame += direction) {
      queueFrame(frame, 900 - Math.abs(target - frame));
    }

    for (let radius = 1; radius <= 18; radius++) {
      queueFrame(target + radius * direction, 850 - radius);
      queueFrame(target - radius * direction, 700 - radius);
    }

    for (let lookAhead = 19; lookAhead <= 36; lookAhead++) {
      queueFrame(target + lookAhead * direction, 500 - lookAhead);
    }

    pumpQueue();
  };

  useEffect(() => {
    prioritizeAround(0);
  }, []);

  useMotionValueEvent(frameIndex, "change", (v) => {
    const rounded = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(v)));
    lastScrollDirectionRef.current = rounded >= lastRequestedFrameRef.current ? 1 : -1;
    prioritizeAround(v);
    draw(v);
  });

  useEffect(() => {
    draw(lastRequestedFrameRef.current);
    const onResize = () => draw(frameIndex.get());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [frameIndex]);

  return (
    <section ref={containerRef} className="relative h-[400vh] bg-background">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
        <motion.div
          style={{ x: titleX, opacity: titleOpacity }}
          className="relative z-10 flex h-full items-center pointer-events-none"
        >
          <div className="px-6 sm:px-10 md:px-16 max-w-5xl">
            <p className="text-xs sm:text-sm uppercase tracking-[0.4em] mb-6 text-white font-semibold [text-shadow:0_2px_18px_rgba(0,0,0,0.6)]">
              Analyze · Design · Decide
            </p>
            <h1 className="font-display text-massive text-white [text-shadow:0_4px_30px_rgba(0,0,0,0.55)]">
              REGIL<br />SPACE
            </h1>
            <p className="mt-6 max-w-md text-base sm:text-lg font-medium text-white/90 [text-shadow:0_2px_18px_rgba(0,0,0,0.6)]">
              We shouldn’t Just Design Buildings. We should Simulate Their Performance Before They Exist
            </p>
          </div>
        </motion.div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] sm:text-xs uppercase tracking-[0.4em] text-white/80 animate-pulse [text-shadow:0_2px_10px_rgba(0,0,0,0.6)]">
          Scroll to build ↓
        </div>
        {loaded < 18 && (
          <div className="absolute bottom-2 right-4 text-[10px] text-foreground/40">
            Loading {loaded}/{FRAME_COUNT}
          </div>
        )}
      </div>
    </section>
  );
}
