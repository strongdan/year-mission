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
  mission("reflection", "Year of Reflection", "Adventure & creativity", "Record one meaningful observation or lesson from the day.", "Write one word about today."),
];

export const MISSION_DURATIONS = ["calendar-month", 7, 14, 21, 30] as const;
export type MissionDuration = (typeof MISSION_DURATIONS)[number];
export const DEFAULT_MISSION_DURATION: MissionDuration = "calendar-month";

// Optional ideas only; none of these is assigned until explicitly selected.
export const MONTHLY_IDEAS: Readonly<Partial<Record<number, string>>> = {
  1: "dry-january",
  2: "meditation",
  3: "morning-light",
};

export function filterMissionLibrary(query: string, category?: MissionCategory): MissionTemplate[] {
  const needle = query.trim().toLowerCase();
  return MISSION_LIBRARY.filter((item) => (!category || item.category === category)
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
