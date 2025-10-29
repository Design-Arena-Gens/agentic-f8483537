import { AppScaffold } from "@/components/layout/app-scaffold";
import { SpendCharts } from "@/components/dashboard/spend-charts";
import { AiAutomation } from "@/components/dashboard/ai-automation";
import { AIInsights } from "@/components/dashboard/ai-insights";

export default function AnalyticsPage() {
  return (
    <AppScaffold>
      <div className="space-y-6">
        <AIInsights />
        <SpendCharts />
        <AiAutomation />
      </div>
    </AppScaffold>
  );
}
