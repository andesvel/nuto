import { describe, expect, it } from "vitest";
import { openOutcome } from "../open-outcome";

const YOUTUBE = "https://www.youtube.com/watch?v=aqz-KE-bpKQ";
const WEBSITE = "https://example.com/";

describe("openOutcome", () => {
  it("goes straight to the app from Instagram on Android", () => {
    expect(openOutcome(YOUTUBE, "android", "instagram")).toEqual({
      effort: "none",
      target: "app",
      offersApp: false,
    });
    expect(openOutcome(WEBSITE, "android", "instagram").target).toBe("browser");
  });

  it("leaves Instagram by itself on iPhone and offers the app", () => {
    expect(openOutcome(YOUTUBE, "ios", "instagram")).toEqual({
      effort: "maybe",
      target: "browser",
      offersApp: true,
    });
    expect(openOutcome(WEBSITE, "ios", "instagram").offersApp).toBe(false);
  });

  it("needs a tap in Facebook on iPhone", () => {
    expect(openOutcome(WEBSITE, "ios", "facebook")).toMatchObject({
      effort: "tap",
      target: "safari",
    });
  });

  it("doesn't promise a way out where the app blocks it", () => {
    expect(openOutcome(YOUTUBE, "ios", "tiktok").effort).toBe("menu");
    expect(openOutcome(YOUTUBE, "android", "wechat").effort).toBe("menu");
  });

  it("only promises to try in TikTok on Android", () => {
    expect(openOutcome(YOUTUBE, "android", "tiktok")).toMatchObject({
      effort: "maybe",
      target: "app",
    });
  });

  it("has nothing to leave in apps that use the default browser", () => {
    expect(openOutcome(WEBSITE, "android", "twitter").effort).toBe("none");
  });
});
