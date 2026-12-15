"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Project } from "@/content/projects";
import { harvestOutcomes } from "@/content/harvest";

gsap.registerPlugin(ScrollTrigger);

type Palette = { bg: string; fg: string; pop: string };
/** The pointer, eased: position, how present it is (0 to 1), sideways speed, and the clock for wind and flames. */
type Touch = { x: number; y: number; k: number; vx: number; t: number; live: boolean };
type Drawing = NonNullable<Project["drawing"]>;
/** p is how far along the drawing is (0 to 1), n how many marks it has. */
type Draw = (c: CanvasRenderingContext2D, w: number, h: number, p: number, col: Palette, m: Touch, n: number) => void;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
/** 1 at the pointer, 0 at distance r and beyond. */
const near = (m: Touch, x: number, y: number, r: number) => {
  if (m.k < 0.004) return 0;
  const q = 1 - ((x - m.x) ** 2 + (y - m.y) ** 2) / (r * r);
  return q > 0 ? q * q * m.k : 0;
};
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
/** Deterministic noise, so the drawing is identical on every visit. */
const rnd = (i: number, s = 0) => {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Where each dot starts out, worked out once. */
let scatter: Float32Array | undefined;
const scattered = (n: number) => (scatter ??= Float32Array.from({ length: n * 2 }, (_, j) => rnd(j >> 1, 1 + (j & 1))));

/** 11,000 dots: scattered, then ordered, then crossed by four passes of light. They part around the pointer. */
const variations: Draw = (c, w, h, p, col, m, n) => {
  const from = scattered(n);
  const cols = Math.max(1, Math.ceil(Math.sqrt((n * w) / h)));
  const cw = w / cols;
  const ch = h / Math.ceil(n / cols);
  const r = Math.max(1, Math.min(cw, ch) * 0.5);
  const order = ease(clamp(p / 0.4));
  const sweep = clamp((p - 0.4) / 0.6) * 4;
  const reach = Math.min(190, Math.max(90, w * 0.13));
  const groups: number[][] = [[], [], [], [], []];
  for (let i = 0; i < n; i++) {
    const gx = (i % cols) * cw;
    const gy = Math.floor(i / cols) * ch;
    let x = gx;
    let y = gy;
    if (order < 1) {
      x += (from[i * 2] * w - gx) * (1 - order);
      y += (from[i * 2 + 1] * h - gy) * (1 - order);
    }
    const q = near(m, x, y, reach);
    if (q) {
      const d = Math.hypot(x - m.x, y - m.y) || 1;
      const push = q * reach * 0.55;
      x += ((x - m.x) / d) * push;
      y += ((y - m.y) / d) * push;
    }
    const passes = Math.min(4, Math.max(0, Math.floor(sweep - gx / w + 1)));
    groups[sweep > 0 ? passes : 0].push(x, y);
  }
  groups.forEach((g, k) => {
    if (!g.length) return;
    c.fillStyle = k === 0 ? col.fg : col.pop;
    c.globalAlpha = k === 0 ? 0.4 : 0.4 + k * 0.15;
    for (let i = 0; i < g.length; i += 2) c.fillRect(g[i], g[i + 1], r, r);
  });
  c.globalAlpha = 1;
};

/**
 * 7,874 stalks, one per tested forecast, sown left to right from 2012 to 2019.
 * Then the harvest is checked: every forecast that missed by more than 20%
 * falls, to the right if it was too high and to the left if it was too low.
 */
const paddy: Draw = (c, w, h, p, col, m) => {
  const out = harvestOutcomes();
  const n = out.length;
  const rows = Math.max(1, Math.round(Math.sqrt((n * h) / w / 1.25)));
  const cols = Math.ceil(n / rows);
  const cw = w / cols;
  const ch = h / (rows + 1);
  const len = ch * 1.5;
  const grown = p * 1.9;
  const checked = (p - 0.5) * 2.4;
  const reach = Math.min(170, Math.max(80, w * 0.12));
  const push = Math.max(-1, Math.min(1, m.vx / 600));
  const standing = new Path2D();
  const fallen = new Path2D();
  for (let k = 0; k < cols; k++) {
    const at = k / cols;
    const grow = ease(clamp((grown - at) * 3));
    if (grow <= 0) break;
    const drop = ease(clamp((checked - at) * 4));
    const wind = m.live ? (Math.sin(m.t * 1.2 - k * 0.07) + Math.sin(m.t * 0.5 - k * 0.023)) * 0.09 : 0;
    for (let r = 0; r < rows; r++) {
      const i = k * rows + r;
      if (i >= n) break;
      const x = (k + 0.5 + (rnd(i, 4) - 0.5) * 0.5) * cw;
      const y = (r + 1.85) * ch;
      const missed = out[i] !== 0 && drop > 0;
      let a = (rnd(i, 5) - 0.5) * 0.24 + wind * (1 - (missed ? drop : 0));
      const q = near(m, x, y, reach);
      if (q) a += q * (push * 0.7 + Math.sign(x - m.x) * 0.55);
      if (missed) a += ((out[i] === 1 ? 1.35 : -1.35) - a) * drop;
      const path = missed ? fallen : standing;
      const l = len * grow;
      path.moveTo(x, y);
      path.lineTo(x + Math.sin(a) * l, y - Math.cos(a) * l);
    }
  }
  c.lineCap = "butt";
  c.lineWidth = Math.max(0.9, cw * 0.3);
  c.strokeStyle = col.fg;
  c.stroke(standing);
  c.strokeStyle = col.pop;
  c.stroke(fallen);
};

/** 64 floor plans: walls, a partition and a door. Doors near the pointer swing open. */
const plans: Draw = (c, w, h, p, col, m, n) => {
  const cols = w / h < 2 ? 8 : 16;
  const cw = w / cols;
  const ch = h / (n / cols);
  const gap = Math.min(cw, ch) * 0.12;
  for (let i = 0; i < n; i++) {
    const t = ease(clamp(p * 1.8 - (i / n) * 0.8));
    if (t <= 0) continue;
    const x = (i % cols) * cw + gap / 2;
    const y = Math.floor(i / cols) * ch + gap / 2;
    const W = cw - gap;
    const H = ch - gap;
    const open = near(m, x + W / 2, y + H / 2, Math.max(cw, ch) * 2.2);
    c.fillStyle = open ? `color-mix(in srgb, #ffc247 ${Math.round(open * 70)}%, #fbfdf8)` : "#fbfdf8";
    c.fillRect(x, y + H * (1 - t), W, H * t);
    if (t < 0.6) continue;
    c.globalAlpha = (t - 0.6) / 0.4;
    c.strokeStyle = col.fg;
    c.lineWidth = 2;
    const door = Math.min(W, H) * 0.34;
    const dx = x + W * (0.12 + rnd(i, 7) * 0.4);
    c.beginPath();
    c.moveTo(dx, y + H);
    c.lineTo(x, y + H);
    c.lineTo(x, y);
    c.lineTo(x + W, y);
    c.lineTo(x + W, y + H);
    c.lineTo(dx + door, y + H);
    const v = rnd(i, 8);
    if (v < 0.35) {
      const px = x + W * (0.6 + rnd(i, 9) * 0.2);
      c.moveTo(px, y);
      c.lineTo(px, y + H * 0.58);
    } else if (v < 0.65) {
      const py = y + H * (0.35 + rnd(i, 9) * 0.15);
      c.moveTo(x, py);
      c.lineTo(x + W * 0.55, py);
    }
    c.stroke();
    c.strokeStyle = col.pop;
    c.beginPath();
    c.moveTo(dx, y + H);
    // Standing a third open on their own, fully open by the pointer.
    const swing = -(Math.PI / 2) * (m.live ? 0.36 + 0.64 * Math.min(1, open * 1.6) : 1);
    c.lineTo(dx + Math.cos(swing) * door, y + H + Math.sin(swing) * door);
    c.arc(dx, y + H, door, swing, 0);
    c.stroke();
    c.globalAlpha = 1;
  }
};

/** One soft glow, drawn once and stamped behind every flame. */
let glow: HTMLCanvasElement | undefined;
const glowSprite = () => {
  if (glow) return glow;
  glow = document.createElement("canvas");
  glow.width = glow.height = 128;
  const g = glow.getContext("2d")!;
  const fill = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  fill.addColorStop(0, "rgba(255,194,71,0.6)");
  fill.addColorStop(0.5, "rgba(255,194,71,0.17)");
  fill.addColorStop(1, "rgba(255,194,71,0)");
  g.fillStyle = fill;
  g.fillRect(0, 0, 128, 128);
  return glow;
};

/** 126 oil lamps, lit in order. Flames waver, and burn higher near the pointer. */
const lamps: Draw = (c, w, h, p, col, m, n) => {
  const cols = w / h < 2 ? 14 : 21;
  const cw = w / cols;
  const ch = h / (n / cols);
  const s = Math.min(cw, ch) * 0.36;
  const lit = p * 1.15 * n;
  for (let i = 0; i < n; i++) {
    const x = ((i % cols) + 0.5) * cw;
    const y = (Math.floor(i / cols) + 0.66) * ch;
    const t = clamp((lit - i) / 5);
    const q = near(m, x, y, s * 7);
    const waver = m.live ? Math.sin(m.t * (2.3 + rnd(i, 10) * 1.6) + i * 1.7) : 0;
    if (t > 0) {
      const R = s * (1.9 + q * 1.3 + waver * 0.08);
      c.globalAlpha = Math.min(1, (0.57 + q * 0.43) * t);
      c.drawImage(glowSprite(), x - R, y - s * 0.6 - R, R * 2, R * 2);
      c.globalAlpha = 1;
    }
    c.fillStyle = t > 0 ? col.fg : `color-mix(in srgb, ${col.fg} 34%, ${col.bg})`;
    c.beginPath();
    c.moveTo(x - s, y);
    c.quadraticCurveTo(x, y + s * 1.15, x + s, y);
    c.closePath();
    c.fill();
    if (t > 0) {
      const fh = s * (1.5 + waver * 0.09 + q * 0.75) * t;
      const tip = x + s * (waver * 0.1 + q * Math.max(-0.5, Math.min(0.5, m.vx / 900)));
      c.fillStyle = col.pop;
      c.beginPath();
      c.moveTo(tip, y - fh);
      c.quadraticCurveTo(x + s * 0.62, y - fh * 0.3, x, y - 1);
      c.quadraticCurveTo(x - s * 0.62, y - fh * 0.3, tip, y - fh);
      c.fill();
    }
  }
};

/** These two move on their own, so they keep painting while they are on screen. */
const ambient: Record<Drawing["kind"], boolean> = { dots: false, stalks: true, plans: false, lamps: true };
const draws: Record<Drawing["kind"], Draw> = { dots: variations, stalks: paddy, plans, lamps };

/**
 * Draws one mark per counted thing. Inside a pinned .scene, scroll drives
 * it and the number counts along. Elsewhere it plays once when it comes
 * into view. Progress and pointer are both eased, frame-rate independent,
 * and nothing is painted off screen or while nothing is changing.
 * With reduced motion it is simply there, complete.
 */
export function CountField({ drawing, className = "" }: { drawing: Drawing; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const { kind, count: n, suffix = "", caption } = drawing;
  const total = n.toLocaleString("en-IN") + suffix;

  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    const scene = el.closest<HTMLElement>(".scene");
    const css = getComputedStyle(el);
    const read = (v: string) => css.getPropertyValue(v).trim();
    const col = { bg: read("--bg"), fg: read("--fg"), pop: read("--pop") };
    let p = 1;
    // Size and number are remembered: asking the page for them mid-scroll forces a layout.
    let w = 0;
    let h = 0;
    let shown = "";
    let cost = 0; // rolling paint time in ms; slow machines paint every other frame
    let skip = false;
    const m: Touch = { x: 0, y: 0, k: 0, vx: 0, t: 0, live: false };
    const paint = () => {
      if (!w || !h) return; // detached on the way to another page
      ctx.clearRect(0, 0, w, h);
      draws[kind](ctx, w, h, p, col, m, n);
      if (!scene || !num.current) return;
      const now = p >= 0.85 ? total : Math.round(n * (p / 0.85)).toLocaleString("en-IN");
      if (now !== shown) num.current.textContent = shown = now;
    };
    const size = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = el.clientWidth;
      h = el.clientHeight;
      el.width = w * dpr;
      el.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint();
    };
    const ro = new ResizeObserver(size);
    ro.observe(el);

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      m.live = true;
      let target = 0;
      let awake = false;
      const to = { x: 0, y: 0, k: 0 };
      p = 0;
      paint();

      const tick = (time: number, delta: number) => {
        if (!awake || document.hidden) return;
        const dt = Math.min(delta, 50);
        const moving = Math.abs(target - p) > 0.0004;
        const touched = to.k > 0 || m.k > 0.004;
        if (!moving && !touched && !ambient[kind]) return;
        p = moving ? p + (target - p) * (1 - Math.exp(-dt / 110)) : target;
        const k = 1 - Math.exp(-dt / 90);
        const px = m.x;
        m.x += (to.x - m.x) * k;
        m.y += (to.y - m.y) * k;
        m.vx += (((m.x - px) / dt) * 1000 - m.vx) * k;
        m.k += (to.k - m.k) * (1 - Math.exp(-dt / 220));
        if (!to.k && m.k <= 0.004) m.k = 0;
        m.t = time;
        skip = cost > 7 && !skip;
        if (skip) return;
        const began = performance.now();
        paint();
        cost += (performance.now() - began - cost) * 0.2;
      };
      gsap.ticker.add(tick);

      const move = (e: PointerEvent) => {
        // Arriving: start from where the pointer is, not from where it last left.
        if (m.k < 0.02) {
          m.x = e.offsetX;
          m.y = e.offsetY;
        }
        to.x = e.offsetX;
        to.y = e.offsetY;
        to.k = 1;
      };
      const leave = () => (to.k = 0);
      const lift = (e: PointerEvent) => e.pointerType !== "mouse" && leave();
      el.addEventListener("pointerdown", move);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      el.addEventListener("pointercancel", leave);
      el.addEventListener("pointerup", lift);

      // A pinned scene is fully covered by the next one before it leaves the page.
      const covered = scene?.nextElementSibling?.classList.contains("scene") && getComputedStyle(scene.firstElementChild!).position === "sticky";
      ScrollTrigger.create({
        trigger: scene ?? el,
        start: "top bottom",
        end: covered ? "bottom bottom" : "bottom top",
        onToggle: (self) => {
          awake = self.isActive;
          if (awake) return;
          p = target;
          paint();
        },
      });
      if (scene) {
        const set = (self: ScrollTrigger) => {
          target = self.progress;
        };
        ScrollTrigger.create({
          trigger: scene,
          start: "top 70%",
          // Pinned: finish a quarter screen before the next scene arrives. Not pinned: once it is all in view.
          end: () => {
            const inner = scene.firstElementChild as HTMLElement;
            return getComputedStyle(inner).position === "sticky" ? `top+=${scene.offsetHeight - inner.offsetHeight * 2.25} top` : "bottom bottom";
          },
          onUpdate: set,
          onRefresh: set,
        });
      } else {
        const play = { t: 0 };
        gsap.to(play, {
          t: 1,
          duration: 3,
          ease: "power1.inOut",
          scrollTrigger: { trigger: el, start: "top 95%", once: true },
          onUpdate: () => {
            target = play.t;
          },
        });
      }
      return () => {
        gsap.ticker.remove(tick);
        el.removeEventListener("pointerdown", move);
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
        el.removeEventListener("pointercancel", leave);
        el.removeEventListener("pointerup", lift);
        m.live = false;
        m.k = 0;
        p = 1;
        paint();
      };
    });
    return () => {
      mm.revert();
      ro.disconnect();
    };
  }, [kind, n, total]);

  return (
    <div className={`flex min-h-0 flex-col gap-3 ${className}`}>
      <p className="flex flex-wrap items-baseline gap-x-3 leading-snug">
        <span className="sr-only">{total} </span>
        <span ref={num} aria-hidden="true" className="heading text-[clamp(2.2rem,4vw,4rem)] tabular-nums text-[var(--pop)]">
          {total}
        </span>
        <span className="max-w-[52ch]">{caption}</span>
      </p>
      <canvas ref={canvas} aria-hidden="true" className="block h-0 min-h-0 w-full flex-1 touch-pan-y" />
    </div>
  );
}
