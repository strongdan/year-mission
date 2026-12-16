import { addDaysToDateOnly, isValidDateOnly } from "./local-calendar";

export const MISSION_CATEGORIES = ["Sleep & recovery", "Movement", "Food & hydration", "Mind & confidence", "Relationships", "Learning & focus", "Home & money", "Adventure & creativity"] as const;
export type MissionCategory = (typeof MISSION_CATEGORIES)[number];

export interface MissionTemplate {
  id: string;
  title: string;
  category: MissionCategory;
  action: string;
  floor: string;
  routineHref?: string;
}

function mission(id: string, title: string, category: MissionCategory, action: string, floor: string, routineHref?: string): MissionTemplate {
  return { id, title, category, action, floor, ...(routineHref ? { routineHref } : {}) };
}

export const MISSION_LIBRARY: readonly MissionTemplate[] = [
  mission("dry-january", "Alcohol-Free Month", "Sleep & recovery", "Choose alcohol-free drinks today.", "Make the next drink alcohol-free and note what got in the way."),
  mission("morning-light", "Morning Light", "Sleep & recovery", "Spend 10 minutes outdoors in daylight early in your waking day when available.", "Step outside briefly when daylight is available.", "/execute/morning-outdoor-light"),
  mission("sleep-reset", "Sleep Reset", "Sleep & recovery", "Keep a consistent wake time and follow a 30-minute evening wind-down.", "Start a five-minute wind-down.", "/execute/sleep-wind-down"),
  mission("steady-wake", "Steady Wake Time", "Sleep & recovery", "Wake within 30 minutes of your chosen time.", "Return to your chosen time tomorrow."),
  mission("caffeine-timing", "Earlier Caffeine", "Sleep & recovery", "Finish caffeine at least eight hours before your planned bedtime.", "Move your final caffeinated drink a little earlier."),
  mission("phone-free-bedroom", "Phone-Free Bedroom", "Sleep & recovery", "Put your phone away outside your sleeping area before bed.", "Turn on do-not-disturb and place it out of reach."),
  mission("evening-reset", "Evening Reset", "Sleep & recovery", "Spend 10 minutes on a calm evening routine.", "Do one calming activity for two minutes.", "/execute/evening-reset"),
  mission("daily-stretch", "Daily Flexibility", "Movement", "Spend 10 minutes gently stretching major muscle groups without forcing a position.", "Try two minutes of comfortable stretching.", "/execute/evening-mobility"),
  mission("yoga", "Yoga Month", "Movement", "Practice 10–15 minutes of beginner-friendly yoga, adapting poses to your comfort.", "Practice one comfortable pose and take a few slow breaths."),
  mission("mobility", "Move More Freely", "Movement", "Complete eight minutes of controlled mobility for your hips, shoulders or ankles.", "Choose one joint and move gently for two minutes.", "/execute/evening-mobility"),
  mission("strength", "Stronger Every Day", "Movement", "Do a short strength session on training days and gentle recovery on the other days.", "Do five minutes of suitable movement or recovery.", "/execute/strength-quick"),
  mission("daily-walk", "Walk Every Day", "Movement", "Take a 20-minute walk at a comfortable pace.", "Walk for five minutes."),
  mission("run-walk", "Run or Walk", "Movement", "Follow an easy run-walk plan with walking or rest on recovery days.", "Take a gentle five-minute walk."),
  mission("outside", "The Outdoor Month", "Movement", "Spend 30 minutes outside, weather and safety permitting.", "Step outside briefly."),
  mission("post-meal-walk", "After-Meal Walk", "Movement", "Take a gentle ten-minute walk after a meal.", "Walk for two minutes.", "/execute/post-meal-walk"),
  mission("nourish", "Nourish and Hydrate", "Food & hydration", "Eat balanced meals with produce and work toward your personal daily fluid target.", "Add a fruit or vegetable to one meal and have a drink of water."),
  mission("water", "Hydration Habit", "Food & hydration", "Drink water regularly throughout the day toward a personal fluid target.", "Have a glass of water."),
  mission("produce", "Colorful Plate", "Food & hydration", "Include fruit or vegetables at each main meal.", "Add a fruit or vegetable to one meal."),
  mission("home-cooking", "Cook at Home", "Food & hydration", "Prepare one nourishing meal at home.", "Assemble a simple meal from ingredients on hand."),
  mission("mindful-meals", "Mindful Meals", "Food & hydration", "Eat one meal sitting down without a screen.", "Eat the first few bites without distractions."),
  mission("meal-prep", "Tomorrow's Lunch", "Food & hydration", "Plan or prepare a balanced lunch for tomorrow.", "Choose one ingredient or write down a simple lunch plan."),
  mission("meditation", "Quiet Mind", "Mind & confidence", "Meditate for ten minutes.", "Practice one minute of meditation.", "/execute/meditation?minutes=10"),
  mission("breathing", "Calm Breathing", "Mind & confidence", "Spend five minutes breathing slowly and comfortably.", "Take three unforced slow breaths.", "/execute/calm-breathing"),
  mission("gratitude", "Gratitude Experiment", "Mind & confidence", "Write three things you appreciated today.", "Write one thing you appreciated."),
  mission("self-compassion", "Friendlier Inner Voice", "Mind & confidence", "Notice one self-critical thought and respond as you would to a friend.", "Notice one judgment without arguing with it."),
  mission("confidence", "Confidence Project", "Mind & confidence", "Take one small, manageable action that you would usually avoid.", "Identify a tiny action you are willing to try."),
  mission("journaling", "One Page a Day", "Mind & confidence", "Write a short journal entry about what happened and what you learned.", "Write one sentence."),
  mission("social-courage", "Social Courage", "Relationships", "Initiate one small, respectful social interaction.", "Say hello or ask one genuine question."),
  mission("connection", "Connection Month", "Relationships", "Do one intentional thing to strengthen a relationship.", "Send a kind message."),
  mission("listening", "Better Listening", "Relationships", "Have one conversation where you listen without interrupting and ask a follow-up question.", "Ask one follow-up question."),
  mission("family-time", "Present Together", "Relationships", "Spend 15 minutes with someone you care about without your phone.", "Give someone two minutes of undivided attention."),
  mission("kindness", "Everyday Kindness", "Relationships", "Offer one considerate action or specific expression of appreciation.", "Say a sincere thank-you."),
  mission("reading", "Reading Month", "Learning & focus", "Read ten pages of a book.", "Read one page."),
  mission("deep-focus", "Deep Focus", "Learning & focus", "Complete one 30-minute distraction-free focus session.", "Work on one task for five minutes."),
  mission("digital-reset", "Digital Reset", "Learning & focus", "Keep the first and last 30 minutes of the day free from recreational phone use.", "Make one of those periods phone-free for five minutes."),
  mission("learning", "Learn Something", "Learning & focus", "Practice a chosen skill for 20 minutes.", "Practice for two minutes."),
  mission("speaking", "Find Your Voice", "Learning & focus", "Practice speaking aloud for five minutes, using a story or short explanation.", "Say one idea aloud in your own words."),
  mission("language", "Language Practice", "Learning & focus", "Practice a chosen language for ten minutes.", "Review one word or phrase."),
  mission("declutter", "Simplicity Challenge", "Home & money", "Clear one small area or put away five items.", "Put away one item."),
  mission("money-awareness", "Money Awareness", "Home & money", "Review spending for five minutes without judging yourself.", "Record one transaction."),
  mission("no-impulse", "Intentional Spending", "Home & money", "Pause before unplanned nonessential purchases and wait a day when practical.", "Pause and name the reason for one purchase."),
  mission("home-reset", "Ten-Minute Home Reset", "Home & money", "Spend ten minutes resetting one useful area of your home.", "Tidy one surface for two minutes."),
  mission("saving", "Small Savings", "Home & money", "Take one small action toward a realistic savings goal.", "Identify one possible saving without skipping essentials."),
  mission("create", "Make Something", "Adventure & creativity", "Spend 20 minutes making something rather than consuming media.", "Make one small mark, sentence or musical phrase."),
  mission("writing", "Write Every Day", "Adventure & creativity", "Write 200 words on a chosen project.", "Write one sentence."),
  mission("music", "Music Practice", "Adventure & creativity", "Practice an instrument or singing for ten minutes.", "Practice one phrase."),
  mission("adventure", "Small Adventures", "Adventure & creativity", "Try one small new experience or vary your normal routine.", "Take a slightly different route or notice something new."),
  mission("photo", "Notice the World", "Adventure & creativity", "Take one intentional photograph of something you noticed.", "Notice one detail and describe it."),
  mission("hypnosis", "Daily Self-Hypnosis", "Mind & confidence", "Choose a relaxation-oriented self-hypnosis track and listen for 5–10 minutes in a safe, quiet setting.", "Open the track and listen for one minute.", "/execute/hypnosis"),
  mission("body-relaxation", "Release Body Tension", "Mind & confidence", "Spend five minutes gently noticing and releasing tension in your shoulders, jaw and hands.", "Notice one tense area and soften it if comfortable."),
  mission("thought-reframing", "A Fairer Interpretation", "Mind & confidence", "Write one worried prediction and one other plausible explanation.", "Notice one assumption without treating it as a fact."),
  mission("uncertainty", "Make Room for Uncertainty", "Mind & confidence", "Take one small, reversible action without needing complete certainty.", "Name one decision you can leave uncertain."),
  mission("recover-mistakes", "Recover and Rejoin", "Mind & confidence", "After an ordinary mistake, make any needed repair and return to what matters.", "Use one kind, factual sentence about a mistake."),
  mission("rumination", "Close the Replay", "Mind & confidence", "Identify one useful lesson from a replayed interaction, then return to a chosen activity.", "Notice the replay and name your next activity."),
  mission("assertiveness", "Speak Up Kindly", "Relationships", "State one preference or make one respectful request.", "Name one preference to yourself."),
  mission("humor", "Humor and Playfulness", "Adventure & creativity", "Notice a funny observation, tell a lighthearted story, or share a moment of play.", "Write down one amusing observation without pressure to perform."),
  mission("clear-speech", "Clear Speech", "Learning & focus", "Read aloud for five minutes at a comfortable pace, articulating words and completing sentences.", "Read one sentence clearly without forcing your voice."),
  mission("voice-projection", "Audible Voice", "Learning & focus", "Practice a short explanation at a comfortable, audible volume, pausing and breathing naturally.", "Say one sentence at an easily heard volume."),
  mission("storytelling", "Tell Better Stories", "Learning & focus", "Tell or record a two-minute story with a setting, event and ending.", "Describe one event in three sentences."),
  mission("impromptu-speaking", "Think and Speak", "Learning & focus", "Give a one-minute unscripted response to a simple question.", "Say one thought in your own words."),
  mission("public-speaking", "Public Speaking", "Learning & focus", "Practice a brief talk; share it with a willing listener when ready.", "Say the opening line aloud."),
  mission("conversation-flow", "Conversation Flow", "Relationships", "Ask a genuine follow-up, then share a related thought in a conversation.", "Ask one genuine follow-up question."),
  mission("guitar-chords", "Guitar Chords", "Adventure & creativity", "Practice two or three chord shapes and smooth changes for ten minutes.", "Play one chord comfortably."),
  mission("guitar-rhythm", "Guitar Rhythm", "Adventure & creativity", "Practice a strumming pattern slowly with a steady beat for ten minutes.", "Play one simple rhythm."),
  mission("guitar-fingerpicking", "Guitar Fingerpicking", "Adventure & creativity", "Practice a simple fingerpicking pattern for ten minutes at a comfortable pace.", "Play one pattern slowly."),
  mission("guitar-scales", "Guitar Scales and Melody", "Adventure & creativity", "Practice one scale or melody slowly and accurately for ten minutes.", "Play a short phrase."),
  mission("guitar-songs", "Learn a Guitar Song", "Adventure & creativity", "Practice a small section of a chosen song for ten minutes.", "Practice one chord change or measure."),
  mission("guitar-ear", "Guitar Ear Training", "Adventure & creativity", "Listen to a short melody and try to reproduce a phrase on guitar.", "Match one note by ear."),
  mission("guitar-improv", "Guitar Improvisation", "Adventure & creativity", "Play over a simple backing track or invent a short melody for ten minutes.", "Invent one short musical phrase."),
  mission("language-vocab", "Everyday Vocabulary", "Learning & focus", "Learn and recall five useful words or phrases in your chosen language.", "Recall one word."),
  mission("language-listening", "Language Listening", "Learning & focus", "Listen to five minutes of understandable material in your chosen language.", "Listen to one short sentence."),
  mission("language-pronunciation", "Language Pronunciation", "Learning & focus", "Listen to a short phrase and practice repeating it at a comfortable pace.", "Repeat one phrase."),
  mission("language-grammar", "Language Grammar in Context", "Learning & focus", "Practice one useful sentence pattern with three examples.", "Make one simple sentence."),
  mission("language-reading", "Language Reading", "Learning & focus", "Read a short passage suited to your level and identify its main idea.", "Read one sentence."),
  mission("language-writing", "Language Writing", "Learning & focus", "Write three sentences in your chosen language.", "Write one sentence."),
  mission("language-speaking", "Language Conversation", "Learning & focus", "Speak aloud for five minutes or practice with a willing conversation partner.", "Say one useful phrase."),
  mission("reflection", "Year of Reflection", "Adventure & creativity", "Record one meaningful observation or lesson from the day.", "Write one word about today."),
];

