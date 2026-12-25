export type FixPlan = {
  problem: string;
  category: string;
  urgency: "Low" | "Medium" | "High";
  title: string;
  summary: string;
  steps: string[];
  watch: string[];
};

export const MAX_PROBLEM_LENGTH = 2000;

const CATEGORIES = [
  "Home & Repairs",
  "Money & Bills",
  "Work & Jobs",
  "Technology",
  "Travel",
  "Relationships",
  "Organization",
  "Other",
] as const;

export type FixCategory = (typeof CATEGORIES)[number];

export function createFixPlan(problem: string, category: string): FixPlan {
  const normalized = problem.trim().slice(0, MAX_PROBLEM_LENGTH);
  if (!normalized) throw new Error("Describe the problem before building a plan.");
  const safeCategory = CATEGORIES.includes(category as FixCategory) ? category : "Other";
  const text = normalized.toLowerCase();

  // Conservative keyword routing. This is a guardrail, not a complete emergency detector.
  const urgent = /\b(fire|gas leak|smoke|electrical spark|carbon monoxide|danger|serious bleeding|bleeding heavily|self[- ]harm|suicid(?:e|al)|poison(?:ed|ing)?|overdose|unconscious|not breathing|can\x27t breathe|cannot breathe|choking|seizure|heart attack|stroke|violence|being attacked|being threatened|threatening me|kill myself|end my life|want to die|hurt myself|harm myself)\b/.test(text);
  const money = safeCategory === "Money & Bills" || /\b(bill|rent|debt|money|payment|cash)\b/.test(text);
  const home = safeCategory === "Home & Repairs" || /\b(leak|plumb|toilet|sink|water heater|roof|wall|door|electric|breaker)\b/.test(text);
  const tech = safeCategory === "Technology" || /\b(phone|computer|wifi|internet|app|password|account|login)\b/.test(text);
  const work = safeCategory === "Work & Jobs" || /\b(job|work|resume|interview|employer|boss)\b/.test(text);
  const travel = safeCategory === "Travel" || /\b(hotel|flight|trip|travel|reservation|airport)\b/.test(text);

  if (urgent) {
    return {
      problem: normalized, category: safeCategory, urgency: "High", title: "Safety comes first",
      summary: "Your description may involve immediate danger. Do not use this app to assess or manage an emergency.",
      steps: [
        "Stop the activity and move away from the hazard if you can do so safely.",
        "Call 911 in the United States (or your local emergency number) if anyone may be in immediate danger.",
        "Follow instructions from emergency responders or the relevant utility or poison-control service.",
        "Do not return to the hazard until qualified responders say it is safe.",
      ],
      watch: ["This keyword check can miss emergencies. If you are unsure, contact emergency services. Life Fix AI is not an emergency service."],
    };
  }

  if (money) return {
    problem: normalized, category: safeCategory, urgency: "Medium", title: "A money problem you can work through",
    summary: "Start by protecting essentials, confirming the facts, and contacting the company before the situation escalates.",
    steps: [
      "Write down the amount due, due date, current balance, and consequence of missing the payment.",
      "Prioritize essentials such as housing, utilities, food, transportation, and necessary medical needs.",
      "Contact the biller and ask about hardship plans, extensions, payment arrangements, or fee waivers.",
      "Record the representative, date, and any agreement; ask for written confirmation.",
    ],
    watch: ["Avoid high-cost borrowing when a payment arrangement or assistance program may be available.", "Do not share account passwords, PINs, or verification codes."],
  };

  if (home) return {
    problem: normalized, category: safeCategory, urgency: "Low", title: "Troubleshoot it without making it worse",
    summary: "Start with safe observations before buying parts or attempting a repair.",
    steps: [
      "If there may be a hazard, stop and shut off the relevant supply only if you can do so safely.",
      "Document what is happening and look for obvious external signs without opening equipment or touching wiring.",
      "Check the manufacturer's instructions for safe, user-level troubleshooting.",
      "If gas, electrical wiring, structural damage, or specialized tools are involved, stop and contact a qualified professional.",
    ],
    watch: ["Never work on live wiring, gas equipment, or unstable structures.", "If there is smoke, fire, a gas odor, or immediate danger, leave and contact emergency services."],
  };

  if (tech) return {
    problem: normalized, category: safeCategory, urgency: "Low", title: "A simple tech troubleshooting path",
    summary: "Narrow the issue down with low-risk checks, one at a time.",
    steps: [
      "Restart the affected app or device and check whether the issue remains.",
      "Check the connection, available storage, permissions, updates, and account status.",
      "Try the same action on another trusted device or network to isolate the cause.",
      "Use the service's official recovery or support process if an account is involved.",
    ],
    watch: ["Never share passwords, one-time verification codes, or recovery phrases.", "Avoid installing unknown apps or remote-access tools to fix an account issue."],
  };

  if (work) return {
    problem: normalized, category: safeCategory, urgency: "Low", title: "Turn the work problem into a next move",
    summary: "Clarify the outcome you need, then choose one manageable action.",
    steps: [
      "Define the immediate outcome: a job lead, interview, conversation, deadline, or resolution.",
      "Gather relevant documents and write down the key dates and facts.",
      "Take one direct action, such as applying, following up, asking a clear question, or documenting the issue.",
      "Keep a brief record of who you contacted and what happens next.",
    ],
    watch: ["Do not send sensitive personal or financial information to an unverified employer or recruiter."],
  };

  if (travel) return {
    problem: normalized, category: safeCategory, urgency: "Low", title: "Get the travel problem under control",
    summary: "Separate what needs attention now from what can wait until you are safe.",
    steps: [
      "Confirm the booking details, time, location, and exact problem.",
      "Contact the official provider through its verified website or app.",
      "Keep receipts, confirmation numbers, screenshots, and notes from representatives.",
      "If stranded or unsafe, prioritize a safe place and transportation before cost optimization.",
    ],
    watch: ["Do not share payment details through unsolicited calls, texts, or links."],
  };

  return {
    problem: normalized, category: safeCategory, urgency: "Low", title: "A practical plan for your problem",
    summary: "Break the situation into smaller actions, starting with the safest and simplest option.",
    steps: [
      "Write down what is happening, what changed, and the outcome you need.",
      "Identify the lowest-risk action you can take without spending money.",
      "Try one change at a time and check whether it improves the situation.",
      "If the problem involves danger or requires specialist knowledge, stop and seek qualified help.",
    ],
    watch: ["Do not spend money before confirming it is necessary.", "If the situation becomes unsafe, stop and get appropriate help."],
  };
}
