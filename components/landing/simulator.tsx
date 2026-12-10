import * as React from "react";
import { useT } from "@/app/i18n";
import type { MobileOs } from "@/utils/browser-escape";
import { openOutcome } from "@/utils/open-outcome";

// Keys as utils/browser-escape.ts knows them
const APPS = [
  { key: "instagram", name: "Instagram" },
  { key: "tiktok", name: "TikTok" },
  { key: "facebook", name: "Facebook" },
  { key: "threads", name: "Threads" },
  { key: "twitter", name: "X" },
  { key: "linkedin", name: "LinkedIn" },
  { key: "snapchat", name: "Snapchat" },
  { key: "wechat", name: "WeChat" },
];

const PHONES: { os: MobileOs; name: string }[] = [
  { os: "ios", name: "iPhone" },
  { os: "android", name: "Android" },
];

const DESTINATIONS = [
  { url: "https://www.youtube.com/watch?v=aqz-KE-bpKQ", name: "YouTube" },
  { url: "https://open.spotify.com/track/4uLU6hMCjMI75M1A2tKUQC", name: "Spotify" },
  { url: "https://wa.me/15550100", name: "WhatsApp" },
  { url: "https://www.netflix.com/title/1", name: "Netflix" },
  // The visitor's own site, which has no app
  { url: "https://example.com/", name: null },
];

/**
 * "If they tap your link in [app] on [phone]...": fill in the sentence and
 * see what happens, worked out with the rule that real links follow.
 */
export function Simulator() {
  const t = useT().landing.showcase.simulator;
  const [app, setApp] = React.useState(0);
  const [phone, setPhone] = React.useState(0);
  const [destination, setDestination] = React.useState(0);

  const appName = APPS[app].name;
  const { url, name: destinationName } = DESTINATIONS[destination];
  const { effort, target, offersApp } = openOutcome(url, PHONES[phone].os, APPS[app].key);

  const toApp = target === "app" && destinationName !== null;
  const targetName = toApp
    ? t.targets.app(destinationName)
    : t.targets[target === "safari" ? "safari" : "browser"];
  const detail = [
    effort === "menu" ? t.details.menu(appName) : t.details[effort](appName, targetName),
    toApp && effort === "none" && t.noApp,
    offersApp && destinationName && t.offersApp(destinationName),
  ]
    .filter(Boolean)
    .join(" ");
  const lastStop = toApp
    ? destinationName
    : t.stops[target === "safari" ? "safari" : "browser"];

  return (
    <>
      <h3 className="lp-sentence" data-ink>
        <span>{t.inApp}</span>{" "}
        <Blank
          label={t.appLabel}
          value={app}
          onChange={setApp}
          options={APPS.map(({ name }) => name)}
        />{" "}
        <span>{t.onPhone}</span>{" "}
        <Blank
          label={t.phoneLabel}
          value={phone}
          onChange={setPhone}
          options={PHONES.map(({ name }) => name)}
        />{" "}
        <span>{t.goesTo}</span>{" "}
        <Blank
          label={t.destinationLabel}
          value={destination}
          onChange={setDestination}
          options={DESTINATIONS.map(({ name }) => name ?? t.yourSite)}
        />
      </h3>

      <div className="lp-route" aria-hidden>
        <span key={appName} translate="no">
          {appName}
        </span>
        <hr />
        <span translate="no">{`nuto.dev/${t.exampleCode}`}</span>
        <hr data-effort={effort} />
        <span key={lastStop}>{lastStop}</span>
      </div>

      <div className="lp-verdict" aria-live="polite">
        <div key={effort} className="lp-title">
          {t.verdicts[effort]}
        </div>
        <p key={detail}>{detail}</p>
      </div>
    </>
  );
}

function Blank({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  options: string[];
}) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
    >
      {options.map((option, i) => (
        <option key={option} value={i}>
          {option}
        </option>
      ))}
    </select>
  );
}
