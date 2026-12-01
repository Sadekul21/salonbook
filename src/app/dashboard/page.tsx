import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getDashboardLink } from "@/lib/dashboard";

export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  redirect(getDashboardLink(session?.user.role));
}
