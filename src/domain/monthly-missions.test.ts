import { describe, expect, it } from "vitest";
import { DEFAULT_MISSION_DURATION, MISSION_LIBRARY, MONTHLY_IDEAS, calendarMonthStart, filterMissionLibrary, missionWindow } from "./monthly-missions";

describe("monthly mission library", () => {
  it("has at least 40 unique, complete templates and valid optional suggestions", () => {
    expect(MISSION_LIBRARY.length).toBeGreaterThanOrEqual(40);
    expect(new Set(MISSION_LIBRARY.map((item) => item.id)).size).toBe(MISSION_LIBRARY.length);
    for (const item of MISSION_LIBRARY) {
      expect(item.action.trim()).not.toBe("");
      expect(item.floor.trim()).not.toBe("");
    }
    for (const id of Object.values(MONTHLY_IDEAS)) {
      expect(MISSION_LIBRARY.some((item) => item.id === id)).toBe(true);
    }
  });

  it("includes separate flexibility, yoga and mobility missions", () => {
    const ids = filterMissionLibrary("", "Movement").map((item) => item.id);
    expect(ids).toEqual(expect.arrayContaining(["daily-stretch", "yoga", "mobility"]));
    expect(filterMissionLibrary("  YOGA ").map((item) => item.id)).toContain("yoga");
  });

  it("defaults to a full calendar month with leap-year support", () => {
    expect(DEFAULT_MISSION_DURATION).toBe("calendar-month");
    expect(missionWindow("2027-01-01", DEFAULT_MISSION_DURATION)).toEqual({ start: "2027-01-01", end: "2027-01-31", days: 31 });
    expect(missionWindow("2028-02-01", DEFAULT_MISSION_DURATION).days).toBe(29);
    expect(missionWindow("2027-02-01", DEFAULT_MISSION_DURATION).days).toBe(28);
  });

  it("supports fixed durations inclusive of the start date, across boundaries", () => {
    expect(missionWindow("2026-12-28", 7).end).toBe("2027-01-03");
    expect(missionWindow("2027-03-10", 14).days).toBe(14);
    expect(missionWindow("2027-03-10", 21).end).toBe("2027-03-30");
    expect(missionWindow("2027-03-10", 30).end).toBe("2027-04-08");
  });

  it("rejects impossible dates, invalid months and partial calendar months", () => {
    expect(() => missionWindow("2027-02-30", 7)).toThrow();
    expect(() => missionWindow("2027-02-02", "calendar-month")).toThrow();
    expect(() => calendarMonthStart(2027, 13)).toThrow();
    expect(calendarMonthStart(2027, 1)).toBe("2027-01-01");
  });
});
