import { ReactNode } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { TopNav } from "@/components/layout/top-nav";

type Props = {
  children: ReactNode;
  className?: string;
};

export function AppScaffold({ children, className }: Props) {
  return (
    <main className="mx-auto flex min-h-screen max-w-[1440px] gap-6 p-6">
      <div className="hidden lg:block">
        <Sidebar />
      </div>
      <div className="flex flex-1 flex-col gap-6">
        <TopNav />
        <div className={className}>{children}</div>
      </div>
    </main>
  );
}
