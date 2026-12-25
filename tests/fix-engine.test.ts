import { describe, expect, test } from "bun:test";
import { createFix, readFixHistory, writeFixHistory, HISTORY_KEY, type Fix, type StorageLike } from "../src/lib/fix-engine";

function memoryStorage(initial: string | null = null): StorageLike & { value: string | null; key: string | null } {
  return {
    value: initial,
    key: initial === null ? null : HISTORY_KEY,
    getItem(key) { return key === this.key ? this.value : null; },
    setItem(key, value) { this.key = key; this.value = value; },
  };
}

describe("Life Fix engine", () => {
  test("creates a safety-first plan for urgent hazards", () => {
    const fix = createFix("I smell a gas leak in the kitchen", "Home & Repairs");
    expect(fix.urgency).toBe("High");
    expect(fix.title).toBe("Safety first");
    expect(fix.watch[0]).toContain("not an emergency service");
  });

  test("routes additional immediate-danger phrases to safety guidance", () => {
    for (const phrase of ["Someone is unconscious", "I think this is an overdose", "There is carbon monoxide", "Someone is not breathing", "I want to end my life", "I am choking"]) {
      const fix = createFix(phrase, "Other");
      expect(fix.urgency).toBe("High");
      expect(fix.title).toBe("Safety first");
    }
  });

  test("ignores oversized browser history payloads before parsing", () => {
    const storage = memoryStorage("x".repeat(2_000_001));
    expect(readFixHistory(storage)).toEqual([]);
  });

  test("rejects oversized or malformed saved-history records", () => {
    const valid = createFix("A valid test problem", "Other");
    const oversized = { ...valid, steps: Array.from({ length: 100 }, () => "step") };
    const invalidDate = { ...valid, createdAt: "not-a-date" };
    const oversizedDate = { ...valid, createdAt: "2".repeat(10000) };
    const storage = memoryStorage(JSON.stringify([valid, oversized, invalidDate, oversizedDate]));
    expect(readFixHistory(storage)).toEqual([valid]);
  });

  test("uses medium priority when text reveals a money problem without a selected category", () => {
    const fix = createFix("My rent is overdue", "Other");
    expect(fix.title).toBe("A money problem you can work through");
    expect(fix.urgency).toBe("Medium");
  });

  test("creates a money plan for bills and rent", () => {
    const fix = createFix("I cannot pay rent this month", "Other");
    expect(fix.title).toBe("A money problem you can work through");
    expect(fix.steps.join(" ")).toContain("Protect essentials first");
  });

  test("category selection produces a technology plan", () => {
    const fix = createFix("My device will not connect", "Technology");
    expect(fix.title).toBe("A simple tech troubleshooting path");
    expect(fix.watch.join(" ")).toContain("passwords");
  });

  test("trims and caps problem text", () => {
    const fix = createFix(`  ${"x".repeat(2100)}  `, "Other");
    expect(fix.problem.length).toBe(2000);
  });

  test("safely ignores malformed saved history", () => {
    const storage = memoryStorage(JSON.stringify([{ id: "broken" }, null, "not a fix"]));
    expect(readFixHistory(storage)).toEqual([]);
  });

  test("filters invalid records before writing history", () => {
    const storage = memoryStorage();
    const valid = createFix("A valid plan", "Other");
    const invalid = { ...valid, title: "x".repeat(1000) } as Fix;
    expect(writeFixHistory([valid, invalid], storage)).toBe(true);
    expect(readFixHistory(storage)).toEqual([valid]);
  });

  test("persists and restores valid history", () => {
    const storage = memoryStorage();
    const fix = createFix("My flight was cancelled", "Travel");
    expect(writeFixHistory([fix], storage)).toBe(true);
    expect(storage.key).toBe(HISTORY_KEY);
    expect(readFixHistory(storage)).toEqual([fix]);
  });

  test("returns false rather than crashing when storage is unavailable", () => {
    const storage = {
      getItem() { throw new Error("blocked"); },
      setItem() { throw new Error("quota exceeded"); },
    };
    expect(readFixHistory(storage)).toEqual([]);
    expect(writeFixHistory([] as Fix[], storage)).toBe(false);
  });
});
