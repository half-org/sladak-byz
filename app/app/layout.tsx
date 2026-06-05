import { CockpitShell } from "@/components/cockpit/CockpitShell";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <CockpitShell>{children}</CockpitShell>;
}
