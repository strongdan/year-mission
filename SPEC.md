# Year Mission — SPEC.md

## December 2026 direction: selectable monthly missions

The primary experience is transitioning to one self-chosen mission at a time, normally a full calendar month with 7, 14, 21 and 30-day alternatives. A library of 40+ reusable templates, editable daily targets and minimum actions, and twelve optional monthly placeholders replace prescribed annual challenges. Flexibility, yoga and mobility are separate choices. No mission is assigned automatically.

Optional year-long **focus areas** group reusable monthly missions without automatically assigning them or prescribing their sequence. Starter areas include Calm & Confidence, Speaking & Expression, Guitar & Music, and Language Learning. Users may browse all missions or filter by focus; missions may belong to more than one area. A focus selection in the initial library is a preview, not a saved commitment.

The initial release adds an explicitly labeled library and planning preview; the existing Today dashboard stays in place until authenticated persistence, check-ins, reviews and mission history are ready. The target navigation is Today, Missions, Progress and More; existing tools, data and direct routes remain accessible under More/legacy dashboard. Existing principles on non-punitive momentum, floors, privacy and deterministic state continue to apply. Where this direction conflicts with older screen descriptions below, this section controls the mission-first transition. See [Monthly Missions](docs/MONTHLY_MISSIONS.md) for scope and release gates.

## Purpose

Year Mission is a private, mobile-first personal execution system for a one-year plan across four domains:

- Money
- Body
- Home
- Career

The app exists to help the user **actually do the right things, in the right order, long enough for meaningful change to occur**.

It is not primarily a habit tracker, productivity dashboard, or conventional to-do list.

The main product question is:

> What is the highest-value realistic thing to do next?

The app should reduce cognitive load, prevent backlog overwhelm, and turn intentions into concrete execution.

---

## Product Principles

### 1. Accumulation over intensity

The year succeeds through consistent, imperfect progress.

Do not design around perfect days, perfect streaks, or maximal adherence.

### 2. Never make the user feel behind

Avoid:

- giant overdue lists
- red overdue counters
- broken-streak shame
- punitive scoring
- excessive reminders
- walls of unfinished tasks

When a plan slips, help determine the next useful move.

### 3. Reduce choice near execution

The closer the user gets to doing something, the fewer options should be visible.

Conceptually:

```text
Annual goals
    ↓
Season
    ↓
Monthly focus
    ↓
This Week
    ↓
Today
    ↓
Now
```

At **Now**, normally recommend one action.

### 4. Tasks are commitments, not intentions

Capturing an idea must not automatically make it an active obligation.

Use:

```text
Inbox → This Week → Today → Done
```

Projects and an Ideas/Later area may exist, but neither should clutter Today.

### 5. Planning must lead to action

Once the next physical action is sufficiently clear, additional planning should receive diminishing priority.

The Coach should be able to say:

> The next action is already clear. More planning is unlikely to help right now.

### 6. AI advises; application code owns state

AI may recommend, rank, summarize, decompose, and propose changes.

AI must not receive unrestricted database mutation capability.

Meaningful changes follow:

```text
AI proposal → validation → user approval when appropriate → application code → database
```

### 7. Optimize for real-world outcomes, not engagement

A successful interaction may last 30 seconds.

Closing the app and doing the task is a positive outcome.

---

# 1. Target Platform

Primary:

- iPhone

Secondary:

- desktop browser
- mobile browser

Build as:

- Next.js
- TypeScript
- Progressive Web App
- mobile-first responsive UI
- standalone installable PWA

Deployment:

- Vercel

Database and auth:

- Supabase PostgreSQL
- Supabase Auth
- Google OAuth

External task integration:

- Google Tasks API

AI:

- provider abstraction
- initially OpenAI
- inexpensive model for parsing/classification
- stronger small model for coaching

Do not make the core domain logic dependent on one model vendor.

---

# 2. Primary Navigation

Keep primary navigation small.

Recommended:

- Today
- Tasks
- Progress
- Coach

