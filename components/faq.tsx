import * as React from "react";
import { Plus } from "lucide-react";
import { useT } from "@/app/i18n";

// The same items feed the landing's FAQPage JSON-LD, so the structured
// data always matches what visitors can read.
export function Faq() {
  const t = useT();
  return (
    <section id="faq" className="c-root scroll-mt-16 py-[clamp(64px,10vw,130px)]">
      <div className="grid gap-x-[6vw] gap-y-7 md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
        <h2 className="text-[clamp(38px,6vw,84px)] leading-none font-extrabold tracking-[-0.04em]">
          {t.faq.title}
        </h2>
        <div className="divide-y border-b">
          {t.faq.items.map(({ question, answer }) => (
            <details key={question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                <h3 className="text-[17px] font-semibold">{question}</h3>
                <Plus
                  aria-hidden
                  className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                />
              </summary>
              <p className="max-w-[64ch] pb-5 text-muted-foreground text-pretty">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
