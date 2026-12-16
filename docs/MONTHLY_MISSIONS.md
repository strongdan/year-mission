# Monthly missions — implementation plan

Year Mission is moving to a selectable sequence of personal experiments rather than an assigned annual program. The existing personal execution tools and historical data remain available; do not delete or repurpose their records.

## Initial library and preview

- Search and filter a library of more than 40 templates across eight categories, including separate flexibility, beginner yoga and mobility missions.
- Show twelve empty/selectable calendar placeholders, with January alcohol-free, February meditation and March morning light as optional ideas only.
- Default to the full calendar month; allow 7, 14, 21 or 30 days with explicit start and inclusive end dates.
- Preview and customize a daily target and a meaningful smaller action; link to existing guided routines where available.
- The initial preview deliberately does not claim to save a mission or a check-in.

Optional year-long **focus areas** group reusable monthly missions without automatically assigning them or prescribing their sequence. Starter areas include Calm & Confidence, Speaking & Expression, Guitar & Music, and Language Learning. Users may browse all missions or filter by focus; missions may belong to more than one area. A focus selection in the initial library is a preview, not a saved commitment.

## Persistent mission workflow (next implementation slice)

- Add isolated, user-owned canonical mission, daily check-in and assessment data with RLS, additive migration, date-only range validation, one primary active mission and an atomic/idempotent check-in path. Never overload existing profile preference or experiment rows in a way that risks lost updates or changes legacy analytics.
- Support planned, active, concluded and stopped missions; customizable actions, durations, start dates, replacement/stop without deleting history, and optional future placeholders.
- Support target, floor, and skipped/missed states without punitive streaks; unrecorded days remain unrecorded. A repeated check-in updates the same day, not an additional count.
- Show progress from actual daily evidence, including target and floor counts, days elapsed and completed missions, rather than conflating elapsed time with adherence.
- Offer optional beginning/end ratings (energy, mood, sleep, confidence, overall satisfaction), a reflection and a keep/change/stop decision. Carryover habits are voluntary, small, and separate from the current primary mission.
- Promote mission Today, Missions, Progress and More only once persistence is available and verified. Retain the old dashboard and all direct routes for Tasks, Coach, Routines, Advice, Confidence, Money, Upcoming, Reminders, Ideas, Settings and legacy Progress.
- Test date boundaries, concurrent/duplicate check-ins, authentication and cross-user isolation, replacement, early stop, assessment and optional carryover, old navigation, mobile layout, deployment and rollback.
- Existing coach, momentum and health integration should be connected only when the new workflow has validated evidence; do not invent automatic health measurements or require daily use of older tools.
