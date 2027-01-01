import { describe, expect, it } from "vitest";
import { required, email, minLength, maxLength, matches } from "../src/validators";

describe("validators", () => {
  it("checks required values and whitespace", () => {
    expect(required()("", {})).toBe("This field is required.");
    expect(required()("   ", {})).toBe("This field is required.");
    expect(required()("ok", {})).toBeUndefined();
    expect(required()(0, {})).toBeUndefined();
  });

  it("checks email addresses while allowing optional empty values", () => {
    expect(email()("person@example.com", {})).toBeUndefined();
    expect(email()("bad", {})).toBeTruthy();
    expect(email()("", {})).toBeUndefined();
  });

  it("checks length boundaries and optional values", () => {
    expect(minLength(3)("ab", {})).toBeTruthy();
    expect(minLength(3)("abc", {})).toBeUndefined();
    expect(maxLength(3)("abcd", {})).toBeTruthy();
    expect(maxLength(3)("abc", {})).toBeUndefined();
    expect(minLength(3)(undefined, {})).toBeUndefined();
  });

  it("checks patterns", () => {
    expect(matches(/^[0-9]+$/)("123", {})).toBeUndefined();
    expect(matches(/^[0-9]+$/)("abc", {})).toBeTruthy();
  });

  it("resets global regular expression state between validations", () => {
    const validator = matches(/^[0-9]+$/g);
    expect(validator("123", {})).toBeUndefined();
    expect(validator("123", {})).toBeUndefined();
  });

  it("supports custom messages", () => {
    expect(required("Please enter a name.")("", {})).toBe("Please enter a name.");
    expect(email("Email looks wrong.")("x", {})).toBe("Email looks wrong.");
  });
});
