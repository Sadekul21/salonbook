import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import DashboardShell from "@/components/dashboard/DashboardShell";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/sign-in?redirect=/dashboard");
  }

  if (session.user.isBlocked) {
    redirect("/blocked");
  }

  const user = {
    name: session.user.name,
    image: session.user.image,
    role: session.user.role || "customer",
  };

  return <DashboardShell user={user}>{children}</DashboardShell>;
}
