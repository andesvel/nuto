// The hero's two animations, on the Web Animations API:
//
// - Intro: an absurdly long URL fills the screen and only the letters of
//   "diminuto" survive. Once per browser session, never with reduced motion.
// - Shrink: the visitor's URL grows out of the field, in place of the name,
//   and falls back down as the short link.

export const WALL_ID = "hero-wall";

/** What gets shortened when the field is empty. Contains "diminuto". */
export const DEMO_URL =
  "https://www.youtube.com/watch?v=aqz-KE-bpKQ&list=PLrAXtmErZgOeiKm4sgNOknGvNjby9efdf&index=14&start_radio=1&si=Xk3f9QmZ&utm_source=ig_web_button_share_sheet&utm_medium=social&utm_campaign=un-link-nada-diminuto&utm_content=historia_v2_final&igsh=MzRlODBiNWFlZA==&fbclid=IwAR2xYqT7_pLm0aZcVbN3kHs9dQ&gclid=Cj0KCQiA&ref=bio&_t=8kQz&_r=1&feature=share&ab_channel=elvideoquequeriasver&pp=ygUKdmlkZW8gbWl0eQ";

const NAME = "diminuto";
const NAME_AT = DEMO_URL.indexOf(NAME);
// "youtube.com/watch?v=aqz-KE-bpKQ", the part of the URL that matters
const MEANINGFUL = [12, 43];

// Hydrating later than this, the intro is skipped (keep in sync with the
// lp-wall-away delay in landing.css, which uncovers the hero without JS)
const INTRO_DEADLINE_MS = 4000;

/**
 * Runs inline, before the hero paints, so the first frame is already the
 * wall and not a hero that gets covered. React never sees the spans: it
 * renders the wall as opaque HTML.
 */
export const INTRO_BOOT_SCRIPT = `(function () {
  try {
    if (
      location.hash ||
      sessionStorage.getItem("nuto:intro") ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;
    sessionStorage.setItem("nuto:intro", "1");
    var url = ${JSON.stringify(DEMO_URL)};
    var box = document.createElement("div");
    box.className = "lp-wall-box c-root";
    box.dataset.intro = "";
    for (var i = 0; i < url.length; i++) {
      var letter = document.createElement("span");
      letter.textContent = url[i];
      if (i >= ${NAME_AT} && i < ${NAME_AT + NAME.length}) letter.className = "lp-wall-name";
      else if (i >= ${MEANINGFUL[0]} && i < ${MEANINGFUL[1]}) letter.className = "lp-wall-key";
      box.appendChild(letter);
    }
    document.getElementById("${WALL_ID}").appendChild(box);
  } catch (e) {}
})();`;

export interface HeroParts {
  wall: HTMLElement;
  lockup: HTMLElement;
  /** Text and form under the name */
  body: HTMLElement;
  input: HTMLElement;
  output: HTMLElement;
}

const SPRING = "cubic-bezier(.2,.9,.2,1)";

const prefersCalm = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Collects animations and timers so a run can be dropped at any point. */
function createRun() {
  const animations: Animation[] = [];
  const timers: number[] = [];
  return {
    animate(
      element: Element,
      frames: Keyframe[],
      options: KeyframeAnimationOptions,
    ): Animation {
      const animation = element.animate(frames, options);
      animations.push(animation);
      return animation;
    },
    later(ms: number, callback: () => void) {
      timers.push(window.setTimeout(callback, ms));
    },
    cancel() {
      timers.forEach((timer) => window.clearTimeout(timer));
      animations.forEach((animation) => animation.cancel());
    },
  };
}

/**
 * Plays the intro if the boot script set it up. Returns a function that
 * stops it where it is; `clearWall` removes what's left on screen.
 */
export function playIntro({ wall, lockup, body }: HeroParts): () => void {
  const box = wall.querySelector<HTMLElement>("[data-intro]");
  if (!box) return () => {};
  if (performance.now() > INTRO_DEADLINE_MS) {
    clearWall(wall);
    return () => {};
  }

  const run = createRun();
  let stopped = false;
  box.style.animation = "none";

  const play = () => {
    if (stopped) return;
    const spans = [...box.querySelectorAll("span")];
    const boxes = spans.map((span) => span.getBoundingClientRect());
    const fontSize = parseFloat(getComputedStyle(box).fontSize);
    const bottom = wall.getBoundingClientRect().bottom;
    // Long enough to notice it's a URL, counting what hydration took
    const hold = Math.max(150, 1250 - performance.now());

    spans.forEach((span, i) => {
      if (boxes[i].top > bottom) return;
      if (i >= NAME_AT && i < NAME_AT + NAME.length) {
        run.animate(span, [{ opacity: 1 }, { opacity: 0 }], {
          duration: 1,
          delay: hold + 750,
          fill: "forwards",
        });
      } else {
        run.animate(
          span,
          [
            { opacity: 1, transform: "none" },
            { opacity: 0, transform: "scale(0)" },
          ],
          {
            duration: 340,
            delay: hold + Math.random() * 700,
            easing: "cubic-bezier(.6,0,.9,.4)",
            fill: "forwards",
          },
        );
      }
    });

    run.animate(
      box,
      [
        { backgroundColor: getComputedStyle(box).backgroundColor },
        { backgroundColor: "transparent" },
      ],
      { duration: 300, delay: hold + 700, fill: "forwards" },
    );

    // Each letter of the name flies from its place in the URL to the hero
    nameLetters(lockup).forEach((letter, i) => {
      const to = letter.getBoundingClientRect();
      const from = boxes[NAME_AT + i];
      const scale = fontSize / parseFloat(getComputedStyle(letter).fontSize);
      run.animate(
        letter,
        [
          {
            transform: `translate(${from.left - to.left}px, ${from.top - to.top + fontSize * 0.13}px) scale(${scale})`,
          },
          { transform: "none" },
        ],
        { duration: 900, delay: hold + 750 + i * 35, easing: SPRING, fill: "backwards" },
      );
    });
    run.animate(body, [{ opacity: 0 }, { opacity: 1 }], {
      duration: 500,
      delay: hold + 1100,
      fill: "backwards",
    });
    run.later(hold + 2200, () => {
      run.cancel();
      clearWall(wall);
    });
  };

  // Measure with Inter in place, but don't wait for it forever
  Promise.race([
    document.fonts.ready,
    new Promise((resolve) => setTimeout(resolve, 800)),
  ]).then(() => requestAnimationFrame(play));

  return () => {
    stopped = true;
    run.cancel();
  };
}

