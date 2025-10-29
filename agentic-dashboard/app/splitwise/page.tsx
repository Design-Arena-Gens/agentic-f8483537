import { AppScaffold } from "@/components/layout/app-scaffold";
import { SplitwisePanel } from "@/components/splitwise/splitwise-panel";
import { AiAutomation } from "@/components/dashboard/ai-automation";

export default function SplitwisePage() {
  return (
    <AppScaffold>
      <div className="space-y-6">
        <SplitwisePanel />
        <AiAutomation />
      </div>
    </AppScaffold>
  );
}
