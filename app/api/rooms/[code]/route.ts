import { applyAction, assertPlayerId, needsTick, normalizeCode, tick, toView } from "@/lib/game";
import { assertStoreReady, dynamicRequest, fail, json, readBody } from "@/lib/http";
import { getRoom, updateRoom } from "@/lib/store";
import type { ClientAction } from "@/lib/types";

type Context = { params: Promise<{ code: string }> };

function isAction(value: unknown): value is ClientAction {
  if (!value || typeof value !== "object") return false;
  const type = (value as { type?: unknown }).type;
  return typeof type === "string";
}

export async function GET(request: Request, context: Context) {
  try {
    await dynamicRequest();
    assertStoreReady();
    const { code: raw } = await context.params;
    const code = normalizeCode(raw);
    const url = new URL(request.url);
    const playerId = assertPlayerId(url.searchParams.get("playerId"));
    const now = Date.now();
    let room = await getRoom(code);
    if (!room) return json({ error: "No room with that code" }, 404);
    if (needsTick(room, now)) {
      room = await updateRoom(code, (current) => tick(current, Date.now()));
      if (!room) return json({ error: "No room with that code" }, 404);
    }
    return json({ view: toView(room, playerId, Date.now()) });
  } catch (error) {
    return fail(error);
  }
}

export async function POST(request: Request, context: Context) {
  try {
    await dynamicRequest();
    assertStoreReady();
    const { code: raw } = await context.params;
    const code = normalizeCode(raw);
    const body = (await readBody(request)) as { playerId?: unknown; action?: unknown };
    const playerId = assertPlayerId(body.playerId);
    if (!isAction(body.action)) throw new Error("Bad request");
    const action = body.action;
    const now = Date.now();

    const next = await updateRoom(code, (room) => applyAction(room, playerId, action, Date.now()));
    if (!next) {
      if (action.type === "leave" || action.type === "newRoom") return json({ closed: true });
      return json({ error: "No room with that code" }, 404);
    }
    return json({ view: toView(next, playerId, now) });
  } catch (error) {
    if (error instanceof Error && error.message === "Bad request") {
      return json({ error: "Bad request" }, 400);
    }
    return fail(error);
  }
}
