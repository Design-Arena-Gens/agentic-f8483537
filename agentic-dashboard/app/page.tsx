import { AIInsights } from "@/components/dashboard/ai-insights";
import { OverviewCards } from "@/components/dashboard/overview-cards";
import { SpendCharts } from "@/components/dashboard/spend-charts";
import { TransactionsTable } from "@/components/dashboard/transactions-table";
import { CardCarousel } from "@/components/dashboard/card-carousel";
import { VoiceAssistant } from "@/components/voice/voice-assistant";
import { SplitwisePanel } from "@/components/splitwise/splitwise-panel";
import { AiAutomation } from "@/components/dashboard/ai-automation";
import { AiReceiptScanner } from "@/components/receipts/ai-receipt-scanner";
import { Suspense } from "react";
import { AppScaffold } from "@/components/layout/app-scaffold";

export default function Page() {
  return (
    <AppScaffold>
      <div className="space-y-6">
        <AIInsights />
        <OverviewCards />
        <SpendCharts />
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <TransactionsTable />
          <CardCarousel />
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <VoiceAssistant />
          <AiAutomation />
        </div>
        <SplitwisePanel />
      </div>
      <Suspense fallback={null}>
        <AiReceiptScanner />
      </Suspense>
    </AppScaffold>
  );
}
