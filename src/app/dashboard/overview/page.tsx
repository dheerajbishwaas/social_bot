import { ActivityChart } from "@/components/dashboard/overview/activity-chart";
import { StatsCards } from "@/components/dashboard/overview/stats-cards";

export default function OverviewPage() {
  return (
    <div className="space-y-6">
      <StatsCards />
      <ActivityChart />
    </div>
  );
}
