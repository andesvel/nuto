import { describe, expect, it } from "vitest";
import { luminanceOf, toneFor } from "@/components/landing/use-header-tone";

const tone = (hex: string, current?: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return toneFor(luminanceOf([r, g, b, 1]), current);
};

describe("header tone", () => {
  it("reads on every ground of the landing", () => {
    expect(tone("#ffffff")).toBe("dark");
    expect(tone("#181818")).toBe("light");
    expect(tone("#5a58ff")).toBe("light"); // brand
    expect(tone("#dddcff")).toBe("dark"); // /expires
    expect(tone("#b5b3ff")).toBe("dark"); // /clicks
    expect(tone("#16144a")).toBe("light"); // a bar of the chart
  });

  it("doesn't flicker on a ground where both work", () => {
    // #7c7c7c is about as far from white as from black
    expect(tone("#7c7c7c", "light")).toBe("light");
    expect(tone("#7c7c7c", "dark")).toBe("dark");
    expect(tone("#ffffff", "light")).toBe("dark");
  });
});
