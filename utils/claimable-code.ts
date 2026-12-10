import { MAX_SHORT_CODE_LENGTH } from "./validate-link-input";
import { validateShortCode } from "./validate-short-code";

// The "New link" dialog asks for this many too
const MIN_LENGTH = 4;

/**
 * `code` if the "New link" dialog would take it as a short code, null
 * otherwise. Whether someone has it already is another matter.
 */
export function claimableCode(code: string): string | null {
  if (code.length < MIN_LENGTH || code.length > MAX_SHORT_CODE_LENGTH) return null;
  return validateShortCode(code).isValid ? code : null;
}
