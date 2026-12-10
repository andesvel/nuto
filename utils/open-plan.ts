import { detectApp } from "./in-app-detect";
import { decideOpen, type OpenDecision } from "./open-rule";

export type { EscapePage, OpenDecision } from "./open-rule";

/** How to send a visitor to a short link, from the user agent they send. */
export function openDecision(destination: string, userAgent: string): OpenDecision {
  return decideOpen(destination, detectApp(userAgent));
}
