import * as React from "react";
import { flushSync } from "react-dom";
import { Button } from "@ui/button";
import { Input } from "@ui/input";
import { useT } from "@/app/i18n";

// Not a secret: the scene's own text gives it away
const DEMO_PASSWORD = "nuto";

const SHAKE = [0, -10, 9, -6, 4, 0].map((x) => ({ transform: `translateX(${x}px)` }));

type State = "locked" | "wrong" | "open";

/**
 * A password wall to play with. `onChange` gets the padlock when it opens
 * and null when it's locked again, which happens on leaving the scene.
 */
export function Vault({
  active,
  onChange,
}: {
  active: boolean;
  onChange: (padlock: Element | null) => void;
}) {
  const t = useT().landing.showcase.password;
  const [state, setState] = React.useState<State>("locked");
  const [value, setValue] = React.useState("");
  const padlock = React.useRef<SVGSVGElement>(null);
  const form = React.useRef<HTMLFormElement>(null);
  const input = React.useRef<HTMLInputElement>(null);

  const lock = React.useCallback(() => {
    setState("locked");
    setValue("");
    onChange(null);
  }, [onChange]);

  React.useEffect(() => {
    if (!active) lock();
  }, [active, lock]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim().toLowerCase() === DEMO_PASSWORD) {
      setState("open");
      onChange(padlock.current);
      input.current?.blur();
      return;
    }
    setState("wrong");
    input.current?.select();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    padlock.current?.animate(SHAKE, 420);
    form.current?.animate(SHAKE, 420);
  };

  const open = state === "open";
  const { title, body } = t[state];

  return (
    <>
      <div aria-live="polite">
        <h3 key={title} className="lp-title">
          {title}
        </h3>
        <p key={body}>{body}</p>
      </div>
      <div className="lp-picture lp-vault">
        <svg
          ref={padlock}
          className="lp-padlock"
          data-open={open || undefined}
          viewBox="0 0 200 222"
          aria-hidden
        >
          <path className="lp-padlock-shackle" d="M55 108V66a45 45 0 0 1 90 0v42" />
          <rect x="18" y="98" width="164" height="122" rx="24" fill="currentColor" />
          <path
            className="lp-padlock-hole"
            d="M100 138a15 15 0 0 1 8 27.6l4 22.4h-24l4-22.4A15 15 0 0 1 100 138z"
          />
        </svg>
        <div className="lp-vault-controls" data-open={open || undefined}>
          <form ref={form} onSubmit={handleSubmit} className="flex w-full gap-2">
            <Input
              ref={input}
              aria-label={t.label}
              placeholder={t.label}
              aria-invalid={state === "wrong" || undefined}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              className="border-[#55555e] bg-[#26262b] text-white placeholder:text-[#a9a9b2]"
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
            <Button type="submit" className="lp-scene-button">
              {t.enter}
            </Button>
          </form>
          <Button
            className="lp-scene-button"
            onClick={() => {
              flushSync(lock);
              input.current?.focus({ preventScroll: true });
            }}
          >
            {t.lockAgain}
          </Button>
        </div>
      </div>
    </>
  );
}
