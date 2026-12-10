import * as React from "react";
import { Link } from "react-router";
import { ExternalLink } from "lucide-react";
import { Separator } from "@ui/separator";
import { localizedPath, useLocale, useT } from "@/app/i18n";

const REPORT_BUG_URL =
  "https://github.com/andesvel/nuto/issues/new?assignees=&labels=bug&template=bug_report.md&title=";

export default function Footer({ onLanding }: { onLanding?: boolean }) {
  return onLanding ? <LandingFooter /> : <PageFooter />;
}

function PageFooter() {
  return (
    <footer className="c-root w-full pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
      <div className="text-xs text-muted-foreground flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-center sm:text-left">
          <MadeBy />
        </p>

        <div className="h-4 flex items-center justify-center gap-2">
          <DisclaimerLink />
          <Separator orientation="vertical" />
          <PrivacyLink />
          <Separator orientation="vertical" />
          <ReportBugLink />
        </div>
      </div>
    </footer>
  );
}

/**
 * Continues the landing's closing section, on the same color. The page
 * starts with the name as big as it gets and ends with it as small.
 */
function LandingFooter() {
  return (
    <footer className="w-full bg-primary text-white">
      <div className="c-root flex flex-col items-start gap-x-7 gap-y-5 pb-[max(1.375rem,env(safe-area-inset-bottom))] text-sm sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
        <div className="flex flex-col items-start gap-x-5 gap-y-2.5 sm:flex-row sm:items-end">
          <span
            aria-hidden
            translate="no"
            className="relative pt-2 text-[26px] leading-none font-extrabold tracking-[-0.05em]"
          >
            <span className="absolute top-0 left-px text-[10px] leading-none tracking-[-0.02em]">
              dimi
            </span>
            nuto
          </span>
          <p>
            <MadeBy />
          </p>
        </div>
        <div className="flex flex-col items-start gap-x-5 gap-y-2.5 sm:flex-row sm:flex-wrap">
          <DisclaimerLink />
          <PrivacyLink />
          <ReportBugLink />
        </div>
      </div>
    </footer>
  );
}

function MadeBy() {
  const t = useT();
  return (
    <>
      {t.footer.madeBy}{" "}
      <Link
        to="https://reactrouter.com"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:underline"
      >
        React Router
        <ExternalLink className="ml-1 inline" size={14} />
      </Link>
    </>
  );
}

function DisclaimerLink() {
  const t = useT();
  const locale = useLocale();
  return (
    <Link
      to={localizedPath(locale, "/disclaimer")}
      viewTransition
      className="hover:underline"
    >
      {t.footer.disclaimer}
    </Link>
  );
}

function PrivacyLink() {
  const t = useT();
  const locale = useLocale();
  return (
    <Link
      to={localizedPath(locale, "/privacy")}
      viewTransition
      className="hover:underline"
    >
      {t.footer.privacy}
    </Link>
  );
}

function ReportBugLink() {
  const t = useT();
  return (
    <Link
      to={REPORT_BUG_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="hover:underline"
    >
      {t.footer.reportBug}
      <ExternalLink className="ml-1 inline" size={14} />
    </Link>
  );
}
