import type { Service } from "@/types/service";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getServices(params = ""): Promise<Service[]> {
  const res = await fetch(`${API_URL}/services${params}`, { cache: "no-store" });

  if (!res.ok) {
    throw new Error("Could not load services");
  }

  return res.json();
}
