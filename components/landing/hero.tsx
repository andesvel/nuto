import * as React from "react";
import { flushSync } from "react-dom";
import { useAuth } from "@clerk/react-router";
import { Button } from "@ui/button";
import { Input } from "@ui/input";
import { useT } from "@/app/i18n";
import { useNonce } from "@/app/nonce";
import { generateShortCode } from "@/utils/generate-short-code";
import { normalizeLongUrl } from "@/utils/validate-link-input";
import {
  DEMO_URL,
  INTRO_BOOT_SCRIPT,
  playIntro,
  playShrink,
  WALL_ID,
  type HeroParts,
} from "./hero-animation";
import { useStartLink } from "./use-start-link";

const BOOT_ID = "hero-boot";
const SHORT_PREFIX = "nuto.dev/";

type Result = {
  shortCode: string;
  /** Characters the long URL had */
  before: number;
  /** Null for the demo URL, which nobody wants to keep */
  longUrl: string | null;
};

/**
 * The name, huge, and a field that shortens whatever is pasted. The short
 * link is only a preview: it's created from the dashboard, once the visitor
 * has an account.
 */
export function Hero() {
  const t = useT();
  const { isSignedIn } = useAuth();
  const startLink = useStartLink();
  const nonce = useNonce();
  const [value, setValue] = React.useState("");
  const [result, setResult] = React.useState<Result | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const wall = React.useRef<HTMLDivElement>(null);
  const lockup = React.useRef<HTMLDivElement>(null);
  const body = React.useRef<HTMLDivElement>(null);
  const input = React.useRef<HTMLInputElement>(null);
  const output = React.useRef<HTMLOutputElement>(null);
  const stop = React.useRef<() => void>(() => {});

  // The boot script only runs when the server renders the page. Rendered by
  // a client-side navigation it would do nothing, so it's left out.
  const [hasBootScript] = React.useState(
    () => typeof document === "undefined" || document.getElementById(BOOT_ID) !== null,
  );

  const parts = (): HeroParts => ({
    wall: wall.current!,
    lockup: lockup.current!,
    body: body.current!,
    input: input.current!,
    output: output.current!,
  });

  React.useEffect(() => {
    stop.current = playIntro(parts());
    return () => stop.current();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const typed = value.trim();
    let longUrl: string | null = null;
    if (typed) {
      const normalized = normalizeLongUrl(typed);
      if (!normalized.ok) {
        setError(t.errors[normalized.error]);
        return;
      }
      longUrl = normalized.value;
    }

    setError(null);
    input.current?.blur();
    stop.current();
    const before = (typed || DEMO_URL).length;
    stop.current = playShrink(parts(), typed || DEMO_URL, () =>
      flushSync(() => setResult({ shortCode: generateShortCode(4), before, longUrl })),
    );
  };

  const shortLink = result && `${SHORT_PREFIX}${result.shortCode}`;

  return (
    <section id="hero" className="lp-hero">
      <div className="lp-lockup-area c-root">
        <div
          ref={lockup}
          role="img"
          aria-label={t.landing.hero.lockup}
          translate="no"
          data-ink
          className="lp-lockup"
        >
          <span className="lp-dimi">
            {[..."dimi"].map((letter, i) => (
              <span key={i} data-letter>
                {letter}
              </span>
            ))}
          </span>
          {[..."nuto"].map((letter, i) => (
            <span key={i} data-letter>
              {letter}
            </span>
          ))}
        </div>
      </div>

      <div ref={body} className="lp-hero-body c-root">
        <div>
          <h1 className="lp-title">{t.landing.hero.title}</h1>
          <p className="mt-2.5 max-w-[52ch] text-muted-foreground">
            {t.landing.hero.body}
          </p>
        </div>
        <div>
          <form onSubmit={handleSubmit} noValidate className="flex gap-2">
            <Input
              ref={input}
              type="text"
              inputMode="url"
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              aria-label={t.landing.hero.inputLabel}
              placeholder={t.landing.hero.placeholder}
              aria-invalid={error ? true : undefined}
              aria-describedby="hero-result"
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                setError(null);
              }}
            />
            <Button type="submit">{t.landing.hero.shorten}</Button>
          </form>
          <output ref={output} id="hero-result" className="lp-result">
            {error ? (
              <span key={error} className="text-destructive">
                {error}
              </span>
            ) : result ? (
              <React.Fragment key={shortLink}>
                <b translate="no" className="text-[17px] text-foreground">
                  {shortLink}
                </b>
                <span>{t.landing.hero.result(result.before, shortLink!.length)}</span>
                {result.longUrl && (
                  <button
                    type="button"
                    className="cursor-pointer text-foreground underline underline-offset-4"
                    onClick={() =>
                      startLink({ longUrl: result.longUrl!, shortCode: result.shortCode })
                    }
                  >
                    {isSignedIn
                      ? t.landing.hero.saveSignedIn
                      : t.landing.hero.saveSignedOut}
                  </button>
                )}
              </React.Fragment>
            ) : (
              <span>{t.landing.hero.hint}</span>
            )}
          </output>
        </div>
      </div>

      {/* Filled by the boot script and the animations, never by React */}
      <div
        ref={wall}
        id={WALL_ID}
        aria-hidden
        translate="no"
        className="lp-wall"
        suppressHydrationWarning
        dangerouslySetInnerHTML={EMPTY_HTML}
      />
      {hasBootScript && (
        <script
          id={BOOT_ID}
          nonce={nonce}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: INTRO_BOOT_SCRIPT }}
        />
      )}
    </section>
  );
}

const EMPTY_HTML = { __html: "" };