Secondary features such as planning, settings, reviews, experiments, or insights should not compete for primary navigation.

---

# 3. Today Screen

This is the most important screen.

The user should spend most app time here.

Show:

1. current season
2. current monthly focus
3. Weekly Win
4. Big Four status
5. approximately 3–5 Today tasks
6. `What Should I Do?`
7. Minimum/Floor option when appropriate

Do not show the full backlog.

Do not show every metric.

Do not turn Today into a dashboard.

---

# 4. Four Domains

Initial domains:

## Money

Primary annual objective:

Reduce expensive consumer debt as aggressively and sustainably as practical.

## Body

Primary annual objectives:

- alcohol-free
- lose 20+ lb
- improve strength
- improve aerobic fitness

## Home

Primary annual objective:

Prepare the house to be sellable/list-ready.

## Career

Primary annual objective:

Develop enough demonstrated competence and career evidence that employability feels grounded in evidence rather than hope.

The labels and objectives must be editable.

---

# 5. Annual Structure

Initial seasonal structure:

## Season 1 — Stabilize

Approx. August–October

Themes:

- sobriety
- baseline
- environment
- financial control

## Season 2 — Build

Approx. November–January

Themes:

- strength
- decluttering
- technical evidence

## Season 3 — Transform

Approx. February–April

Themes:

- nutrition
- cardio
- high-value house projects

## Season 4 — Convert

Approx. May–August

Themes:

- professional market-readiness
- house completion
- financial sprint
- consolidation

Do not hard-code the app permanently around these exact dates or names.

---

# 6. Weekly System

The weekly operating system matters more than the annual plan.

Default Big Four:

## Body

2 intentional workouts

## Money

1 focused money review/action

## Home

1 focused house block

## Career

1 focused career/technical block

Track whether each was completed during the week.

Do not turn every optional wellness activity into a required habit.

---

# 7. Weekly Win

Each week may contain one high-impact outcome:

`Weekly Win`

Examples:

- clear garage workbench
- make major debt payment
- ship meaningful technical feature
- finish a specific house repair

The Weekly Win should be visible on Today and in the weekly review.

It should carry more significance than arbitrary microtasks.

---

# 8. Task Model

Core flow:

```text
Inbox → This Week → Today → Done
```

Additional state may include:

- backlog
- in_progress
- dropped

## Today limit

Default maximum:

5 intentional tasks

When Today is full, adding another task should require deliberate replacement or explicit override.

## This Week limit

Recommended:

approximately 10–12 meaningful tasks

Do not enforce this as a brittle hard rule initially, but warn against overload.

---

# 9. Task Fields

Suggested minimum task fields:

```text
id
user_id
project_id nullable
domain
title
notes nullable
status
estimated_minutes nullable
impact
scheduled_date nullable
due_date nullable
weekly_commitment boolean
weekly_win boolean
defer_count
created_at
updated_at
completed_at nullable
```

Do not over-model before actual usage justifies it.

---

# 10. Task Events

Maintain useful task history.

Suggested table:

```text
task_events
```

Fields:

```text
id
user_id
task_id
event_type
event_data jsonb
created_at
```

Useful events:

- created
- scheduled
- started
- deferred
- resized
- avoidance_recorded
- completed
- dropped

This history enables later self-knowledge without requiring sophisticated analytics in V1.

---

# 11. Deferral and Friction

Repeated deferral is information.

When a meaningful task is ignored or deferred, provide an optional low-friction reason:

- Too big
- No energy
- Forgot
- Blocked
- Don't know how
- Not important
- Just avoiding it
- Something else

Do not require a journal entry.

Persist the reason as task history.

---

# 12. "I Don't Want to Do This"

Provide a first-class task action:

> I don't want to do this

Then ask what is getting in the way.

Suggested responses:

### Too big

Offer to reduce or split the task.

### Don't know how

Offer Coach help or a concrete research step.

### No energy

Offer a smaller version or different task.

### Not important

Offer to drop or park the task.

### Blocked

Record the blocker.

### Just avoiding it

Offer a short starting session, such as 10 minutes.

