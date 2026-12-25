import { beforeEach, describe, expect, jest, test } from "@jest/globals";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createFixPlan } from "./fixEngine";
import { makeSavedFix, readSavedFixes, writeSavedFixes, MOBILE_HISTORY_KEY } from "./fixStorage";

jest.mock("@react-native-async-storage/async-storage", () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
}));

const mockedStorage = jest.mocked(AsyncStorage);

describe("mobile saved-fix storage", () => {
  beforeEach(() => { jest.clearAllMocks(); });

  test("reads and validates saved fixes", async () => {
    const valid = makeSavedFix(createFixPlan("My Wi-Fi is down", "Technology"));
    mockedStorage.getItem.mockResolvedValueOnce(JSON.stringify([valid, { id: "bad" }, { ...valid, category: "Invalid" }]));
    expect(await readSavedFixes()).toEqual([valid]);
    expect(mockedStorage.getItem).toHaveBeenCalledWith(MOBILE_HISTORY_KEY);
  });

  test("ignores oversized saved-history payloads before parsing", async () => {
    mockedStorage.getItem.mockResolvedValueOnce("x".repeat(2_000_001));
    expect(await readSavedFixes()).toEqual([]);
  });

  test("returns an empty list for malformed JSON", async () => {
    mockedStorage.getItem.mockResolvedValueOnce("{bad json");
    expect(await readSavedFixes()).toEqual([]);
  });

  test("writes only validated records and caps history at 50", async () => {
    mockedStorage.setItem.mockResolvedValueOnce();
    const valid = makeSavedFix(createFixPlan("A problem", "Other"));
    const invalid = { ...valid, steps: [] };
    const records = Array.from({ length: 55 }, (_, index) => ({ ...valid, id: `fix-${index}` }));
    const result = await writeSavedFixes([...records, invalid]);
    expect(result).toBe(true);
    const [, serialized] = mockedStorage.setItem.mock.calls[0];
    expect(JSON.parse(serialized)).toHaveLength(50);
  });

  test("reports storage failures instead of claiming the fix was saved", async () => {
    mockedStorage.setItem.mockRejectedValueOnce(new Error("storage unavailable"));
    const valid = makeSavedFix(createFixPlan("A problem", "Other"));
    expect(await writeSavedFixes([valid])).toBe(false);
  });
});
