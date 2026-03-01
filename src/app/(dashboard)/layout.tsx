import { getMe } from "@/server/queries/auth";
import { AppShell } from "@/components/layout/AppShell";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getMe();
  return <AppShell user={user}>{children}</AppShell>;
}
