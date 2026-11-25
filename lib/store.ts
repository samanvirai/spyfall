import { Redis } from "@upstash/redis";
import type { Room } from "./types";

const TTL_SECONDS = 60 * 60 * 8;

type Memory = {
  rooms: Map<string, Room>;
  chains: Map<string, Promise<void>>;
};

const globalStore = globalThis as unknown as { __spyfall?: Memory };

function memory(): Memory {
  if (!globalStore.__spyfall) {
    globalStore.__spyfall = { rooms: new Map(), chains: new Map() };
  }
  return globalStore.__spyfall;
}

export function redisCredentials(): { url: string; token: string } | null {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  return { url, token };
}

let redisClient: Redis | null = null;

function redis(): Redis {
  if (!redisClient) {
    const creds = redisCredentials();
    if (!creds) throw new Error("Redis is not configured");
    redisClient = new Redis({ url: creds.url, token: creds.token });
  }
  return redisClient;
}

function roomKey(code: string): string {
  return `spyfall:room:${code}`;
}

function lockKey(code: string): string {
  return `spyfall:lock:${code}`;
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function createRoomRecord(room: Room): Promise<boolean> {
  if (redisCredentials()) {
    const result = await redis().set(roomKey(room.code), room, { nx: true, ex: TTL_SECONDS });
    return result === "OK";
  }
  const store = memory();
  if (store.rooms.has(room.code)) return false;
  store.rooms.set(room.code, room);
  return true;
}

export async function getRoom(code: string): Promise<Room | null> {
  if (redisCredentials()) {
    const room = await redis().get<Room>(roomKey(code));
    if (!room) return null;
    void redis().expire(roomKey(code), TTL_SECONDS).catch(() => {});
    return room;
  }
  const room = memory().rooms.get(code);
  return room ? structuredClone(room) : null;
}

// Serializes read-modify-write so concurrent votes can't drop each other.
// Returns the same object the mutator returned when nothing changed, and null
// when the room was deleted. A thrown error leaves the previous room in place.
export async function updateRoom(
  code: string,
  mutator: (room: Room) => Room | null,
): Promise<Room | null> {
  if (redisCredentials()) return updateRedis(code, mutator);
  return updateMemory(code, mutator);
}

async function updateMemory(code: string, mutator: (room: Room) => Room | null): Promise<Room | null> {
  const store = memory();
  const previous = store.chains.get(code) ?? Promise.resolve();
  let release: () => void = () => {};
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  store.chains.set(
    code,
    previous.then(() => gate),
  );
  await previous.catch(() => {});
  try {
    const current = store.rooms.get(code);
    if (!current) return null;
    const copy = structuredClone(current);
    const next = mutator(copy);
    if (next === null) {
      store.rooms.delete(code);
      return null;
    }
    if (next !== copy) store.rooms.set(code, next);
    return next;
  } finally {
    release();
  }
}

async function updateRedis(code: string, mutator: (room: Room) => Room | null): Promise<Room | null> {
  const client = redis();
  for (let attempt = 0; attempt < 15; attempt++) {
    const locked = await client.set(lockKey(code), "1", { nx: true, px: 2500 });
    if (locked !== "OK") {
      await sleep(40 + Math.random() * 80);
      continue;
    }
    try {
      const current = await client.get<Room>(roomKey(code));
      if (!current) return null;
      const next = mutator(current);
      if (next === null) {
        await client.del(roomKey(code));
        return null;
      }
      if (next !== current) {
        await client.set(roomKey(code), next, { ex: TTL_SECONDS });
      } else {
        void client.expire(roomKey(code), TTL_SECONDS).catch(() => {});
      }
      return next;
    } finally {
      await client.del(lockKey(code));
    }
  }
  throw new Error("Room is busy");
}

export function resetMemoryStore() {
  const store = memory();
  store.rooms.clear();
  store.chains.clear();
}
