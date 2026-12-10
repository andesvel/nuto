import * as React from "react";
import { Button } from "@ui/button";
import { useT } from "@/app/i18n";
import { MAX_SHORT_CODE_LENGTH } from "@/utils/validate-link-input";
import { validateShortCode } from "@/utils/validate-short-code";
import { useStartLink } from "./use-start-link";

// The "New link" dialog asks for this many too
const MIN_LENGTH = 4;

/** The last word: an unfinished short link for the visitor to finish. */
export function Closing() {
  const t = useT().landing.closing;
  const startLink = useStartLink();
  const input = React.useRef<HTMLInputElement>(null);
  const [word, setWord] = React.useState("");
  const [tooShort, setTooShort] = React.useState(false);

  const { isReserved } = validateShortCode(word);
  const hint = isReserved ? t.reserved : tooShort ? t.tooShort : t.hint;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const short = word.length > 0 && word.length < MIN_LENGTH;
    setTooShort(short);
    if (!word || short || isReserved) input.current?.focus();
    else startLink({ shortCode: word });
  };

  return (
    <section id="start" className="lp-closing">
      <div className="c-root">
        <h2 className="lp-title">{t.title}</h2>
        <form onSubmit={handleSubmit} noValidate>
          <div className="lp-blank" translate="no">
            <label htmlFor="closing-word">nuto.dev/</label>
            <input
              ref={input}
              id="closing-word"
              placeholder={t.placeholder}
              maxLength={MAX_SHORT_CODE_LENGTH}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="go"
              aria-describedby="closing-hint"
              aria-invalid={isReserved || tooShort || undefined}
              value={word}
              onChange={(e) => {
                setWord(e.target.value.replace(/[^0-9a-z]/gi, ""));
                setTooShort(false);
              }}
            />
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2.5">
            <Button
              type="submit"
              className="bg-white text-[#2a28a8] hover:bg-white/90 focus-visible:ring-white/60"
            >
              {t.action}
            </Button>
            <span id="closing-hint" aria-live="polite">
              <span key={hint}>{hint}</span>
            </span>
          </div>
        </form>
      </div>
    </section>
  );
}