---

# 13. What Should I Do?

This is a core product feature.

The user may optionally provide:

- available time
- energy: low / medium / high

The app should return ONE recommended task.

Example:

> **Fill one donation box from the garage**
>
> 20 minutes · Home
>
> Home is this month's focus, and this task has already been deferred twice.

Actions:

- Start
- Give me something else
- I don't want to do this
- Why this?

Do not return a list of ten recommendations.

---

# 14. Initial Sequencing Logic

Keep V1 sequencing intentionally simple and deterministic.

Prioritize approximately:

1. Weekly Win
2. important time-sensitive obligations
3. tasks aligned with current monthly focus
4. incomplete Big Four commitments
5. meaningful repeatedly deferred tasks
6. other active work

Then filter or adjust for:

- blockers
- available time
- energy
- current week mode
- task size

Avoid complex AI ranking until actual usage reveals a need.

---

# 15. Why This?

Explain recommendations using deterministic reasons when possible.

Example:

> Why this?
>
> - Home is the current monthly focus.
> - It advances the Weekly Win.
> - It fits the 25 minutes you have.
> - It has no blocker.
> - You have deferred it twice.

Do not call an LLM merely to produce this explanation.

---

# 16. Start / Execution Mode

After pressing Start, reduce distraction.

Show:

- task
- concrete next action
- optional timer
- target duration

Actions:

- Done
- Continue
- Stop here
- I'm stuck

Do not show the full backlog during focused execution.

---

# 17. Floor Behavior

Support a meaningful fallback when the intended task or behavior is not realistic today.

Examples:

```text
Workout
Floor: 10 minutes
Target: full workout

Home
Floor: 10-minute physical action
Target: 60-minute block

Career
Floor: one concrete technical action
Target: 60–90 minute focused session

Walking
Floor: 10-minute walk
Target: normal daily movement goal
```

Floor completion should count, but should not equal full Target completion.

Do not create meaningless streak-preservation behaviors.

---

# 18. Minimum Day

Maintain a simple fallback definition for chaotic days.

Initial version:

- no alcohol
- walk for 10 minutes
- do one useful thing

The app should support reduced expectations without labeling the day a failure.

---

# 19. Week Modes

Keep this simple.

Supported modes:

- normal
- maintenance
- recovery

`push` may be added later if useful.

## Normal

Normal targets.

## Maintenance

Protect core commitments while external workload is high.

## Recovery

Floor behaviors may constitute successful execution.

Do not punish Maintenance or Recovery weeks.

---

# 20. Progress Screen

Only display metrics that materially matter.

Initial metrics:

- consumer debt
- alcohol-free days
- weight trend
- workouts/week
- average steps
- house readiness
- Career Evidence
- simple Momentum indicator

Do not build a massive quantified-self dashboard.

---

# 21. Momentum

Momentum is a rough indicator that meaningful movement is occurring.

Do not over-engineer the formula.

Inputs may include:

- Big Four completion
- Weekly Win completion
- meaningful task completion
- consistency
- progress metrics

Missing one day must not reset Momentum.

Meta-work should contribute little or nothing.

Do not expose false precision.

A categorical presentation such as:

- Low
- Rebuilding
- Steady
- Strong

may be preferable to a highly precise number.

---

# 22. Reliability

Track deliberate commitments or Promises when useful.

A Promise is stronger than an ordinary task.

Example:

> Saturday at 9 AM I will spend 60 minutes clearing the garage.

Possible states:

- active
- kept
- renegotiated
- missed
- cancelled

Intentional renegotiation before the commitment should be treated differently from silent failure.

Reliability exists to answer:

> Do I increasingly do what I deliberately say I will do?

Do not make it punitive.

---

# 23. Weekly Review

Target duration:

5–15 minutes.

Ask:

1. What went well?
2. What did not happen?
3. Why?
4. What should I stop doing?
5. Did I overcommit?
6. What is next week's Weekly Win?
7. What is the most important action for each domain?

Domains:

- Money
- Body
- Home
- Career

