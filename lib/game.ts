import { CODE_ALPHABET, DEFAULT_TIMER, MAX_PLAYERS, MAX_TIMER, MIN_PLAYERS, MIN_TIMER } from "./constants";
import { DEFAULT_PACK_ID, locationsForPack, packById, packOrClassic } from "./locations";
import type { ClientAction, Phase, Player, PublicPlayer, Result, ResultView, Room, RoomView } from "./types";

export { CODE_ALPHABET, DEFAULT_TIMER, MAX_PLAYERS, MAX_TIMER, MIN_PLAYERS, MIN_TIMER };

export class GameError extends Error {
  readonly status: number;

  constructor(message: string, status = 400) {
    super(message);
    this.name = "GameError";
    this.status = status;
  }
}

export function isGameError(error: unknown): error is GameError {
  return (
    error instanceof GameError ||
    (typeof error === "object" &&
      error !== null &&
      (error as { name?: string }).name === "GameError" &&
      typeof (error as { message?: string }).message === "string")
  );
}

const PALETTE = [
  "#FF5C39",
  "#5C4AD4",
  "#2EBF9A",
  "#EF5E92",
  "#E6B325",
  "#3A7BD5",
  "#F08A24",
  "#7C6AE8",
  "#E85D4C",
  "#1F9D8A",
];

