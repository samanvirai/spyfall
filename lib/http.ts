import { connection } from "next/server";
import { GameError, isGameError } from "./game";
import { redisCredentials } from "./store";

export function json(data: unknown, status = 200) {
  return Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function readBody(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    throw new GameError("Bad request");
  }
}

export function fail(error: unknown) {
  if (isGameError(error)) return json({ error: error.message }, error.status);
  console.error(error);
  return json({ error: "Something went wrong" }, 500);
}

// Vercel sets VERCEL automatically. Serverless isolates don't share memory,
// so a deployment without the marketplace Redis integration can't keep a room.
export function assertStoreReady() {
  if (process.env.VERCEL && !redisCredentials()) {
    throw new GameError(
      "Add Upstash Redis from the Vercel Marketplace, then redeploy. Spyfall keeps each room there so every phone sees the same game.",
      503,
    );
  }
}

export async function dynamicRequest() {
  await connection();
}
