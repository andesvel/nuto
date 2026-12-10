import * as React from "react";
import { Link, useLocation } from "react-router";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { localizedPath, useLocale, useT } from "@/app/i18n";
import { cn } from "@/lib/utils";
import { claimableCode } from "@/utils/claimable-code";
import { saveLinkDraft } from "@/utils/link-draft";

export type ErrorKind = "linkNotFound" | "linkExpired" | "pageNotFound" | "unexpected";

/**
 * Laid out like the landing's hero: the status code where the name goes, as
 * big as it gets, and the address that failed on top of it. Rendered outside
 * ClerkProvider, so nothing here can use Clerk.
 */
export function ErrorPage({
  kind,
  status,
  children,
}: {
  kind: ErrorKind;
  status?: number;
  /** What broke, for unexpected errors */
  children?: React.ReactNode;
}) {
  const t = useT().errorPage;
  const locale = useLocale();
  const { pathname } = useLocation();
  // Left percent-encoded, so nobody can make this page say what they like
  const address = pathname.replace(/^\/p(?=\/)/, "");
  // A link that doesn't exist is one the visitor can have
  const code = kind === "linkNotFound" ? claimableCode(address.slice(1)) : null;

  return (
    <div className="flex min-h-dvh flex-col antialiased overflow-x-clip">
      <Header hideSession className="mb-0" />
      <main className="c-root flex grow flex-col">
        <div className="flex grow flex-col justify-center py-6">
          <p
            translate="no"
            className="truncate pb-[.28em] text-[clamp(22px,5.4vw,60px)] leading-tight font-extrabold tracking-[-0.04em]"
          >
            nuto.dev{address}
          </p>
          <p
            aria-hidden
            translate="no"
            className={cn(
              "-ml-[.03em] w-max select-none font-extrabold tracking-[-0.045em] text-primary",
              status
                ? "text-[min(70vw,540px,62svh)] leading-[.73]"
                : // A parenthesis is taller than a digit
                  "text-[min(50vw,360px,40svh)] leading-none",
            )}
          >
            {[...(status ? String(status) : ":(")].map((character, i) => (
              // Even the errors get shortened: the zeros end up tiny, and
              // until they do the code doesn't fit on a phone's screen
              <span
                key={i}
                className={
                  character === "0"
                    ? "text-[.2em] motion-safe:animate-[shorten_.6s_cubic-bezier(.5,0,.2,1.25)_.7s_backwards]"
                    : undefined
                }
              >
                {character}
              </span>
            ))}
          </p>
        </div>
        <div className="flex flex-col gap-x-[5vw] gap-y-5 pt-6 pb-9 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <h1 className="text-[clamp(25px,3vw,38px)] leading-[1.08] font-extrabold tracking-[-0.03em] text-balance">
              {t[kind].title}
            </h1>
            <p className="mt-2 max-w-[52ch] text-muted-foreground text-pretty">
              {code ? t.linkAvailable : t[kind].body}
            </p>
            {children}
          </div>
          <div className="flex shrink-0 flex-wrap gap-2.5">
            {code && (
              <Button asChild>
                <Link
                  to="/sign-up"
                  viewTransition
                  onClick={() => saveLinkDraft({ shortCode: code })}
                >
                  {t.createLink}
                </Link>
              </Button>
            )}
            <Button asChild variant={code ? "outline" : "default"}>
              <Link to={localizedPath(locale, "/")} replace viewTransition>
                {t.goHome}
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
