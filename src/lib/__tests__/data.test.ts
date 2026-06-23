import { describe, it, expect } from "vitest";
import {
  leads,
  students,
  renewals,
  funnelCounts,
  getLead,
  getStudent,
} from "@/lib/mock/data";
import { formatCNY, formatDate, daysUntil } from "@/lib/utils";

describe("mock data integrity", () => {
  it("has unique lead ids", () => {
    const ids = leads.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("students never consume more than their package hours", () => {
    for (const s of students) {
      expect(s.consumedHours).toBeLessThanOrEqual(s.packageHours);
    }
  });

  it("every renewal references an existing student", () => {
    for (const r of renewals) {
      expect(getStudent(r.studentId)).toBeDefined();
    }
  });
});

describe("funnelCounts", () => {
  it("returns the six conversion stages in order", () => {
    const f = funnelCounts();
    expect(f.map((x) => x.stage)).toEqual([
      "new",
      "assigned",
      "following",
      "trial_booked",
      "trial_done",
      "deal",
    ]);
  });

  it("counts match the underlying leads", () => {
    const f = funnelCounts();
    const deal = f.find((x) => x.stage === "deal");
    expect(deal?.count).toBe(leads.filter((l) => l.stage === "deal").length);
  });
});

describe("lookups", () => {
  it("getLead finds and misses correctly", () => {
    expect(getLead("L-1001")?.studentName).toBe("赵子轩");
    expect(getLead("nope")).toBeUndefined();
  });
});

describe("formatters", () => {
  it("formats CNY without decimals", () => {
    expect(formatCNY(19800)).toContain("19,800");
  });

  it("trims ISO datetime to date", () => {
    expect(formatDate("2026-06-25T16:00")).toBe("2026-06-25");
  });

  it("computes whole days until a date", () => {
    expect(daysUntil("2026-06-30", "2026-06-23")).toBe(7);
    expect(daysUntil("2026-06-20", "2026-06-23")).toBe(-3);
  });
});
