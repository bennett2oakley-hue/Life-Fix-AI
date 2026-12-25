import AsyncStorage from "@react-native-async-storage/async-storage";
import type { FixPlan } from "./fixEngine";

export type SavedFix = FixPlan & {
  id: string;
  createdAt: string;
};

export const MOBILE_HISTORY_KEY = "life-fix-mobile-history";
export const MAX_SAVED_FIXES = 50;
const VALID_CATEGORIES = new Set([
  "Home & Repairs", "Money & Bills", "Work & Jobs", "Technology",
  "Travel", "Relationships", "Organization", "Other",
]);

function isString(value: unknown, max: number, allowEmpty = false): value is string {
  return typeof value === "string" && value.length <= max && (allowEmpty || value.trim().length > 0);
}

export function isSavedFix(value: unknown): value is SavedFix {
  if (!value || typeof value !== "object") return false;
  const item = value as Partial<SavedFix>;
  return isString(item.id, 100)
    && isString(item.createdAt, 40)
    && Number.isFinite(Date.parse(item.createdAt))
    && isString(item.problem, 2000)
    && typeof item.category === "string" && VALID_CATEGORIES.has(item.category)
    && (item.urgency === "Low" || item.urgency === "Medium" || item.urgency === "High")
    && isString(item.title, 160)
    && isString(item.summary, 1000, true)
    && Array.isArray(item.steps) && item.steps.length > 0 && item.steps.length <= 12
    && item.steps.every((step) => isString(step, 1000))
    && Array.isArray(item.watch) && item.watch.length <= 12
    && item.watch.every((entry) => isString(entry, 1000));
}

export async function readSavedFixes(): Promise<SavedFix[]> {
  const raw = await AsyncStorage.getItem(MOBILE_HISTORY_KEY);
  if (!raw || raw.length > 2_000_000) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isSavedFix).slice(0, MAX_SAVED_FIXES) : [];
  } catch {
    return [];
  }
}

export async function writeSavedFixes(fixes: SavedFix[]): Promise<boolean> {
  try {
    const safeFixes = fixes.filter(isSavedFix).slice(0, MAX_SAVED_FIXES);
    await AsyncStorage.setItem(MOBILE_HISTORY_KEY, JSON.stringify(safeFixes));
    return true;
  } catch {
    return false;
  }
}

export function makeSavedFix(plan: FixPlan): SavedFix {
  const randomPart = Math.random().toString(36).slice(2, 10);
  return {
    ...plan,
    id: `fix-${Date.now().toString(36)}-${randomPart}`,
    createdAt: new Date().toISOString(),
  };
}
