import { headers } from "next/headers";
import { auth } from "./auth";
import { createToken } from "./token";

export async function serverFetch(path: string) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    throw new Error("Not signed in");
  }

  const token = createToken({ id: session.user.id, email: session.user.email });

  return fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
}
