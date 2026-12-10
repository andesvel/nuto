import * as React from "react";
import type { Locale } from "@/app/i18n";
import { Button } from "@/components/ui/button";
import { REPORT_LINK_URL } from "@/utils/report-urls";

function ReportAbuseButton({ children }: { children: React.ReactNode }) {
  return (
    <Button asChild>
      <a href={REPORT_LINK_URL} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    </Button>
  );
}

// Legal prose is written per language rather than split into strings.
export function DisclaimerContent({ locale }: { locale: Locale }) {
  return locale === "es" ? <DisclaimerEs /> : <DisclaimerEn />;
}

function DisclaimerEn() {
  return (
    <>
      <h1 className="text-3xl font-bold">Disclaimer</h1>

      <p className="text-sm text-muted-foreground">
        Nuto is a free, personal and non-commercial project. It is provided
        “as is”, without support, commitment to availability or guarantees of
        any kind.
      </p>

      <p className="text-sm text-muted-foreground">
        Short links are created by users. Nuto does not host the linked
        content and is not responsible for its legality, accuracy, or
        security. Using Nuto to link to content that is illegal, malicious
        (malware, phishing, scams) or infringes copyright (piracy), or to send
        spam, is strictly prohibited. Such links may be removed without
        notice.
      </p>

      <p className="text-sm text-muted-foreground">
        Instagram, TikTok, YouTube and the other apps and services named on
        this site belong to their owners. Nuto is not affiliated with them.
      </p>

      <div className="rounded-md border p-4 space-y-3">
        <h2 className="text-lg font-semibold">Report abuse</h2>
        <p className="text-sm text-muted-foreground">
          If you find a short link that leads to malware, phishing, spam or
          pirated content, please report it. You need a GitHub account, and
          the report is public.
        </p>
        <ReportAbuseButton>Report abuse</ReportAbuseButton>
      </div>

      <p className="text-xs text-muted-foreground">
        By using this site, you agree that its use is at your own risk and
        that you may be subject to local laws and the terms of the linked
        services.
      </p>
    </>
  );
}

function DisclaimerEs() {
  return (
    <>
      <h1 className="text-3xl font-bold">Aviso legal</h1>

      <p className="text-sm text-muted-foreground">
        Nuto es un proyecto personal, gratuito y sin fines comerciales. Se
        ofrece “tal cual”, sin soporte, sin compromiso de disponibilidad y sin
        garantías de ningún tipo.
      </p>

      <p className="text-sm text-muted-foreground">
        Los links cortos los crean los usuarios. Nuto no aloja el contenido
        enlazado y no se hace responsable de su legalidad, exactitud ni
        seguridad. Está estrictamente prohibido usar Nuto para enlazar
        contenido ilegal, malicioso (malware, phishing, estafas) o que infrinja
        derechos de autor (piratería), o para enviar spam. Esos links pueden
        eliminarse sin previo aviso.
      </p>

      <p className="text-sm text-muted-foreground">
        Instagram, TikTok, YouTube y las demás apps y servicios que se
        mencionan en este sitio son de sus dueños. Nuto no está afiliado a
        ellos.
      </p>

      <div className="rounded-md border p-4 space-y-3">
        <h2 className="text-lg font-semibold">Reportar abuso</h2>
        <p className="text-sm text-muted-foreground">
          Si encuentras un link corto que lleva a malware, phishing, spam o
          contenido pirata, repórtalo. Necesitas una cuenta de GitHub y el
          reporte queda público.
        </p>
        <ReportAbuseButton>Reportar abuso</ReportAbuseButton>
      </div>

      <p className="text-xs text-muted-foreground">
        Al usar este sitio, aceptas que lo haces bajo tu propio riesgo y que
        puedes estar sujeto a las leyes locales y a los términos de los
        servicios enlazados.
      </p>
    </>
  );
}