/**
 * Shrinks `url` into the short link. `onLand` runs when it reaches the
 * output, which should then show the result. Returns a function that stops
 * the animation where it is.
 */
export function playShrink(
  { wall, lockup, body, input, output }: HeroParts,
  url: string,
  onLand: () => void,
): () => void {
  clearWall(wall);
  if (prefersCalm()) {
    onLand();
    return () => {};
  }

  const run = createRun();
  const letters = [...url.slice(0, 600)];
  const count = letters.length;

  const box = document.createElement("div");
  box.className = "lp-wall-box c-root";
  const spans = letters.map((letter) => {
    const span = document.createElement("span");
    span.textContent = letter;
    box.appendChild(span);
    return span;
  });
  const height = body.offsetTop - 16;
  box.style.height = `${height}px`;
  wall.appendChild(box);

  // As big as fits in the name's place
  const width = box.clientWidth * 0.94;
  let fontSize = Math.min(150, Math.max(26, Math.sqrt((width * height) / (count * 0.46))));
  box.style.fontSize = `${fontSize}px`;
  while (box.scrollHeight > height && fontSize > 18) {
    fontSize *= 0.93;
    box.style.fontSize = `${fontSize}px`;
  }

  const from = input.getBoundingClientRect();
  const to = output.getBoundingClientRect();
  const boxes = spans.map((span) => span.getBoundingClientRect());

  const IN = 420; // one letter going up
  const STAGGER = 420;
  const OUT = 480; // one letter coming down
  const fallAt = 140 + STAGGER + IN + 260;
  const landAt = fallAt + OUT + 60;
  const nameBackAt = fallAt + OUT + 260;
  const total = nameBackAt + 480;

  run.animate(
    lockup,
    [
      { opacity: 1, transform: "none", easing: "ease-out" },
      { opacity: 0, transform: "scale(.985)", offset: 240 / total },
      { opacity: 0, transform: "scale(.985)", offset: (nameBackAt - 90) / total, easing: SPRING },
      { opacity: 1, transform: "none" },
    ],
    { duration: total },
  );

  spans.forEach((span, i) => {
    const at = i / count;
    const { left, top } = boxes[i];
    run.animate(
      span,
      [
        {
          opacity: 0,
          transform: `translate(${(from.left + 12 + from.width * 0.5 * at - left) * 0.25}px, ${(from.top - top) * 0.35}px) scale(.5)`,
        },
        { opacity: 1, transform: "none" },
      ],
      {
        duration: IN,
        delay: 140 + at * STAGGER,
        easing: "cubic-bezier(.2,.8,.2,1)",
        fill: "backwards",
      },
    );
    run.animate(
      span,
      [
        { opacity: 1, transform: "none" },
        { opacity: 1, offset: 0.6 },
        {
          opacity: 0,
          transform: `translate(${to.left + 8 + 90 * at - left}px, ${to.top + 18 - top}px) scale(${16 / fontSize})`,
        },
      ],
      {
        duration: OUT,
        delay: fallAt + (1 - at) * 260,
        easing: "cubic-bezier(.55,0,.85,.35)",
        fill: "forwards",
      },
    );
  });

  const fade = run.animate(output, [{ opacity: 1 }, { opacity: 0 }], {
    duration: 200,
    fill: "forwards",
  });
  run.later(landAt, () => {
    onLand();
    fade.cancel();
    run.animate(
      output,
      [
        { opacity: 0, transform: "translateY(-4px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 320, easing: SPRING },
    );
  });
  run.later(total + 40, () => {
    run.cancel();
    clearWall(wall);
  });

  return run.cancel;
}

export function clearWall(wall: HTMLElement): void {
  wall.replaceChildren();
}

/** The letters of the lockup in reading order: d, i, m, i, n, u, t, o. */
function nameLetters(lockup: HTMLElement): HTMLElement[] {
  return [...lockup.querySelectorAll<HTMLElement>("[data-letter]")];
}