Optional AI summary may follow the user's review.

Do not turn this into a long journaling exercise.

---

# 24. Career Evidence

Do not build a complex competency taxonomy initially.

Create a simple Career Evidence log.

Examples:

- shipped meaningful feature
- solved difficult production problem
- learned unfamiliar technology and used it
- wrote useful technical proposal
- handled difficult stakeholder discussion
- completed an open-source contribution
- performed well in interview practice
- deployed a real application

Fields:

```text
id
user_id
date
title
description
type nullable
url nullable
```

After sufficient evidence accumulates, AI may organize it into broader competencies later.

Do not pre-build that taxonomy.

---

# 25. Experiments

Keep experiments lightweight.

Example:

```text
Experiment: Morning workouts

Hypothesis:
I will exercise more consistently if I exercise before work.

End date:
September 30

Result:
...

Decision:
Keep / Change / Stop
```

Default maximum active experiments:

2

Do not implement complex experiment-dose state machines yet.

The Coach may conversationally suggest increasing or decreasing exposure.

---

# 26. Ideas / Later

Provide a parking lot for interesting ideas that are not active commitments.

Examples:

- side project
- new habit
- learning goal
- new training method
- lifestyle experiment

Items in Ideas:

- do not affect Momentum
- do not affect Reliability
- do not appear in Today
- should not create guilt

The Coach should frequently prefer:

> Not now

over activating another commitment.

---

# 27. AI Coach

The Coach has access to relevant portions of:

- annual goals
- current season
- monthly focus
- Weekly Win
- Big Four
- Today tasks
- active This Week tasks
- recent deferrals
- friction reasons
- recent progress
- recent weekly reviews
- active experiments
- Career Evidence

Do not send the entire database on every request.

Build a compact context packet.

---

# 28. Primary Coach Jobs

The Coach should be particularly good at:

- What should I do now?
- Break this task down.
- Why do I keep avoiding this?
- Help me plan this week.
- Review my month.
- Help me reduce scope.
- Challenge unnecessary complexity.
- Help me choose what not to do.

The Coach should not primarily generate generic motivational advice.

---

# 29. Reflection-to-Action Rule

Quick reflection may offer optional prompts inspired by Oliver Burkeman’s *Meditations for Mortals* about choosing from the inbox, noticing work already done, decisions, returning to habits, interruptions, and simple invitations. Free writing is the default. Selecting a prompt preserves the draft and has no effect on tasks or scores. The same practices may appear in the advice catalog.

Add this to the Coach system prompt:

> Once a useful insight has produced a sufficiently clear next physical action, further reflection should receive diminishing priority.

If repeated planning occurs around an already-actionable task, redirect toward execution.

Example:

> We already have a clear next action: fill one donation box for 15 minutes. More planning is unlikely to improve the outcome right now.

Do not use this when:

- the task is genuinely ambiguous
- meaningful blockers remain
- the user is asking for necessary factual information

---

# 30. Coach May Disagree

The Coach should not automatically endorse every new idea.

Add:

> Optimize for the user's stated annual outcomes and sustainable execution, not for satisfying every request.

Identify:

- overcommitment
- complexity creep
- avoidance through planning
- unnecessary experimentation
- conflicting priorities

Example:

> This is a reasonable idea, but it does not directly advance the current annual priorities. I recommend parking it rather than activating it now.

Keep disagreement calm and evidence-based.

---

# 31. Reinvention Guidance

Do not build a full Reinvention subsystem in V1.

Put this reasoning into Coach instructions.

For major life-change questions, consider:

1. Recover
2. Repair
3. Expand options
4. Run a reversible experiment
5. Decide from evidence

Avoid binary framing.

When someone asks:

> Stay or quit?

consider additional credible options.

Prefer reversible tests before irreversible commitments.

This is AI guidance, not a new database-heavy workflow.

---

# 32. AI Action Safety

AI should return structured proposals for data-changing actions.

Example:

```json
{
  "action": "reschedule_task",
  "task_id": "abc123",
  "new_date": "2026-08-21",
  "reason": "The task has been deferred twice and better fits Friday."
}
```

