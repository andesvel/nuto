import type { MobileOs } from "./browser-escape";
import { decideOpen } from "./open-rule";

/**
 * What a visitor goes through when they tap a Nuto link inside an app, in
 * the words of the landing's simulator. Derived from the rule that real
 * redirects follow, so the landing can't promise what Nuto doesn't do.
 */
export interface OpenOutcome {
  /**
   * - none: a redirect, nothing shows up in between
   * - maybe: the escape page leaves by itself, with a button as a backup
   * - tap: the escape page needs a tap
   * - menu: the app blocks everything; the page explains the way out
   */
  effort: "none" | "maybe" | "tap" | "menu";
  /** Where they end up */
  target: "app" | "safari" | "browser";
  /** The escape page also offers the destination's app directly */
  offersApp: boolean;
}

export function openOutcome(destination: string, os: MobileOs, appKey: string): OpenOutcome {
  const decision = decideOpen(destination, { os, inApp: { key: appKey, name: null } });
  if (decision.kind === "redirect") {
    return { effort: "none", target: targetOf(decision.location), offersApp: false };
  }
  return {
    effort: decision.auto ? "maybe" : decision.tap ? "tap" : "menu",
    target: targetOf(decision.auto ?? decision.tap?.url ?? ""),
    offersApp: decision.app !== null,
  };
}

function targetOf(url: string): OpenOutcome["target"] {
  if (url.includes(";package=")) return "app";
  return url.startsWith("x-safari-") ? "safari" : "browser";
}
