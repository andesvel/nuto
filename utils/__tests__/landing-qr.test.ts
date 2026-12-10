import { encode } from "uqr";
import { expect, it } from "vitest";
import {
  LANDING_QR_PATH,
  LANDING_QR_SIZE,
  LANDING_QR_URL,
} from "@/components/landing/qr-path";

// The path is hard-coded; a changed URL without a new path would print a
// code that opens something else
it("the landing's QR code opens the landing", () => {
  const { data, size } = encode(LANDING_QR_URL, { ecc: "M", border: 0 });
  let path = "";
  data.forEach((row, y) => {
    let x = 0;
    while (x < size) {
      let run = 0;
      while (row[x + run]) run++;
      if (run) path += `M${x} ${y}h${run}v1h-${run}z`;
      x += run || 1;
    }
  });
  expect(LANDING_QR_SIZE).toBe(size);
  expect(LANDING_QR_PATH).toBe(path);
});
