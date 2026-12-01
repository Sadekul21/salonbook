import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export default async function CustomerOverviewPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  return (
    <div className="flex flex-col gap-2">
      <h1 className="font-heading text-3xl font-extrabold text-heading">
        Welcome back, {session?.user.name.split(" ")[0]}
      </h1>
      <p className="text-body">Here&apos;s a quick look at your appointments and payments.</p>
    </div>
  );
}
