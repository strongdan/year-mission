# Monthly missions — implementation plan

Year Mission is moving to a selectable sequence of personal experiments rather than an assigned annual program. The existing personal execution tools and historical data remain available; do not delete or repurpose their records.

## Initial library and preview

- Search and filter a library of more than 40 templates across eight categories, including separate flexibility, beginner yoga and mobility missions.
- Show twelve empty/selectable calendar placeholders, with January alcohol-free, February meditation and March morning light as optional ideas only.
- Default to the full calendar month; allow 7, 14, 21 or 30 days with explicit start and inclusive end dates.
- Preview and customize a daily target and a meaningful smaller action; link to existing guided routines where available.
- The initial preview deliberately does not claim to save a mission or a check-in.

Optional year-long **focus areas** group reusable monthly missions without automatically assigning them or prescribing their sequence. Starter areas include Calm & Confidence, Speaking & Expression, Guitar & Music, and Language Learning. Users may browse all missions or filter by focus; missions may belong to more than one area. A focus selection in the initial library is a preview, not a saved commitment.

## Focus-first onboarding (approved direction for the next slice)

The user should be able to begin without planning a full year. Onboarding must be deterministic and work without AI, API tokens, or external services. This describes the next slice, not implemented persistence.

1. **Choose a direction.** Pick a starter focus area, enter a custom focus, or skip directly to the mission library. Ask “What would you like to be able to do by the end of the year?” with one optional sentence.
2. **Choose a starting point.** Ask about present experience and practical time available. Keep these questions skippable; do not infer a psychological or health profile.
3. **Choose from a flexible library or create your own.** Browse established missions grouped by focus area, search all missions, or enter a custom mission with a title and daily action. A guitar example might start with chords or rhythm, then songs, fingerpicking or improvisation. A custom focus is equally supported and can reuse any library mission or a custom mission. Optional month placeholders remain blank unless the user chooses to fill them; never require twelve commitments. No AI-generated plans or onboarding calls.
4. **Pick the first mission.** Choose one action, a smaller fallback, and duration (full month by default; two weeks is an easy alternative). Confirm and save only after authenticated persistence is implemented.
5. **Begin.** Today shows the current action and one daily check-in once the persistence slice is ready. Avoid additional onboarding questions or compulsory assessments.
6. **Review and choose again.** At the end of the mission, optionally reflect and choose repeat, move to another mission, or change direction. Keep remaining months open and editable.

The focus is a direction, not a parallel streak or required schedule. Users can change or rename it, revise their outcome, keep prior evidence, revisit a skill, swap future missions, or do unrelated missions. They can start, stop, repeat, or shorten a mission by explicit choice; never rewrite past check-ins or automatically advance on a calendar deadline. The first screen should offer three equally valid choices: browse established focus areas, create a custom focus, or choose a standalone mission. The initial library preview does not save a chosen focus, a plan, or a check-in. No recording of audio is needed for speaking practice; if recording is personally useful, it is optional.

## Persistent mission workflow (next implementation slice)

- Add isolated, user-owned canonical mission, daily check-in and assessment data with RLS, additive migration, date-only range validation, one primary active mission and an atomic/idempotent check-in path. Never overload existing profile preference or experiment rows in a way that risks lost updates or changes legacy analytics.
- Support planned, active, concluded and stopped missions; customizable actions, durations, start dates, replacement/stop without deleting history, and optional future placeholders.
- Support target, floor, and skipped/missed states without punitive streaks; unrecorded days remain unrecorded. A repeated check-in updates the same day, not an additional count.
- Show progress from actual daily evidence, including target and floor counts, days elapsed and completed missions, rather than conflating elapsed time with adherence.
- Offer optional beginning/end ratings (energy, mood, sleep, confidence, overall satisfaction), a reflection and a keep/change/stop decision. Carryover habits are voluntary, small, and separate from the current primary mission.
- Promote mission Today, Missions, Progress and More only once persistence is available and verified. Retain the old dashboard and all direct routes for Tasks, Coach, Routines, Advice, Confidence, Money, Upcoming, Reminders, Ideas, Settings and legacy Progress.
- Test date boundaries, concurrent/duplicate check-ins, authentication and cross-user isolation, replacement, early stop, assessment and optional carryover, old navigation, mobile layout, deployment and rollback.
- Existing coach, momentum and health integration should be connected only when the new workflow has validated evidence; do not invent automatic health measurements or require daily use of older tools.

## Optional paid AI guidance (future roadmap idea, not MVP scope)

Keep focus selection, custom missions, deterministic onboarding, editable planning, daily check-ins, progress and manual adaptation fully usable without AI. Consider a separately priced, explicitly opted-in coaching add-on only after the core is useful and stable. Potential benefits: personalized mission suggestions, optional weekly/monthly reflections on actual check-ins, and suggested adjustments to difficulty, duration or next mission based on user-provided feedback. Proposals require user acceptance and never silently rewrite a plan, history or commitments. AI is not a clinician or diagnostic tool. Share only the minimum necessary data with explicit consent; avoid sending sensitive reflections or health data by default. Use bounded request sizes, quotas and usage caps, with no AI calls for check-ins or routine navigation. Validate demand, privacy, unit economics, pricing and support before building a paid tier; no billing integration, paid plan or new AI calls are authorized by this roadmap idea.