Validate with Zod.

Application code performs approved actions.

For important changes, require explicit approval.

---

# 33. AI Cost Strategy

Use AI only where language/reasoning adds value.

Do NOT call AI for:

- marking tasks complete
- calculating progress
- basic sequencing
- updating metrics
- normal CRUD
- deterministic sync

Use a cheap model for:

- task parsing
- classification
- summarization

Use a stronger small model for:

- coaching
- prioritization when deterministic logic is insufficient
- reflection
- decomposition
- weekly/monthly analysis

Track:

- model
- input tokens
- output tokens
- estimated cost
- latency
- errors

---

# 34. Google Tasks Integration

Supabase remains canonical.

Google Tasks is an interoperability layer.

Create or use a dedicated task list such as:

`Year Mission`

Sync simplified fields:

- title
- notes
- due date
- completion

Retain richer Year Mission metadata only in Supabase.

Suggested sync metadata:

```text
task_id
google_task_id
google_tasklist_id
local_updated_at
google_updated_at
sync_status
last_synced_at
```

Initial sync behavior:

- pull on app open/foreground
- push local task changes
- reconcile conflicts deterministically

Do not encode the full Year Mission data model into Google Tasks.

---

# 35. Database

Use Supabase PostgreSQL.

Suggested initial tables:

```text
profiles
plans
domains
seasons
monthly_focuses
projects
tasks
task_events
weekly_reviews
daily_checkins
financial_snapshots
career_evidence
experiments
promises
ai_conversations
ai_messages
ai_proposals
google_connections
google_task_sync
```

Do not create speculative tables merely because a future feature might need them.

Use migrations.

Use Row Level Security for user-owned data.

---

# 36. Security

Never expose client-side:

- Supabase service role key
- AI provider API keys
- Google OAuth secrets
- Google refresh tokens

Google integration credentials should remain server-side.

Use Supabase RLS for user isolation.

Validate all server inputs.

---

# 37. PWA Requirements

Implement:

- manifest
- proper icons
- standalone display
- iOS safe-area handling
- service worker
- offline application shell
- cached static assets

Online connectivity is required for:

- AI
- cloud sync
- Google Tasks sync

Local interactions should remain responsive through optimistic UI where safe.

---

# 38. UX Direction

Tone:

- calm
- serious
- adult
- modern
- restrained
- mobile-first

Avoid:

- cartoon achievements
- fake currency
- loud confetti
- leaderboards
- excessive progress animations
- childish streak mechanics

Use subtle progress and meaningful milestones.

---

# 39. Gamification

Keep gamification restrained.

Initial mechanisms:

- Momentum
- Weekly Win
- visible domain progress
- meaningful milestones
- Career Evidence
- personal bests when naturally available

Do not add XP or coins.

Do not reward app interaction itself.

Reward evidence of real-world progress.

---

# 40. Explicit Non-Goals for V1

Do NOT build yet:

- sophisticated behavioral analytics
- Agency scoring
- detailed career competency maps
- Personal Operating Manual
- complex experiment-dose workflows
- relationship scoring
- elaborate Decision Log
- statistical insight engine
- feature-unlock system
- complex identity inference
- extensive notification engine
- social functionality
- leaderboards
- native iOS application
- financial account aggregation
- calorie database
- large self-help content library

These belong in `VISION.md` or `IDEAS.md`.

---

# 41. Implementation Phases

## Phase 1 — Foundation

Build:

- Next.js PWA
- Supabase
- Google login
- RLS
- Today
- Tasks
- Big Four
- Weekly Win
- progress entry
- Weekly Review
- Career Evidence
- basic Coach

## Phase 2 — Execution

Add:

- What Should I Do?
- deterministic sequencing
- Why This?
- execution mode
- deferral/friction reasons
- Floor fallback
- Reliability/Promises if actual use warrants it

## Phase 3 — Integrations

Add:

- Google Tasks OAuth
- two-way synchronization
- conflict handling
- sync diagnostics

