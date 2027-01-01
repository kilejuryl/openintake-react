import { describe, expect, it } from "vitest";
import { required, email, minLength, maxLength, matches } from "../src/validators";
describe("validators", () => {
  it("checks required values", () => { expect(required()("", {})).toBe("This field is required."); expect(required()("ok", {})).toBeUndefined(); });
  it("checks email addresses", () => { expect(email()("person@example.com", {})).toBeUndefined(); expect(email()("bad", {})).toBeTruthy(); });
  it("checks length boundaries", () => { expect(minLength(3)("ab", {})).toBeTruthy(); expect(maxLength(3)("abcd", {})).toBeTruthy(); });
  it("checks patterns", () => { expect(matches(/^[0-9]+$/)("123", {})).toBeUndefined(); expect(matches(/^[0-9]+$/)("abc", {})).toBeTruthy(); });
});