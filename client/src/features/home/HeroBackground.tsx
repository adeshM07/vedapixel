import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { GRID_NODES, GRID_STREAKS } from "./heroGridData";

// Shapes of the generated data in heroGridData.
type Node = [parent: number, left: number, top: number, width: number, height: number, style: CSSProperties];
type Streak = { P: number; phase: number; frames: [offset: number, x: number, y: number, opacity: number][] };
const NODES = GRID_NODES as unknown as Node[];
const STREAKS = GRID_STREAKS as unknown as Record<number, Streak | undefined>;

/**
 * React re-creation of the Framer hero's background layer:
 *  1. six soft coloured glows (Framer "Particles" component, blurred 60px)
 *  2. the grid of thin lines, travelling light streaks and dots
 * It sits behind the transparent intro video in HeroIntro.
 */
const BG = "rgb(16, 24, 32)";
const BOX_W = 1440;
const BOX_H = 940;

// Settings copied from the Framer component (colors, count, size, opacity).
// The two page-colour entries are CSS var() tokens in Framer; a canvas cannot
// parse those, so the original draws them as black. Kept identical.
const BLACK = "rgb(0, 0, 0)";
const BLOB_COLORS = [
  BLACK,
  "rgba(84, 68, 20, 0.71)",
  "rgba(79, 49, 107, 0.52)",
  "rgba(72, 12, 79, 0.73)",
  "rgb(71, 87, 44)",
  BLACK,
];
const BLOB_COUNT = 6;
const BLOB_RADIUS: [number, number] = [145, 225];
// Framer sets opacity 1, so only each colour's own alpha applies.
const BLOB_OPACITY: [number, number] = [1, 1];
const BLOB_SPEED = 0.6; // px per frame at 60fps

const rand = (a: number, b: number) => a + Math.random() * (b - a);

const Blobs = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let w = (canvas.width = canvas.offsetWidth);
    let h = (canvas.height = canvas.offsetHeight);
    const blobs = Array.from({ length: BLOB_COUNT }, () => {
      const a = rand(0, Math.PI * 2);
      return {
        x: rand(0, w),
        y: rand(0, h),
        r: rand(...BLOB_RADIUS),
        color: BLOB_COLORS[Math.floor(rand(0, BLOB_COLORS.length))],
        alpha: rand(...BLOB_OPACITY),
        vx: Math.cos(a) * BLOB_SPEED,
        vy: Math.sin(a) * BLOB_SPEED,
      };
    });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      // The sticky hero is fully covered once the page has scrolled one screen;
      // skip the (blurred, GPU-heavy) repaint until it is visible again.
      if (window.scrollY >= window.innerHeight - 2) {
        last = now;
        return;
      }
      const k = Math.min((now - last) / 16.667, 3);
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (const b of blobs) {
        if (!reduce) {
          b.x += b.vx * k;
          b.y += b.vy * k;
          if (b.x < -b.r) b.x = w + b.r; // wrap sideways
          if (b.x > w + b.r) b.x = -b.r;
          if (b.y < 0 || b.y > h) b.vy *= -1; // bounce top/bottom
        }
        ctx.globalAlpha = b.alpha;
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    raf = requestAnimationFrame(draw);
    const onResize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return (
    <div style={{ position: "absolute", inset: "-5px -3px -5px -2px", filter: "blur(60px)" }}>
      <canvas ref={ref} style={{ width: "100%", height: "100%", display: "block" }} />
    </div>
  );
};

const GridNode = ({ id, children }: { id: number; children: ReactNode }) => {
  const [, left, top, width, height, style] = NODES[id];
  const ref = useRef<HTMLDivElement>(null);
  const streak = STREAKS[id];
  useEffect(() => {
    if (!streak || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const anim = ref.current.animate(
      streak.frames.map(([offset, x, y, o]) => ({
        offset,
        transform: `translate(${x}px, ${y}px)`,
        opacity: o,
      })),
      { duration: streak.P, iterations: Infinity, easing: "linear" }
    );
    anim.currentTime = streak.phase;
    return () => anim.cancel();
  }, [streak]);
  return (
    <div ref={ref} style={{ position: "absolute", left, top, width, height, ...style }}>
      {children}
    </div>
  );
};

const kids: number[][] = NODES.map(() => []);
NODES.forEach((n, i) => {
  if (n[0] >= 0) kids[n[0]].push(i);
});
const render = (id: number): ReactNode => (
  <GridNode key={id} id={id}>
    {kids[id].map(render)}
  </GridNode>
);

const HeroBackground = () => (
  <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: BG, overflow: "hidden" }}>
    <Blobs />
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        width: BOX_W,
        height: BOX_H,
        transform: "translate(-50%, -50%)",
        overflow: "hidden",
      }}
    >
      {render(0)}
    </div>
  </div>
);

export default HeroBackground;
