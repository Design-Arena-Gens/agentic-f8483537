import { AppScaffold } from "@/components/layout/app-scaffold";
import { CardCarousel } from "@/components/dashboard/card-carousel";
import { AIInsights } from "@/components/dashboard/ai-insights";
import { VoiceAssistant } from "@/components/voice/voice-assistant";

export default function CardsPage() {
  return (
    <AppScaffold>
      <div className="space-y-6">
        <AIInsights />
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <CardCarousel />
          <VoiceAssistant />
        </div>
      </div>
    </AppScaffold>
  );
}