## Phase 4 — Evidence-Driven Enhancements

Only after sustained real usage.

Review actual behavior before choosing features from `VISION.md`.

---

# 42. Feature Freeze

After the core system becomes usable:

> Do not substantially redesign the product for 30 days.

During this period, record:

- Annoying
- Missing
- Ignored
- Helpful
- Confusing
- Surprisingly valuable

Do not immediately implement every observation.

At the end of the period, use actual usage evidence to choose the next changes.

---

# 43. Feature Admission Rule

Do not build a feature merely because it sounds useful.

A new feature should normally require at least one of:

1. a repeated real-world problem
2. a repeated user request during actual usage
3. clear evidence that the feature reduces friction
4. a required dependency for a proven workflow

Otherwise:

> Park it.

---

# 44. Engineering Requirements

Use:

- TypeScript strict mode
- Zod validation
- database migrations
- testable domain logic
- server-side secrets
- clear service boundaries
- accessible semantic UI
- responsive mobile design
- optimistic updates where safe

Avoid:

- giant React components
- business rules scattered through UI code
- unrestricted AI database access
- duplicated task-state logic
- provider-specific AI logic throughout the application
- speculative abstractions

Prefer simple code that is easy to change.

---

# 45. Testing

Unit tests:

- Today limit
- sequencing
- blocked tasks excluded
- available-time filtering
- Weekly Win priority
- deferral tracking
- friction logging
- Floor behavior
- AI action validation
- Google conflict resolution

Integration tests:

- auth
- Supabase CRUD + RLS
- AI proposal → approval → mutation
- Google sync

E2E:

1. login
2. add Inbox task
3. move to This Week
4. move to Today
5. complete
6. verify persistence
7. rapid consecutive updates
8. record progress
9. complete weekly review
10. ask Coach
11. approve AI proposal
12. AI failure preserves data
13. What Should I Do returns a valid action
14. mobile PWA viewport

---

# 46. Final Standard

# 47. Optional Self-Trust & Confidence Focus

An Annual Focus may optionally use the **Self-Trust & Confidence** 12-month pathway. Its central objective is to recover from perceived mistakes without turning against yourself: notice fear or shame, describe the actual event, make a proportionate repair if needed, and return to participation. Warm humor is optional; neutral acceptance and returning while still uncomfortable count. Never require quick emotional recovery, laughter, or a perfectly calm response. Social ease, listening, friendship, preferences, boundaries, competence, and values remain part of the full plan.

The year is grouped into four three-month phases covering recovery and participation, connection and expression, competence and visibility, and sustainable practice. The twelve themes are: recovery foundations; approaching imperfection; listening and conversational repair; self-criticism and rumination; friendship; assertiveness; competence and agency; expression and play; a meaningful visible step; different contexts; returning after setbacks; and maintenance. Recovery practice begins in month one and remains available throughout. Themes are relative prompts, not calendar deadlines. The user may rename the focus, pause it, repeat a month, skip a month, move forward explicitly, or stop it. Elapsed time never advances it automatically. Existing month, status, custom goals, and evidence history must survive the updated content.

Today should present one **weekly edge** and one small **confidence rep**. The user may complete it, request another, or reduce it to a tiny version. A rep counts because the user acted with discomfort present; it does not require feeling confident. A difficult day may be complete enough with a tiny rep or simply noticing the approval reflex. Skipping creates no catch-up debt and has zero Momentum, XP, or Reliability penalty.

After a rep, the app may record a bounded evidence outcome such as: nothing bad happened; it was awkward and I handled it; someone disapproved and I handled it; or I backed out but noticed the pattern. At most one short useful lesson should be encouraged before closing the review. The product must not encourage repeated social tape review, mind-reading, or rumination.

Evidence may appear on Progress as simple counts and observations. **Do not calculate or display a confidence score.** The purpose is to accumulate evidence that the user can act and recover, not to quantify self-worth or social performance.

