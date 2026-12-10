// What someone typed on the landing, kept for the "New link" dialog that
// opens on the dashboard once they sign in. Session storage survives the
// round trip to GitHub or Google and goes away with the tab.

export interface LinkDraft {
  longUrl: string;
  shortCode: string;
}

const STORAGE_KEY = "nuto:link-draft";

export function saveLinkDraft(draft: Partial<LinkDraft>): void {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // storage blocked: they'll type it again
  }
}

/** Reads the draft and forgets it, so it's only offered once. */
export function takeLinkDraft(): LinkDraft | null {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    sessionStorage.removeItem(STORAGE_KEY);
    return parseLinkDraft(stored);
  } catch {
    return null;
  }
}

/** Null unless there's something worth prefilling. */
export function parseLinkDraft(json: string): LinkDraft | null {
  let value: unknown;
  try {
    value = JSON.parse(json);
  } catch {
    return null;
  }
  if (typeof value !== "object" || value === null) return null;
  const { longUrl, shortCode } = value as Record<string, unknown>;
  const draft = {
    longUrl: typeof longUrl === "string" ? longUrl : "",
    shortCode: typeof shortCode === "string" ? shortCode : "",
  };
  return draft.longUrl || draft.shortCode ? draft : null;
}
