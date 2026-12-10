import { customAlphabet } from "nanoid";

export function generateShortCode(length = 8) {
  const random = customAlphabet(
    "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVXYZ",
    length
  );
  return random();
}
