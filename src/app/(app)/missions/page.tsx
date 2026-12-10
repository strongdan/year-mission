import { MissionLibrary } from "@/components/missions/mission-library";

export default function MissionsPage() {
  const now = new Date();
  const year = now.getUTCFullYear() + (now.getUTCMonth() === 11 ? 1 : 0);
  return <MissionLibrary initialYear={year} />;
}