export function normalizeName(input: string): string {
  const name = input.replace(/\s+/g, " ").trim();
  if (name.length < 1 || name.length > 16) {
    throw new GameError("Name must be 1–16 characters");
  }
  if (!/^[\p{L}\p{N}][\p{L}\p{N} '&._-]*$/u.test(name)) {
    throw new GameError("Use letters and numbers in your name");
  }
  return name;
}

export function normalizeCode(input: string): string {
  const code = input.toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (code.length !== 4) throw new GameError("Enter the 4-character room code");
  return code;
}

export function assertPlayerId(input: unknown): string {
  if (typeof input !== "string" || !/^[0-9a-zA-Z-]{16,80}$/.test(input)) {
    throw new GameError("Missing player");
  }
  return input;
}

export function initialsFor(name: string): string {
  const parts = name.split(" ").filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

export function makeCode(): string {
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  let code = "";
  for (const byte of bytes) code += CODE_ALPHABET[byte % CODE_ALPHABET.length];
  return code;
}

function randomIndex(max: number): number {
  const buffer = new Uint32Array(1);
  crypto.getRandomValues(buffer);
  return buffer[0] % max;
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function makePlayer(id: string, name: string, colorIndex: number, isHost: boolean, now: number): Player {
  return {
    id,
    name,
    initials: initialsFor(name),
    color: PALETTE[colorIndex % PALETTE.length],
    isHost,
    joinedAt: now,
    isSpy: false,
    role: null,
    voteTargetId: null,
  };
}

export function blankRoom(playerId: string, name: string, now: number): Room {
  return {
    code: "",
    version: 1,
    phase: "lobby",
    players: [makePlayer(playerId, name, 0, true, now)],
    colorCursor: 1,
    timerMinutes: DEFAULT_TIMER,
    spyCount: 1,
    packId: DEFAULT_PACK_ID,
    roundId: 0,
    roundEndsAt: null,
    voteForced: false,
    locationId: null,
    locationName: null,
    result: null,
    createdAt: now,
  };
}

function requirePlayer(room: Room, playerId: string): Player {
  const player = room.players.find((entry) => entry.id === playerId);
  if (!player) throw new GameError("You are not in this room", 403);
  return player;
}

function hostOnly(room: Room, playerId: string): Player {
  const player = requirePlayer(room, playerId);
  if (!player.isHost) throw new GameError("Only the host can do that", 403);
  return player;
}

function lobbyOnly(room: Room) {
  if (room.phase !== "lobby") throw new GameError("The round already started");
}

export function joinRoom(room: Room, playerId: string, rawName: string, now: number): Room {
  const name = normalizeName(rawName);
  const existing = room.players.find((player) => player.id === playerId);
  if (existing) {
    return {
      ...room,
      version: room.version + 1,
      players: room.players.map((player) =>
        player.id === playerId ? { ...player, name, initials: initialsFor(name) } : player,
      ),
    };
  }
  if (room.phase !== "lobby") throw new GameError("This round already started", 409);
  if (room.players.length >= MAX_PLAYERS) throw new GameError("This room is full", 409);
  return {
    ...room,
    version: room.version + 1,
    colorCursor: room.colorCursor + 1,
    players: [...room.players, makePlayer(playerId, name, room.colorCursor, false, now)],
  };
}

export function leaveRoom(room: Room, playerId: string): Room | null {
  requirePlayer(room, playerId);
  if (room.phase !== "lobby") throw new GameError("Leave from the lobby, before the round starts");
  const remaining = room.players.filter((player) => player.id !== playerId);
  if (remaining.length === 0) return null;
  const hostGone = !remaining.some((player) => player.isHost);
  const nextHostId = hostGone
    ? [...remaining].sort((a, b) => a.joinedAt - b.joinedAt)[0].id
    : null;
  return {
    ...room,
    version: room.version + 1,
    players: remaining.map((player) => ({
      ...player,
      isHost: nextHostId ? player.id === nextHostId : player.isHost,
    })),
  };
}

export function needsTick(room: Room, now: number): boolean {
  return room.phase === "playing" && room.roundEndsAt !== null && now >= room.roundEndsAt;
}

export function tick(room: Room, now: number): Room {
  if (!needsTick(room, now)) return room;
  return {
    ...room,
    version: room.version + 1,
    phase: "voting",
    voteForced: true,
  };
}

function finish(room: Room, result: Result): Room {
  return {
    ...room,
    version: room.version + 1,
    phase: "results",
    result,
  };
}

function spyIds(room: Room): string[] {
  return room.players.filter((player) => player.isSpy).map((player) => player.id);
}

export function startRound(room: Room, playerId: string, now: number): Room {
  hostOnly(room, playerId);
  lobbyOnly(room);
  if (room.players.length < MIN_PLAYERS) throw new GameError("Need at least 3 players");
  if (room.players.length - room.spyCount < 2) {
    throw new GameError(room.spyCount === 2 ? "Two spies needs at least 4 players" : "Need at least 3 players");
  }
  const pack = packOrClassic(room.packId);
  const location = pack.locations[randomIndex(pack.locations.length)];
  const chosen = new Set(shuffle(room.players).slice(0, room.spyCount).map((player) => player.id));
  const roles = shuffle(location.roles);
  let roleIndex = 0;
  return {
    ...room,
    version: room.version + 1,
    phase: "playing",
    roundId: room.roundId + 1,
    roundEndsAt: now + room.timerMinutes * 60_000,
    voteForced: false,
    locationId: location.id,
    locationName: location.name,
    result: null,
    players: room.players.map((player) => {
      if (chosen.has(player.id)) {
        return { ...player, isSpy: true, role: null, voteTargetId: null };
      }
      const role = roles[roleIndex % roles.length];
      roleIndex += 1;
      return { ...player, isSpy: false, role, voteTargetId: null };
    }),
  };
}

function majority(playerCount: number): number {
  return Math.floor(playerCount / 2) + 1;
}

function resolveVote(room: Room): Room {
  const counts = new Map<string, number>();
  let voted = 0;
  for (const player of room.players) {
    if (!player.voteTargetId) continue;
    voted += 1;
    counts.set(player.voteTargetId, (counts.get(player.voteTargetId) ?? 0) + 1);
  }
  const needed = majority(room.players.length);
  let accusedId: string | null = null;
  for (const [id, count] of counts) {
    if (count >= needed) accusedId = id;
  }
  const spies = spyIds(room);
  if (!accusedId) {
    if (voted >= room.players.length && room.players.length > 0) {
      return finish(room, {
        winner: "spy",
        reason: "no_majority",
        accusedId: null,
        guesserId: null,
        guessLocationId: null,
        guessLocationName: null,
        spyIds: spies,
      });
    }
    return { ...room, version: room.version + 1 };
  }
  const accused = room.players.find((player) => player.id === accusedId);
  const caught = Boolean(accused?.isSpy);
  return finish(room, {
    winner: caught ? "room" : "spy",
    reason: caught ? "correct_vote" : "wrong_vote",
    accusedId,
    guesserId: null,
    guessLocationId: null,
    guessLocationName: null,
    spyIds: spies,
  });
}

export function applyAction(room: Room, playerId: string, action: ClientAction, now: number): Room | null {
  const live = tick(room, now);
  switch (action.type) {
    case "join":
      return joinRoom(live, playerId, action.name, now);
    case "leave":
      return leaveRoom(live, playerId);
    case "setTimer": {
      hostOnly(live, playerId);
      lobbyOnly(live);
      const minutes = Math.round(action.minutes);
      if (!Number.isInteger(minutes) || minutes < MIN_TIMER || minutes > MAX_TIMER) {
        throw new GameError("Timer must be 1–10 minutes");
      }
      if (minutes === live.timerMinutes) return live;
      return { ...live, version: live.version + 1, timerMinutes: minutes };
    }
    case "setSpies": {
      hostOnly(live, playerId);
      lobbyOnly(live);
      if (action.count !== 1 && action.count !== 2) throw new GameError("A room can have 1 or 2 spies");
      if (action.count === live.spyCount) return live;
      return { ...live, version: live.version + 1, spyCount: action.count };
    }
    case "setPack": {
      hostOnly(live, playerId);
      lobbyOnly(live);
      const pack = packById(action.packId);
      if (!pack) throw new GameError("Unknown location pack");
      if (pack.id === packOrClassic(live.packId).id) return live;
      return { ...live, version: live.version + 1, packId: pack.id };
    }
    case "start":
      return startRound(live, playerId, now);
    case "callVote": {
      requirePlayer(live, playerId);
      if (live.phase !== "playing") throw new GameError("Voting isn't open yet");
      return { ...live, version: live.version + 1, phase: "voting" satisfies Phase };
    }
    case "cancelVote": {
      requirePlayer(live, playerId);
      if (live.phase !== "voting") throw new GameError("No vote to cancel");
      if (live.voteForced) throw new GameError("Time is up. This vote is final.");
      return {
        ...live,
        version: live.version + 1,
        phase: "playing",
        players: live.players.map((player) => ({ ...player, voteTargetId: null })),
      };
    }
    case "lockVote": {
      const player = requirePlayer(live, playerId);
      if (live.phase !== "voting") throw new GameError("Voting isn't open yet");
      if (action.targetId === playerId) throw new GameError("You can't accuse yourself");
      if (!live.players.some((entry) => entry.id === action.targetId)) {
        throw new GameError("That player isn't in the room");
      }
      if (player.voteTargetId === action.targetId) return live;
      const drafted: Room = {
        ...live,
        players: live.players.map((entry) =>
          entry.id === playerId ? { ...entry, voteTargetId: action.targetId } : entry,
        ),
      };
      return resolveVote(drafted);
    }
    case "guess": {
      const player = requirePlayer(live, playerId);
      if (live.phase !== "playing") throw new GameError("You can only guess during the round");
      if (!player.isSpy) throw new GameError("Only the spy can guess the location", 403);
      const location = locationsForPack(live.packId).find((entry) => entry.id === action.locationId);
      if (!location) throw new GameError("Unknown location");
      const correct = location.id === live.locationId;
      return finish(live, {
        winner: correct ? "spy" : "room",
        reason: correct ? "spy_guess_correct" : "spy_guess_wrong",
        accusedId: null,
        guesserId: player.id,
        guessLocationId: location.id,
        guessLocationName: location.name,
        spyIds: spyIds(live),
      });
    }
    case "playAgain": {
      requirePlayer(live, playerId);
      if (live.phase !== "results") throw new GameError("Finish the round first");
      return {
        ...live,
        version: live.version + 1,
        phase: "lobby",
        roundEndsAt: null,
        voteForced: false,
        locationId: null,
        locationName: null,
        result: null,
        players: live.players.map((player) => ({
          ...player,
          isSpy: false,
          role: null,
          voteTargetId: null,
        })),
      };
    }
    case "newRoom":
      requirePlayer(live, playerId);
      return null;
    case "tick":
      return live;
    default:
      throw new GameError("Unknown action");
  }
}

function toPublic(player: Player, youId: string): PublicPlayer {
  return {
    id: player.id,
    name: player.name,
    initials: player.initials,
    color: player.color,
    isHost: player.isHost,
    isYou: player.id === youId,
    hasVoted: player.voteTargetId !== null,
  };
}

export function toView(room: Room, playerId: string, now: number): RoomView {
  const you = room.players.find((player) => player.id === playerId);
  if (!you) throw new GameError("You are not in this room", 403);
  const started = room.phase !== "lobby";
  const revealAll = room.phase === "results";
  const showLocation = revealAll || (started && !you.isSpy);

  let result: ResultView | null = null;
  if (room.result && room.locationId && room.locationName) {
    const byId = new Map(room.players.map((player) => [player.id, player]));
    const spies = room.result.spyIds
      .map((id) => byId.get(id))
      .filter((player): player is Player => Boolean(player))
      .map((player) => toPublic(player, playerId));
    const spySet = new Set(room.result.spyIds);
    const winners = room.players
      .filter((player) => (room.result!.winner === "spy" ? spySet.has(player.id) : !spySet.has(player.id)))
      .map((player) => toPublic(player, playerId));
    const accused = room.result.accusedId ? byId.get(room.result.accusedId) : undefined;
    const guesser = room.result.guesserId ? byId.get(room.result.guesserId) : undefined;
    result = {
      winner: room.result.winner,
      reason: room.result.reason,
      locationId: room.locationId,
      locationName: room.locationName,
      spies,
      winners,
      accused: accused ? toPublic(accused, playerId) : null,
      guesserName: guesser?.name ?? null,
      guessLocationName: room.result.guessLocationName,
      yourVoteTargetId: you.voteTargetId,
    };
  }

  return {
    code: room.code,
    version: room.version,
    phase: room.phase,
    roundId: room.roundId,
    timerMinutes: room.timerMinutes,
    spyCount: room.spyCount,
    packId: packOrClassic(room.packId).id,
    youAreHost: you.isHost,
    players: room.players.map((player) => toPublic(player, playerId)),
    you: {
      id: you.id,
      name: you.name,
      isSpy: started ? you.isSpy : false,
      role: started && !you.isSpy ? you.role : null,
      locationId: showLocation ? room.locationId : null,
      locationName: showLocation ? room.locationName : null,
      voteTargetId: you.voteTargetId,
    },
    roundEndsAt: room.roundEndsAt,
    voteForced: room.voteForced,
    votesLocked: room.players.filter((player) => player.voteTargetId).length,
    serverNow: now,
    result,
  };
}