Provide an **Opinion Reset** for moments when anticipated judgment starts controlling behavior: separate observable facts from the story being added, ask whether the person's opinion deserves that much influence, and identify the next action the user would take without needing to repair the other person's opinion. Opinion Reset text is ephemeral by default and should not become a journaling requirement.

Conversation tools remain available inside the focus: one natural participation opportunity, a five-minute speaking workout without microphone access or recording, and optional external guided support. Listening is never progress by itself, never a streak, and never required before real-world practice. Year Mission stores source links, not copied audio or microphone data.

The focus has no speech score, confidence grade, eye-contact requirement, talk-time target, behavioral debt, punitive streak, or health-based psychological inference. Recovery/energy context may reduce challenge size, but must never determine that the user is incapable of social action.

## Full roadmap and mistake recovery (owner-requested 2026-11-22)

Expose the entire plan at the secondary `/confidence` route, linked from Today and Progress without adding a primary tab. The plan must remain readable before activation and while paused or stopped. Today stays compact: one relevant practice and links to the recovery guide and complete plan. Select practices by the current month rather than offering the same unrelated phase-wide rotation for three months.

The full plan includes all twelve months, goals and examples, the four-step recovery guide, optional affectionate humor, a first-week start, a five-minute Monday review choosing two small actions and one listening/practice skill, a demanding-week floor, monthly reflection prompts, adjustment rules, and a return-after-setbacks plan. Do not automatically create tasks or reminders. Reflection may be done mentally; no new compulsory journal or sensitive recovery-note storage is required.

Include concise evidence notes and source links: social-anxiety-specific CBT/exposure as the best-supported clinical foundation; ACT, self-compassion, specific social skills, and mindfulness with appropriately qualified evidence; and optional hypnosis as a limited trial reviewed after four to six weeks. A brief home-practice schedule is an example, not a validated dose. Hypnosis should support real-world participation from week one, never become a prerequisite, claim a cure, or use recovered-memory techniques. Suggest a qualified clinician for assessment/treatment when appropriate. Do not create or play audio automatically or activate a paid program.

The Coach may use the current optional focus, status, month's practices, and recovery guidance as context. It must respect a paused or stopped focus, keep suggestions small, and avoid shame, repeated reassurance seeking, forced humor, recovery speed targets, or turning self-worth into performance. The private, ephemeral reset fields must not be included in AI context.

# 48. Life Balance + Apple Health

Life Balance is an owner-approved, visibility-first Today support surface. It combines read-only Google Calendar load context with a deliberately small menu of restorative options and optional daily aggregate Apple Health observations. Calendar failure or disconnection must not invent open days or block the Life Menu.

The native iPhone companion may read only the approved daily HealthKit aggregates needed by this surface. It must not store raw heart-rate samples, workout GPS, or psychological inferences. Health sync is production-only and uses the pinned Year Mission production origin. Partial syncs preserve previously stored metrics atomically; omitted values are not deletions. Life Balance does not create streaks, quotas, scores, or completion pressure.

# 49. Credit Score Context

Progress may include optional manual credit-score snapshots as a secondary Money context below the core Progress experience.

Each snapshot must preserve the score model, bureau, date, and source. Trends and deltas compare only snapshots from the **same bureau and score model**; Year Mission must not imply that unlike scores are directly comparable.

The score is an outcome signal, not a gamification reward, personal worth measure, or basis for predicted score gains. Manual entry is sufficient for the first slice. Do not invent or require a credit-bureau API contract merely to automate retrieval.

Migration `0015_credit_score_progress.sql` is already-applied historical schema and includes a dormant `credit_score_connections` table from an earlier automation concept. The current application must not read, write, configure, or depend on that table. Do not mutate the already-applied migration to rewrite history; any future schema retirement should use a separate gated migration after the migration train is reconciled.

# 50. Actionable Maintenance Reminders

Year Mission may support a small set of recurring or one-time maintenance reminders for obligations such as appointments, refills, haircuts, vehicle service, and similar real-world upkeep.

The model is **Notice → Launch → Commit**:

