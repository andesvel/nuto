import * as React from "react";
import { Button } from "@ui/button";
import { useT } from "@/app/i18n";
import { ClicksScene, ExpiryScene, QrScene, TrappedScene } from "./scenes";
import { Simulator } from "./simulator";
import { Vault } from "./vault";

const LAST_SCENE = 5;
// Scroll between scenes, in screens (landing.css sizes the track to match)
const STEP = 0.75;

/**
 * What sets a Nuto link apart, one scene per screenful of scrolling: the
 * section stays put and changes color and content. On screens too short to
 * stay put, the chips switch scenes instead.
 */
export function Showcase() {
  const t = useT().landing.showcase;
  const track = React.useRef<HTMLElement>(null);
  const deck = React.useRef<HTMLDivElement>(null);
  const [scene, setScene] = React.useState(0);
  const [unlocked, setUnlocked] = React.useState(false);

  const isPinned = () => getComputedStyle(deck.current!).position === "sticky";
  const stepSize = () => deck.current!.offsetHeight * STEP;

  React.useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!isPinned()) return;
      const scrolled = -track.current!.getBoundingClientRect().top / stepSize();
      setScene(Math.max(0, Math.min(LAST_SCENE, Math.floor(scrolled + 0.12))));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const goTo = (next: number) => {
    if (!isPinned()) {
      setScene(next);
      return;
    }
    const top = track.current!.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (next + 0.2) * stepSize() });
  };

  // The padlock floods the section from wherever it's drawn
  const handleVault = React.useCallback((padlock: Element | null) => {
    if (padlock) {
      const from = padlock.getBoundingClientRect();
      const frame = deck.current!.getBoundingClientRect();
      deck.current!.style.setProperty("--x", `${from.left + from.width / 2 - frame.left}px`);
      deck.current!.style.setProperty("--y", `${from.top + from.height * 0.65 - frame.top}px`);
    }
    setUnlocked(padlock !== null);
  }, []);

  const wordIndex = Math.max(0, scene - 1);

  return (
    <section ref={track} id="how-it-works" className="lp-track">
      <div
        ref={deck}
        className="lp-deck"
        data-scene={scene}
        data-unlocked={unlocked || undefined}
      >
        <div className="lp-flood" />
        <div className="lp-flood-vault" />

        <div className="lp-cue c-root">
          <h2 className="text-[17px] font-semibold">{t.title}</h2>
          <div className="lp-url" data-ink aria-hidden translate="no">
            <span className="lp-url-old">youtube.com/watch</span>
            <span className="lp-url-new">
              <span>nuto.dev/</span>
              <span className="lp-slot">
                {t.words.map((word, i) => (
                  <b
                    key={word}
                    data-place={
                      i === wordIndex ? "here" : i < wordIndex ? "past" : undefined
                    }
                  >
                    {word}
                  </b>
                ))}
              </span>
            </span>
          </div>
          <div className="lp-chips" translate="no">
            {t.words.map((word, i) => (
              <button
                key={word}
                type="button"
                aria-pressed={scene === i + 1}
                onClick={() => goTo(i + 1)}
              >
                {`/${word}`}
              </button>
            ))}
          </div>
        </div>

        <div className="lp-scenes c-root">
          <Scene active={scene === 0}>
            <TrappedScene>
              <Button onClick={() => goTo(1)}>{t.trapped.action}</Button>
            </TrappedScene>
          </Scene>
          <Scene active={scene === 1} className="lp-scene-simulator">
            <Simulator />
          </Scene>
          <Scene active={scene === 2}>
            <ExpiryScene active={scene === 2} />
          </Scene>
          <Scene active={scene === 3}>
            <Vault active={scene === 3} onChange={handleVault} />
          </Scene>
          <Scene active={scene === 4}>
            <QrScene />
          </Scene>
          <Scene active={scene === 5}>
            <ClicksScene />
          </Scene>
        </div>
      </div>
    </section>
  );
}

function Scene({
  active,
  className = "",
  children,
}: {
  active: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <article className={`lp-scene ${className}`} data-active={active || undefined}>
      {children}
    </article>
  );
}