// Optional year-long directions. Membership is reusable and nonexclusive; nothing is assigned.
export const FOCUS_AREAS = [
  {
    "id": "calm-confidence",
    "title": "Calm & Confidence",
    "description": "Explore ways to respond to anxiety, recover from mistakes and take part in life with greater ease.",
    "missionIds": [
      "meditation",
      "breathing",
      "hypnosis",
      "body-relaxation",
      "thought-reframing",
      "self-compassion",
      "social-courage",
      "confidence",
      "uncertainty",
      "recover-mistakes",
      "rumination",
      "assertiveness",
      "humor",
      "connection"
    ]
  },
  {
    "id": "speaking-expression",
    "title": "Speaking & Expression",
    "description": "Build clear, comfortable speech, storytelling, conversation and public speaking skills.",
    "missionIds": [
      "speaking",
      "clear-speech",
      "voice-projection",
      "storytelling",
      "impromptu-speaking",
      "public-speaking",
      "conversation-flow",
      "listening",
      "humor",
      "assertiveness"
    ]
  },
  {
    "id": "guitar-music",
    "title": "Guitar & Music",
    "description": "Build musical fluency through small, regular practice in different skills.",
    "missionIds": [
      "music",
      "guitar-chords",
      "guitar-rhythm",
      "guitar-fingerpicking",
      "guitar-scales",
      "guitar-songs",
      "guitar-ear",
      "guitar-improv"
    ]
  },
  {
    "id": "language-learning",
    "title": "Language Learning",
    "description": "Choose a language and develop vocabulary, listening, speaking, reading and writing over the year.",
    "missionIds": [
      "language",
      "language-vocab",
      "language-listening",
      "language-pronunciation",
      "language-grammar",
      "language-reading",
      "language-writing",
      "language-speaking"
    ]
  }
] as const;
export type FocusAreaId = (typeof FOCUS_AREAS)[number]["id"];

