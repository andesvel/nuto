import * as React from "react";

// The header floats over sections of every color, and one of its icons can
// sit on a dark bar while the next one is over a light ground. So each
// link and button looks at what's behind it and goes black or white, like
// the clock on a phone's status bar. The result is left on the DOM as
// attributes for landing.css:
//
//   data-tone="light" | "dark"   on each item: the color it needs
//   data-bright                  on each item over a white ground
//   data-busy                    on the header, over a mix of colors
//   --lp-tint                    on the header: the color behind it

type Rgba = [red: number, green: number, blue: number, alpha: number];

// Where to look behind each item, as fractions of its box
const PROBES = [0.1, 0.5, 0.9].flatMap((x) => [0.3, 0.7].map((y) => [x, y]));

// Contrast the other color must win by before switching, so an item doesn't
// flicker between two grounds that are equally good
const STICKINESS = 1.15;

const INTERVAL_MS = 80;
// Keep looking for a while after something happens, for transitions to end
const SETTLE_MS = 900;

/** Adapts the items of the header in `ref` to whatever scrolls under it. */
export function useHeaderTone(ref: React.RefObject<HTMLElement | null>): void {
  React.useEffect(() => {
    const header = ref.current;
    if (!header) return;

    let frame = 0;
    let last = 0;
    let until = 0;
    const loop = (now: number) => {
      const done = now >= until;
      if (done || now - last >= INTERVAL_MS) {
        last = now;
        update(header);
      }
      frame = done ? 0 : requestAnimationFrame(loop);
    };
    const wake = () => {
      until = performance.now() + SETTLE_MS;
      frame ||= requestAnimationFrame(loop);
    };

    // The theme is a class on <html>, and Clerk swaps the header's buttons
    const observer = new MutationObserver(wake);
    observer.observe(document.documentElement, { attributeFilter: ["class"] });
    observer.observe(header, { childList: true, subtree: true });
    window.addEventListener("scroll", wake, { passive: true });
    for (const event of ["resize", "click", "submit"]) {
      window.addEventListener(event, wake);
    }
    wake();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", wake);
      for (const event of ["resize", "click", "submit"]) {
        window.removeEventListener(event, wake);
      }
    };
  }, [ref]);
}

function update(header: HTMLElement): void {
  // An open menu blocks the pointer on the whole page, and with it the hit
  // test below. Whatever closes it wakes the loop again.
  if (getComputedStyle(document.body).pointerEvents === "none") return;

  const items = [...header.querySelectorAll<HTMLElement>("a, button")]
    .map((item) => ({ item, box: item.getBoundingClientRect() }))
    .filter(({ box }) => box.width > 0)
    .map(({ item, box }) => ({
      item,
      colors: PROBES.map(([x, y]) =>
        colorBehind(header, box.left + box.width * x, box.top + box.height * y),
      ),
    }));
  if (items.length === 0) return;

  const colors = items.flatMap((item) => item.colors);
  const tint = mostCommon(colors);
  const busy = colors.some(
    (color) => Math.abs(luminanceOf(color) - luminanceOf(tint)) > 0.06,
  );
  header.style.setProperty("--lp-tint", `rgb(${tint.slice(0, 3).join(" ")})`);
  header.toggleAttribute("data-busy", busy);

  for (const { item, colors } of items) {
    // The header's own tint sits between the item and what's behind it
    const seen = colors.map((color) => luminanceOf(mix(color, tint, busy ? 0.64 : 0.3)));
    const average = seen.reduce((sum, luminance) => sum + luminance, 0) / seen.length;
    item.dataset.tone = toneFor(average, item.dataset.tone);
    item.toggleAttribute("data-bright", average > 0.9);
  }
}

/** The text color that reads best on a ground, sticking to the current one. */
export function toneFor(luminance: number, current: string | undefined): "light" | "dark" {
  const white = 1.05 / (luminance + 0.05);
  const black = (luminance + 0.05) / 0.06;
  const advantage = current === "light" ? 1 / STICKINESS : STICKINESS;
  return white > black * advantage ? "light" : "dark";
}

function mostCommon(colors: Rgba[]): Rgba {
  const counts = new Map<string, number>();
  let winner = colors[0];
  let most = 0;
  for (const color of colors) {
    const key = color.join();
    const count = (counts.get(key) ?? 0) + 1;
    counts.set(key, count);
    if (count > most) [winner, most] = [color, count];
  }
  return winner;
}

/** The first opaque background under the header at a point of the window. */
function colorBehind(header: HTMLElement, x: number, y: number): Rgba {
  let ink: Rgba | null = null;
  for (const element of document.elementsFromPoint(x, y)) {
    if (header.contains(element)) continue;
    const style = getComputedStyle(element);
    if (Number(style.opacity) < 0.5) continue;
    // Huge letters aren't a background, but they're a good part of the view
    if (!ink && element.closest("[data-ink]")) ink = parseColor(style.color);
    const color = parseColor(style.backgroundColor);
    if (color[3] > 0.5) return ink ? mix(color, ink, 0.5) : color;
  }
  return parseColor(getComputedStyle(document.body).backgroundColor);
}

/** `amount` of `b` (0 to 1) painted over `a`. */
function mix(a: Rgba, b: Rgba, amount: number): Rgba {
  const channel = (i: number) => Math.round(a[i] + (b[i] - a[i]) * amount);
  return [channel(0), channel(1), channel(2), 1];
}

/** WCAG relative luminance, 0 (black) to 1 (white). */
export function luminanceOf([red, green, blue]: Rgba): number {
  const [r, g, b] = [red, green, blue].map((value) => {
    const channel = value / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const parsed = new Map<string, Rgba>();
let canvas: CanvasRenderingContext2D | null = null;

// The theme is written in oklch(), and computed styles keep it that way.
// Painting a pixel is the one converter that understands every notation.
function parseColor(css: string): Rgba {
  const known = parsed.get(css);
  if (known) return known;
  if (!canvas) {
    const element = document.createElement("canvas");
    element.width = element.height = 1;
    canvas = element.getContext("2d", { willReadFrequently: true });
  }
  if (!canvas) return [255, 255, 255, 1];
  canvas.clearRect(0, 0, 1, 1);
  canvas.fillStyle = css;
  canvas.fillRect(0, 0, 1, 1);
  const [red, green, blue, alpha] = canvas.getImageData(0, 0, 1, 1).data;
  const color: Rgba = [red, green, blue, alpha / 255];
  // Colors caught halfway through a transition would pile up forever
  if (parsed.size > 200) parsed.clear();
  parsed.set(css, color);
  return color;
}
