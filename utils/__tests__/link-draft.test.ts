import { afterEach, describe, expect, it, vi } from "vitest";
import { parseLinkDraft, saveLinkDraft, takeLinkDraft } from "../link-draft";

function fakeStorage() {
  const items = new Map<string, string>();
  return {
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => void items.set(key, value),
    removeItem: (key: string) => void items.delete(key),
  };
}

afterEach(() => vi.unstubAllGlobals());

describe("link draft", () => {
  it("hands the draft over once", () => {
    vi.stubGlobal("sessionStorage", fakeStorage());
    saveLinkDraft({ longUrl: "https://example.com/", shortCode: "abcd" });
    expect(takeLinkDraft()).toEqual({
      longUrl: "https://example.com/",
      shortCode: "abcd",
    });
    expect(takeLinkDraft()).toBeNull();
  });

  it("fills in the part the visitor left out", () => {
    vi.stubGlobal("sessionStorage", fakeStorage());
    saveLinkDraft({ shortCode: "mylink" });
    expect(takeLinkDraft()).toEqual({ longUrl: "", shortCode: "mylink" });
  });

  it("gives up quietly when storage is blocked", () => {
    vi.stubGlobal("sessionStorage", {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
    });
    expect(() => saveLinkDraft({ shortCode: "mylink" })).not.toThrow();
    expect(takeLinkDraft()).toBeNull();
  });

  it("ignores anything that isn't a draft", () => {
    expect(parseLinkDraft("{")).toBeNull();
    expect(parseLinkDraft("null")).toBeNull();
    expect(parseLinkDraft('"text"')).toBeNull();
    expect(parseLinkDraft('{"longUrl":1,"shortCode":[]}')).toBeNull();
    expect(parseLinkDraft("{}")).toBeNull();
  });
});
