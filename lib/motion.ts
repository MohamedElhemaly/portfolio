import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";

export const DESK_ROT = [-7, 5, 3, -4, 7, -5];
export const TAG_ROT = [-8, 6, 9, 4, -7, 8];
export const STICKER_ROT = [-4, 3, -2, 5, -5, 2];

export type DeskMode = "scatter" | "orbit" | "line" | "free";

export function isReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function registerDraggable() {
  if (typeof window === "undefined") return;
  gsap.registerPlugin(Draggable, InertiaPlugin);
}

export function makeDraggable(
  targets: Element[] | NodeListOf<Element>,
  bounds: Element,
  onPress?: () => void
) {
  registerDraggable();
  return Draggable.create(targets, {
    type: "x,y",
    bounds,
    inertia: true,
    edgeResistance: 0.4,
    allowContextMenu: false,
    onPress,
    onDrag: onPress,
  });
}

export function pose(
  mode: "scatter" | "orbit" | "line",
  i: number,
  desk: HTMLElement,
  win: HTMLElement,
  orbitAngleOffset = 0
) {
  const W = desk.clientWidth;
  const H = desk.clientHeight;
  const ox = win.offsetLeft;
  const oy = win.offsetTop;
  const ww = win.offsetWidth;
  const wh = win.offsetHeight;
  const small = W < 760;

  if (mode === "scatter") {
    return {
      x: 0,
      y: 0,
      rotation: DESK_ROT[i] ?? 0,
      scale: 1,
      zIndex: i === 1 || i === 5 ? 24 : 6 + i,
    };
  }

  if (mode === "line") {
    const cols = small ? 3 : 6;
    const scale = Math.min(1, (0.92 * W) / cols / (1.06 * ww));
    const y = small ? H * (0.62 + 0.13 * Math.floor(i / cols)) : 0.62 * H + (i % 2 ? 16 : -16);
    return {
      x: 0.04 * W + ((0.92 * W) / cols) * ((i % cols) + 0.5) - ww / 2 - ox,
      y: y - wh / 2 - oy,
      rotation: 0,
      scale,
      zIndex: 30 + i,
    };
  }

  // orbit
  const angle = 0.5 + (i * Math.PI) / 3 + orbitAngleOffset;
  const s = Math.sin(angle);
  const radius = Math.min(0.38 * W, 620);
  return {
    x: W / 2 - ww / 2 + Math.cos(angle) * radius - ox,
    y: 0.56 * H - wh / 2 + s * H * 0.13 - Math.cos(angle) * H * 0.05 - oy,
    rotation: 0,
    scale: 0.6 + 0.22 * (s + 1),
    zIndex: s > 0 ? 22 + Math.round(7 * s) : 9 + Math.round(5 * s),
  };
}

export function centerOf(el: Element, rel: Element) {
  const er = el.getBoundingClientRect();
  const rr = rel.getBoundingClientRect();
  return {
    x: er.left - rr.left + er.width / 2,
    y: er.top - rr.top + er.height / 2,
  };
}

export function curveBetween(
  a: { x: number; y: number },
  b: { x: number; y: number }
) {
  const dx = Math.abs(b.x - a.x);
  const dy = Math.abs(b.y - a.y);
  if (dx >= dy) {
    const mid = (a.x + b.x) / 2;
    return `M${a.x},${a.y} C${mid},${a.y} ${mid},${b.y} ${b.x},${b.y}`;
  }
  const mid = (a.y + b.y) / 2;
  return `M${a.x},${a.y} C${a.x},${mid} ${b.x},${mid} ${b.x},${b.y}`;
}
