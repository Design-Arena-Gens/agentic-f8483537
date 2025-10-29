import { AppScaffold } from "@/components/layout/app-scaffold";
import { Switch } from "@/components/ui/switch";

export default function SettingsPage() {
  return (
    <AppScaffold>
      <div className="space-y-6">
        <section className="glass rounded-3xl p-6">
          <h2 className="text-lg font-semibold text-white">Control Centre</h2>
          <p className="mt-1 text-sm text-silver-200">
            Configure AI automations, notifications, and data sharing preferences.
          </p>
          <div className="mt-6 space-y-6">
            <SettingRow
              title="Autopilot Settlements"
              description="Enable AI to auto-settle small group expenses based on wallet balance."
              defaultChecked
            />
            <SettingRow
              title="Predictive Budget Emails"
              description="Receive weekly PDF digests with anomalies, guardrails, and actions."
            />
            <SettingRow
              title="Voice Data Sync"
              description="Allow voice entries to auto-tag receipts and sync with analytics."
              defaultChecked
            />
          </div>
        </section>
      </div>
    </AppScaffold>
  );
}

type SettingRowProps = {
  title: string;
  description: string;
  defaultChecked?: boolean;
};

function SettingRow({ title, description, defaultChecked }: SettingRowProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white/5 p-4">
      <div>
        <p className="text-sm font-semibold text-white">{title}</p>
        <p className="text-sm text-silver-200">{description}</p>
      </div>
      <Switch defaultChecked={defaultChecked} />
    </div>
  );
}
