import type { Service } from "@/types/service";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getServices(params = ""): Promise<Service[]> {
  const res = await fetch(`${API_URL}/services${params}`, { cache: "no-store" });

  if (!res.ok) {
    throw new Error("Could not load services");
  }

  return res.json();
}

// used in client components: gets a JWT from our Next.js api route
export async function getToken() {
  const res = await fetch("/api/token");
  if (!res.ok) return null;
  const data = await res.json();
  return data.token as string;
}

// calls a protected Express route with the JWT in the Authorization header
export async function authFetch(path: string, options: RequestInit = {}) {
  const token = await getToken();

  return fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
      Authorization: `Bearer ${token}`,
    },
  });
}
