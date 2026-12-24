import { describe, expect, it } from "vitest";
import { generatePassword, isStrongPassword, passwordChecks, passwordStrength } from "../password";

describe("passwordChecks", () => {
  it("reports each requirement separately", () => {
    expect(passwordChecks("abc")).toEqual({
      length: false,
      lower: true,
      upper: false,
      number: false,
      symbol: false,
    });
    expect(passwordChecks("Abcdef1!")).toEqual({
      length: true,
      lower: true,
      upper: true,
      number: true,
      symbol: true,
    });
  });
});

describe("isStrongPassword / passwordStrength", () => {
  it.each([
    ["", 0, false],
    ["abc", 1, false],
    ["abcdefghij", 1, false], // long but one kind
    ["abcdef12", 2, false], // two kinds
    ["Abcdef12", 3, true], // three kinds
    ["Abcdef12!xyz", 4, true], // four kinds and 12+ characters
    ["Abc1!", 1, false], // mixed but too short
  ])("%s → level %i, acceptable %s", (password, level, ok) => {
    expect(passwordStrength(password)).toBe(level);
    expect(isStrongPassword(password)).toBe(ok);
  });
});

describe("generatePassword", () => {
  it("is strong, 16 long by default, with every kind and no look-alike characters", () => {
    for (let i = 0; i < 50; i++) {
      const pw = generatePassword();
      expect(pw).toHaveLength(16);
      expect(isStrongPassword(pw)).toBe(true);
      expect(passwordStrength(pw)).toBe(4);
      expect(pw).not.toMatch(/[lIO01]/);
    }
  });
  it("differs each time and respects a longer length", () => {
    expect(generatePassword()).not.toBe(generatePassword());
    expect(generatePassword(24)).toHaveLength(24);
  });
  it("never goes below the minimum length", () => {
    expect(generatePassword(3).length).toBeGreaterThanOrEqual(8);
  });
});
