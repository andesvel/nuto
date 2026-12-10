import * as React from "react";
import { useT } from "@/app/i18n";
import { LANDING_QR_PATH, LANDING_QR_SIZE } from "./qr-path";

/** A video squeezed into an app's built-in browser. */
export function TrappedScene({ children }: { children: React.ReactNode }) {
  const t = useT().landing.showcase.trapped;
  return (
    <>
      <div>
        <h3 className="lp-title">{t.title}</h3>
        <p>{t.body}</p>
        {children}
      </div>
      <div className="lp-picture" aria-hidden>
        <div className="lp-webview">
          <div className="lp-webview-bar">
            <span>✕</span>
            <span>
              <span translate="no">youtube.com</span>
              <small>{t.browser}</small>
            </span>
            <span>•••</span>
          </div>
          <div className="lp-webview-page">
            {t.stuck}
            <span>{t.signIn}</span>
          </div>
        </div>
      </div>
    </>
  );
}

const COUNTDOWN = 9;

/** A countdown that ends in HTTP 410 Gone, like an expired link. */
export function ExpiryScene({ active }: { active: boolean }) {
  const t = useT().landing.showcase.expiry;
  const [left, setLeft] = React.useState(COUNTDOWN);

  React.useEffect(() => {
    if (!active) return;
    setLeft(COUNTDOWN);
    const timer = setInterval(() => setLeft((n) => Math.max(0, n - 1)), 1000);
    return () => clearInterval(timer);
  }, [active]);

  const title = left > 0 ? t.title : t.expired;
  return (
    <>
      <div>
        <h3 key={title} className="lp-title">
          {title}
        </h3>
        <p>{t.body}</p>
      </div>
      <div className="lp-picture" aria-hidden translate="no">
        <div key={left} className="lp-countdown">
          {left || 410}
        </div>
      </div>
    </>
  );
}

export function QrScene() {
  const t = useT().landing.showcase.qr;
  return (
    <>
      <div>
        <h3 className="lp-title">{t.title}</h3>
        <p>{t.body}</p>
      </div>
      <div className="lp-picture">
        <svg
          className="lp-qr"
          viewBox={`-2 -2 ${LANDING_QR_SIZE + 4} ${LANDING_QR_SIZE + 4}`}
          role="img"
          aria-label={t.label}
          shapeRendering="crispEdges"
        >
          <path d={LANDING_QR_PATH} />
        </svg>
      </div>
    </>
  );
}

// Made-up clicks per hour of the day; the text says so
const SAMPLE_HOURS = [
  2, 1, 1, 1, 1, 2, 4, 6, 9, 14, 18, 20, 16, 13, 12, 15, 19, 26, 34, 40, 33, 22, 12, 5,
];

export function ClicksScene() {
  const t = useT().landing.showcase.clicks;
  return (
    <>
      <div>
        <h3 className="lp-title">{t.title}</h3>
        <p>{t.body}</p>
      </div>
      <div className="lp-picture" aria-hidden>
        <div className="lp-bars">
          {SAMPLE_HOURS.map((clicks, hour) => (
            <i
              key={hour}
              style={{ height: `${clicks * 2.5}%`, transitionDelay: `${hour * 12}ms` }}
            />
          ))}
        </div>
      </div>
    </>
  );
}
