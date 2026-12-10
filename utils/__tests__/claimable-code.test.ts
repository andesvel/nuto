import { describe, expect, it } from "vitest";
import { claimableCode } from "../claimable-code";
import { MAX_SHORT_CODE_LENGTH } from "../validate-link-input";

describe("claimableCode", () => {
  it("takes what the New link dialog would", () => {
    expect(claimableCode("miVideo2")).toBe("miVideo2");
    expect(claimableCode("a".repeat(MAX_SHORT_CODE_LENGTH))).not.toBeNull();
  });

  it.each([
    ["too short", "abc"],
    ["empty", ""],
    ["too long", "a".repeat(MAX_SHORT_CODE_LENGTH + 1)],
    ["reserved", "Dashboard"],
    ["a path", "video/extra"],
    ["encoded", "caf%C3%A9"],
    ["with a hyphen", "my-link"],
  ])("leaves out a code that's %s", (_, code) => {
    expect(claimableCode(code)).toBeNull();
  });
});
