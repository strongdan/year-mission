"use client";

import Link from "next/link";
import { useState } from "react";
import { calendarMonthStart, DEFAULT_MISSION_DURATION, filterMissionLibrary, FOCUS_AREAS, MISSION_CATEGORIES, MISSION_DURATIONS, MISSION_LIBRARY, MONTHLY_IDEAS, missionWindow, type FocusAreaId, type MissionCategory, type MissionDuration, type MissionTemplate } from "@/domain/monthly-missions";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const field = "min-h-11 w-full rounded-xl border border-zinc-700 bg-background p-2.5 text-sm text-foreground";
const panel = "rounded-2xl border border-zinc-800 p-4";

export function MissionLibrary({ initialYear }: { initialYear: number }) {
  const [year, setYear] = useState(initialYear);
  const [month, setMonth] = useState(1);
  const [duration, setDuration] = useState<MissionDuration>(DEFAULT_MISSION_DURATION);
  const [start, setStart] = useState(calendarMonthStart(initialYear, 1));
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<MissionCategory | undefined>(undefined);
  const [focusArea, setFocusArea] = useState<FocusAreaId | undefined>(undefined);
  const [selected, setSelected] = useState<MissionTemplate | null>(null);
  const [action, setAction] = useState("");
  const [floor, setFloor] = useState("");
  const shown = filterMissionLibrary(query, category, focusArea);
  const activeFocus = FOCUS_AREAS.find((item) => item.id === focusArea);

  function choose(item: MissionTemplate) {
    setSelected(item);
    setAction(item.action);
    setFloor(item.floor);
  }

  function chooseMonth(nextMonth: number, nextYear = year) {
    setMonth(nextMonth);
    setYear(nextYear);
    setStart(calendarMonthStart(nextYear, nextMonth));
  }

  let window: ReturnType<typeof missionWindow> | null = null;
  try {
    window = missionWindow(duration === "calendar-month" ? calendarMonthStart(year, month) : start, duration);
  } catch {
    // Incomplete date inputs are expected while editing.
  }

  return (
    <main className="space-y-5 p-4 pb-8">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Year Mission · Explore</p>
        <h1 className="text-3xl font-semibold tracking-tight">One mission at a time</h1>
        <p className="text-sm leading-relaxed text-zinc-400">Choose an experiment that matters to you. A calendar month is the default, but shorter missions count too.</p>
        <p className="rounded-xl border border-zinc-800 p-3 text-xs leading-relaxed text-zinc-400">Planning preview: nothing is saved or assigned automatically yet. Your existing plan and progress are unchanged.</p>
      </header>
      <section className={panel} aria-labelledby="year-heading">
        <div className="flex items-center justify-between gap-2">
          <h2 id="year-heading" className="font-semibold">Your year</h2>
          <div className="flex items-center gap-3 text-sm">
            <button type="button" className="min-h-11 min-w-11 rounded-xl border border-zinc-700" aria-label="Previous year" disabled={year <= 1900} onClick={() => chooseMonth(month, year - 1)}>−</button>
            <span>{year}</span>
            <button type="button" className="min-h-11 min-w-11 rounded-xl border border-zinc-700" aria-label="Next year" disabled={year >= 9998} onClick={() => chooseMonth(month, year + 1)}>+</button>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {MONTHS.map((name, index) => {
            const suggestion = MISSION_LIBRARY.find((item) => item.id === MONTHLY_IDEAS[index + 1]);
            return (
              <button key={name} type="button" onClick={() => chooseMonth(index + 1)} aria-pressed={month === index + 1} className={`min-h-20 rounded-xl border p-2 text-left ${month === index + 1 ? "border-zinc-400" : "border-zinc-800"}`}>
                <span className="block text-sm font-medium">{name.slice(0, 3)}</span>
                <span className="mt-1 block text-[11px] leading-tight text-zinc-500">{suggestion ? "Idea: " + (index === 0 ? "Dry January" : suggestion.title) : "Open"}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-xs text-zinc-500">These are optional starting ideas, never a prescribed plan.</p>
        {MONTHLY_IDEAS[month] && (
          <button type="button" className="mt-2 min-h-11 text-left text-sm underline underline-offset-4" onClick={() => { const item = MISSION_LIBRARY.find((candidate) => candidate.id === MONTHLY_IDEAS[month]); if (item) choose(item); }}>Preview this month’s suggested mission</button>
        )}
      </section>
      {selected && (
        <section className={panel} aria-labelledby="preview-heading">
          <h2 id="preview-heading" className="text-xl font-semibold">{selected.title}</h2>
          <p className="mt-1 text-xs text-zinc-500">{selected.category} · Mission preview</p>
          <div className="mt-4 space-y-3">
            <label className="block text-sm">Duration
              <select className={field} value={String(duration)} onChange={(event) => { const value = event.target.value; const next = MISSION_DURATIONS.find((option) => String(option) === value); if (next !== undefined) setDuration(next); }}>
                {MISSION_DURATIONS.map((option) => <option key={option} value={String(option)}>{option === "calendar-month" ? "Full calendar month (default)" : option + " days"}</option>)}
              </select>
            </label>
            {duration !== "calendar-month" && <label className="block text-sm">Start date<input className={field} type="date" value={start} onChange={(event) => setStart(event.target.value)} /></label>}
            <p className="text-sm text-zinc-400">{window ? `${window.days} days · ${window.start} to ${window.end}` : "Choose a valid start date."}</p>
            <label className="block text-sm">Daily target<textarea className={field} rows={3} value={action} maxLength={500} onChange={(event) => setAction(event.target.value)} /></label>
            <label className="block text-sm">Small version for difficult days<textarea className={field} rows={2} value={floor} maxLength={300} onChange={(event) => setFloor(event.target.value)} /></label>
            {selected.id === "dry-january" && <p className="text-xs leading-relaxed text-zinc-400">If you drink heavily or might experience alcohol withdrawal, seek medical advice before stopping suddenly.</p>}
            {selected.routineHref && <Link className="inline-flex min-h-11 items-center text-sm underline underline-offset-4" href={selected.routineHref}>Open existing guided routine</Link>}
            <p className="text-xs text-zinc-500">This preview does not create a saved mission or daily obligation.</p>
          </div>
        </section>
      )}
      <section className={panel} aria-labelledby="focus-heading">
        <h2 id="focus-heading" className="text-xl font-semibold">Year-long focus areas</h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">Choose a direction and explore related monthly missions. Repeat, mix, or choose your own order. No focus is required.</p>
        <label className="mt-3 block text-sm">Focus area
          <select className={field} value={focusArea ?? ""} onChange={(event) => {
            setFocusArea(FOCUS_AREAS.find((item) => item.id === event.target.value)?.id);
            setCategory(undefined);
          }}>
            <option value="">All focus areas</option>
            {FOCUS_AREAS.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
          </select>
        </label>
        {activeFocus && <p className="mt-3 text-sm leading-relaxed text-zinc-300">{activeFocus.description} {activeFocus.missionIds.length} related missions.</p>}
      </section>
      <section aria-labelledby="library-heading" className="space-y-3">
        <div>
          <h2 id="library-heading" className="text-xl font-semibold">Mission library</h2>
          <p className="mt-1 text-xs text-zinc-500">Explore {MISSION_LIBRARY.length} optional challenges.</p>
        </div>
        <label className="block text-sm">Search missions<input className={field} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try guitar, storytelling or breathing" /></label>
        <label className="block text-sm">Category
          <select className={field} value={category ?? ""} onChange={(event) => setCategory(MISSION_CATEGORIES.find((item) => item === event.target.value))}>
            <option value="">All categories</option>
            {MISSION_CATEGORIES.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <p className="text-xs text-zinc-500" aria-live="polite">{shown.length} matching missions</p>
        {shown.map((item) => (
          <article key={item.id} className={panel}>
            <p className="text-xs text-zinc-500">{item.category}</p>
            <h3 className="mt-1 font-medium">{item.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-zinc-400">{item.action}</p>
            <button className="mt-2 min-h-11 rounded-xl border border-zinc-700 px-3 text-sm" type="button" onClick={() => { choose(item); document.getElementById("year-heading")?.scrollIntoView({ behavior: "smooth", block: "start" }); }}>{selected?.id === item.id ? "Preview again" : "Preview mission"}</button>
          </article>
        ))}
      </section>
    </main>
  );
}
