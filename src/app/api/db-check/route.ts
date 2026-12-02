import { NextResponse } from "next/server";
import { MongoClient, MongoClientOptions, ServerApiVersion } from "mongodb";

async function tryConnect(options: MongoClientOptions) {
  const client = new MongoClient(process.env.MONGODB_URI as string, {
    serverSelectionTimeoutMS: 8000,
    ...options,
  });

  try {
    await client.connect();
    await client.db(process.env.DB_NAME).command({ ping: 1 });
    return { ok: true };
  } catch (error) {
    const err = error as { name?: string; message?: string; reason?: { servers?: Map<string, { error?: unknown }> } };
    const servers = err.reason?.servers ? [...err.reason.servers.values()].map((s) => String(s.error)) : [];
    return { ok: false, name: err.name, message: err.message, servers };
  } finally {
    await client.close();
  }
}

export async function GET() {
  const plain = await tryConnect({});
  const withServerApi = await tryConnect({
    serverApi: { version: ServerApiVersion.v1, strict: true, deprecationErrors: true },
  });

  return NextResponse.json({
    node: process.version,
    region: process.env.VERCEL_REGION,
    plain,
    withServerApi,
  });
}
