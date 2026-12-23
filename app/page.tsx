import { AppShell } from "@/components/layout/app-shell";
import { Scheduler } from "@/features/scheduler/components/scheduler";

export default function Home() {
  return (
    <AppShell>
      <Scheduler />
    </AppShell>
  );
}