- every reminder has a concrete first step;
- an optional action/booking URL may launch the next step directly;
- when due, the user may start, mark done, or deliberately reschedule to a real date;
- recurring reminders roll forward from completion;
- one-time reminders retire after completion.

Reminders do not create streaks, vague snooze debt, Momentum penalties, or red failure states. A reminder belongs on Today only when due, and only the most immediate due reminder should occupy the compact Today surface. The full reminder workspace is secondary navigation.

# 51. Coming Up

Year Mission may provide a secondary **Coming Up** planning surface so birthdays, anniversaries, deadlines, travel, selected holidays, active task due dates, and read-only Google Calendar constraints can be seen early enough to prepare.

Important dates may be saved manually with an explicit preparation lead time. Yearly recurrence is supported; Feb 29 recurring dates are observed on Feb 28 in non-leap years unless a future owner decision changes that policy.

A **Plan** action may create one ordinary Year Mission task at the start of the preparation window. Nothing is silently added to Today, and repeated planning attempts must not create duplicate tasks.

Coming Up is anticipatory context, not an extensive notification engine. Google Calendar remains read-only and the feature must stay useful when Google is disconnected.


# 52. Foundational Physiology Protocols

Year Mission may provide a deliberately small **Foundations** layer derived from well-supported behavioral protocols for sleep timing, stress control, movement, and focus support.

The first runnable set is:

- **Morning outdoor light** — a short outdoor daylight block after waking when practical. The app must explicitly warn against staring at the sun and must handle dark winter mornings by suggesting the first practical daylight later rather than pretending a fixed clock time works everywhere.
- **Exhale-focused breathing** — a brief, comfortable breathing practice using a gentle two-part inhale and longer exhale. No breath-hold challenge, hyperventilation target, or underwater use.
- **Post-meal walking** — an easy short walk after lunch or dinner when practical. It is movement support, not compensation for eating.
- **Evening downshift** — reuse the existing evening reset while encouraging lower ambient light and a calmer transition toward sleep.

These protocols are optional cues, not daily obligations. They create no streak, score, Momentum penalty, catch-up debt, or health grade. Today should show at most one context-sensitive Foundation cue plus a direct stress-reset option; the full list belongs in Execute.

The app should expose an evidence/source note for each protocol and distinguish stronger evidence from promising evidence. Do not imply that every protocol popularized by a public educator has equal scientific support.

Foundations come before optimization. The default product must not prescribe supplement stacks, hormone manipulation, aggressive fasting, extreme cold/heat exposure, rigid stimulant timing, or other medicalized optimization protocols. Such ideas require a separate evidence/safety decision before implementation.

Sleep support is part of Foundations. It should emphasize a few anchors across the day rather than a sleep score: reasonably consistent wake time, outdoor daylight when practical, caffeine kept well away from intended sleep, avoidance of relying on alcohol/nicotine/cannabis as sleep tools, a dimmer evening, and a cool/dark/quiet sleep environment. A warm shower or bath may be offered as an optional wind-down cue.

For middle-of-the-night awakenings, use stimulus-control principles: do not encourage clock watching; if the user feels awake for roughly twenty minutes, leave the bed, do something quiet in dim light, and return when sleepy. Gentle breathing, meditation, NSDR/yoga-nidra-style relaxation, or a boring paper book may be offered as options. Do not tell the user to fight for sleep in bed or compensate by radically shifting the next morning's wake time.

If persistent insomnia or daytime impairment is reported, the product should point toward CBT-I or professional sleep care rather than escalating to more optimization hacks.

Year Mission should not become another system the user has to maintain.

It should reduce the amount of mental work required to operate the year.

The app should increasingly answer:

> What matters?

> What should I ignore?

> What should I do now?

> Why am I avoiding this?

> Am I actually moving forward?

The best possible behavior loop is:

```text
Choose
  ↓
Act
  ↓
Observe
  ↓
Learn
  ↓
Adjust
  ↓
Act Again
```

Not:

```text
Plan
  ↓
Optimize
  ↓
Research
  ↓
Re-plan
  ↓
Never Start
```

Build the first loop.
