import { assertPlayerId, blankRoom, makeCode, normalizeName, toView } from "@/lib/game";
import { assertStoreReady, dynamicRequest, fail, json, readBody } from "@/lib/http";
import { createRoomRecord } from "@/lib/store";

export async function POST(request: Request) {
  try {
    await dynamicRequest();
    assertStoreReady();
    const body = (await readBody(request)) as { playerId?: unknown; name?: unknown };
    const playerId = assertPlayerId(body.playerId);
    const name = normalizeName(typeof body.name === "string" ? body.name : "");
    const now = Date.now();
    for (let attempt = 0; attempt < 6; attempt++) {
      const room = blankRoom(playerId, name, now);
      room.code = makeCode();
      const created = await createRoomRecord(room);
      if (!created) continue;
      return json({ view: toView(room, playerId, now) });
    }
    return json({ error: "Couldn't open a room. Try again." }, 503);
  } catch (error) {
    return fail(error);
  }
}