export const MISSION_DURATIONS = ["calendar-month", 7, 14, 21, 30] as const;
export type MissionDuration = (typeof MISSION_DURATIONS)[number];
export const DEFAULT_MISSION_DURATION: MissionDuration = "calendar-month";

// Optional ideas only; none of these is assigned until explicitly selected.
export const MONTHLY_IDEAS: Readonly<Partial<Record<number, string>>> = {
  1: "dry-january",
  2: "meditation",
  3: "morning-light",
};

export function filterMissionLibrary(query: string, category?: MissionCategory, focusArea?: FocusAreaId): MissionTemplate[] {
  const needle = query.trim().toLowerCase();
  const area = FOCUS_AREAS.find((item) => item.id === focusArea);
  const memberIds = area ? new Set<string>(area.missionIds) : null;
  return MISSION_LIBRARY.filter((item) => (!memberIds || memberIds.has(item.id)) && (!category || item.category === category)
    && [item.title, item.action, item.floor, item.category].join(" ").toLowerCase().includes(needle));
}

export function calendarMonthStart(year: number, month: number): string {
  if (!Number.isInteger(year) || year < 1900 || year > 9998 || !Number.isInteger(month) || month < 1 || month > 12) {
    throw new Error("Choose a valid calendar month.");
  }
  return String(year) + "-" + String(month).padStart(2, "0") + "-01";
}

export function missionWindow(start: string, duration: MissionDuration): { start: string; end: string; days: number } {
  if (!isValidDateOnly(start) || !MISSION_DURATIONS.includes(duration)) throw new Error("Choose a valid start date and duration.");
  const [year, month, day] = start.split("-").map(Number);
  if (year < 1900 || year > 9998) throw new Error("Choose a supported year.");
  if (duration === "calendar-month" && day !== 1) throw new Error("A calendar-month mission starts on the first.");
  const days = duration === "calendar-month" ? new Date(Date.UTC(year, month, 0)).getUTCDate() : duration;
  return { start, end: addDaysToDateOnly(start, days - 1), days };
}
