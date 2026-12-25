import { createFixPlan } from "./fixEngine";

describe("createFixPlan", () => {
  test("rejects empty problems", () => {
    expect(() => createFixPlan("   ", "Other")).toThrow("Describe the problem");
  });

  test("routes urgent hazards before ordinary category guidance", () => {
    const plan = createFixPlan("There is a gas leak in my kitchen", "Home & Repairs");
    expect(plan.urgency).toBe("High");
    expect(plan.title).toBe("Safety comes first");
    expect(plan.steps.join(" ")).toContain("Call 911");
  });

  test("builds money guidance based on category", () => {
    const plan = createFixPlan("I need help organizing my situation", "Money & Bills");
    expect(plan.title).toBe("A money problem you can work through");
    expect(plan.urgency).toBe("Medium");
  });

  test("trims and caps problem text and validates category", () => {
    const plan = createFixPlan(`  ${"x".repeat(2500)}  `, "not-a-category");
    expect(plan.problem).toHaveLength(2000);
    expect(plan.category).toBe("Other");
  });

  test("routes account problems to technology guidance", () => {
    const plan = createFixPlan("I cannot log in to my account", "Other");
    expect(plan.title).toBe("A simple tech troubleshooting path");
    expect(plan.watch.join(" ")).toContain("verification codes");
  });
});
