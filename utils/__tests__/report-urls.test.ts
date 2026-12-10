import { describe, expect, it } from "vitest";
import { REPORT_BUG_URL, REPORT_LINK_URL } from "../report-urls";

// GitHub silently opens a blank issue when the template doesn't exist
const templates = Object.keys(
  import.meta.glob("../../.github/ISSUE_TEMPLATE/*.yml", {
    query: "?raw",
    exhaustive: true,
  }),
).map((path) => path.split("/").at(-1));

describe("report URLs", () => {
  it.each([REPORT_BUG_URL, REPORT_LINK_URL])("%s has its template", (url) => {
    expect(templates).toContain(new URL(url).searchParams.get("template"));
  });
});
