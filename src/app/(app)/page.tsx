import Link from "next/link";
import { ActionableReminderCard } from "@/components/today/actionable-reminder-card";
import { ConversationConfidenceCard } from "@/components/today/conversation-confidence-card";
import { MissionChargeCard } from "@/components/today/mission-charge-card";
import { JournalCard } from "@/components/today/journal-card";
import { TodayViewV2 } from "@/components/today/today-view-v2";
import { LifeBalanceCard } from "@/components/today/life-balance-card";
import { FoundationCueCard } from "@/components/today/foundation-cue-card";

export default function TodayPage() {
  return (
    <>
      <div className="px-4 pt-4">
        <Link href="/missions" className="block rounded-2xl border border-zinc-700 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">New · Mission library</p>
          <p className="mt-1 text-lg font-semibold">Choose your next mission</p>
          <p className="mt-1 text-sm text-zinc-400">Explore monthly challenges and preview a plan.</p>
        </Link>
      </div>
      <div className="px-4 pt-4">
        <MissionChargeCard />
      </div>
      <TodayViewV2 />
      <ActionableReminderCard />
      <ConversationConfidenceCard />
      <div className="px-4 pb-4">
        <LifeBalanceCard />
        <div className="mt-4"><FoundationCueCard /></div>
      </div>
      <JournalCard />
    </>
  );
}
