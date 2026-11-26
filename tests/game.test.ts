import assert from "node:assert/strict";
import { describe, it, beforeEach } from "node:test";
import { resultCopy } from "../lib/copy";
import {
  applyAction,
  blankRoom,
  joinRoom,
  makeCode,
  toView,
} from "../lib/game";
import { LOCATIONS, NEW_YORK, PACKS, TJS_NYC, locationsForPack } from "../lib/locations";
import { createRoomRecord, getRoom, resetMemoryStore, updateRoom } from "../lib/store";
import type { Room, RoomView } from "../lib/types";

const NOW = 1_700_000_000_000;

function ids(prefix: string, count: number) {
  return Array.from({ length: count }, (_, index) => `${prefix}-${index}-player-0001`);
}

function spyView(room: Room): { id: string; view: RoomView } {
  for (const player of room.players) {
    const view = toView(room, player.id, NOW);
    if (view.you.isSpy) return { id: player.id, view };
  }
  throw new Error("no spy");
}

function innocentView(room: Room): { id: string; view: RoomView } {
  for (const player of room.players) {
    const view = toView(room, player.id, NOW);
    if (!view.you.isSpy) return { id: player.id, view };
  }
  throw new Error("no innocent");
}

describe("rooms", () => {
  beforeEach(() => resetMemoryStore());

  it("keeps the classic pack fixed", () => {
    assert.equal(LOCATIONS.length, 20);
    assert.equal(LOCATIONS.find((location) => location.name === "Beach")?.roles.includes("Lifeguard"), true);
    assert.equal(locationsForPack("classic").length, 20);
  });

  it("keeps the New York pack hardcoded, with roles", () => {
    assert.deepEqual(
      NEW_YORK.map((location) => location.name),
      [
        "Central Park Boathouse",
        "Times Square",
        "Grand Central Terminal",
        "The Met",
        "MoMA",
        "Statue of Liberty Ferry",
        "Brooklyn Bridge",
        "Coney Island Boardwalk",
        "Yankee Stadium",
        "Madison Square Garden",
        "Broadway Theater",
        "Katz's Deli",
        "Corner Bodega",
        "Halal Cart",
        "Dollar Pizza Slice Shop",
        "Rooftop Bar",
        "L Train",
        "Staten Island Ferry",
        "Yellow Cab",
        "The High Line",
        "Chelsea Market",
        "Smorgasburg",
        "Washington Square Park",
        "Rockefeller Center Ice Rink",
        "Bryant Park Winter Village",
        "Trader Joe's Union Square",
        "Equinox",
        "NYU Library",
        "Wall Street Trading Floor",
        "Studio Walk-Up Apartment",
      ],
    );
    const ids = new Set<string>();
    for (const location of PACKS.flatMap((pack) => pack.locations)) {
      assert.equal(ids.has(location.id), false, location.id);
      ids.add(location.id);
      assert.ok(location.roles.length >= 4);
      assert.ok(location.roles.every((role) => role.trim().length > 0));
    }
  });

  it("keeps TJ's NYC hardcoded, and the host can deal from it", () => {
    assert.deepEqual(
      TJS_NYC.map((location) => location.name),
      [
        "Zero Bond",
        "Casa Cipriani",
        "The Ned",
        "Chez Margaux",
        "Anagram",
        "6 Train",
        "Rubirosa",
        "Bond St Sushi",
        "5th Ave Hotel",
        "Equinox",
        "Riviera Office",
        "Cote Steak",
        "Scalinatella",
        "Philippe Chow",
        "Cafe Charmant",
        "Danny's",
        "Whole Foods",
        "Great Falls House",
        "Ambassadors Club",
      ],
    );
    assert.equal(TJS_NYC.some((location) => location.name.includes("(")), false);
    assert.equal(PACKS.map((pack) => pack.name).join(","), "Classic,New York,TJ's NYC");

    const made = syncRoom(["Sam", "Cyrus", "Alex"]);
    assert.equal(toView(made.room, made.ids[2], NOW).packId, "classic");
    let room = applyAction(made.room, made.ids[0], { type: "setPack", packId: "tjs-nyc" }, NOW) as Room;
    assert.equal(toView(room, made.ids[1], NOW).packId, "tjs-nyc");
    assert.throws(() => applyAction(room, made.ids[2], { type: "setPack", packId: "classic" }, NOW));
    room = applyAction(room, made.ids[0], { type: "start" }, NOW) as Room;
    const dealt = TJS_NYC.find((location) => location.id === room.locationId);
    assert.ok(dealt);
    assert.equal(LOCATIONS.some((location) => location.id === room.locationId), false);
    assert.equal(NEW_YORK.some((location) => location.id === room.locationId), false);
    const innocent = room.players.find((player) => !player.isSpy)!;
    assert.ok(dealt!.roles.includes(innocent.role!));
    const spy = room.players.find((player) => player.isSpy)!;
    assert.throws(() => applyAction(room, spy.id, { type: "guess", locationId: "equinox" }, NOW));
    const named = applyAction(room, spy.id, { type: "guess", locationId: dealt!.id }, NOW) as Room;
    assert.equal(named.result?.reason, "spy_guess_correct");
    assert.equal(named.result?.guessLocationName, dealt!.name);
    const again = applyAction(named, made.ids[0], { type: "playAgain" }, NOW) as Room;
    assert.equal(again.packId, "tjs-nyc");
  });

  it("lets the host pick New York, then deals and guesses only that pack", () => {
    const made = syncRoom(["Sam", "Cyrus", "Alex", "Maya"]);
    const lobby = toView(made.room, made.ids[2], NOW);
    assert.equal(lobby.packId, "classic");
    assert.throws(() => applyAction(made.room, made.ids[1], { type: "setPack", packId: "new-york" }, NOW));
    assert.throws(() => applyAction(made.room, made.ids[0], { type: "setPack", packId: "paris" }, NOW));
    let room = applyAction(made.room, made.ids[0], { type: "setPack", packId: "new-york" }, NOW) as Room;
    assert.equal(toView(room, made.ids[3], NOW).packId, "new-york");
    const same = applyAction(room, made.ids[0], { type: "setPack", packId: "new-york" }, NOW) as Room;
    assert.equal(same.version, room.version);
    const nyIds = new Set(locationsForPack("new-york").map((location) => location.id));
    for (let round = 0; round < 8; round++) {
      room = applyAction(room, made.ids[0], { type: "start" }, NOW + round) as Room;
      assert.equal(room.packId, "new-york");
      assert.ok(nyIds.has(room.locationId!));
      assert.equal(LOCATIONS.some((location) => location.id === room.locationId), false);
      const innocent = room.players.find((player) => !player.isSpy)!;
      const dealt = NEW_YORK.find((location) => location.id === room.locationId)!;
      assert.ok(dealt.roles.includes(innocent.role!));
      const spy = room.players.find((player) => player.isSpy)!;
      assert.throws(() => applyAction(room, spy.id, { type: "guess", locationId: "beach" }, NOW + round));
      const wrongId = NEW_YORK.find((location) => location.id !== room.locationId)!.id;
      const missed = applyAction(room, spy.id, { type: "guess", locationId: wrongId }, NOW + round) as Room;
      assert.equal(missed.result?.reason, "spy_guess_wrong");
      const named = applyAction(room, spy.id, { type: "guess", locationId: room.locationId! }, NOW + round) as Room;
      assert.equal(named.result?.reason, "spy_guess_correct");
      assert.equal(named.result?.guessLocationName, dealt.name);
      room = applyAction(named, made.ids[1], { type: "playAgain" }, NOW + round) as Room;
      assert.equal(room.phase, "lobby");
      assert.equal(room.packId, "new-york");
      assert.equal(toView(room, made.ids[2], NOW).packId, "new-york");
    }
    room = applyAction(room, made.ids[0], { type: "start" }, NOW) as Room;
    assert.throws(() => applyAction(room, made.ids[0], { type: "setPack", packId: "classic" }, NOW));
    assert.equal(room.phase, "playing");
    assert.equal(room.packId, "new-york");
  });

  it("makes unambiguous 4-character codes", () => {
    for (let i = 0; i < 30; i++) {
      const code = makeCode();
      assert.match(code, /^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{4}$/);
    }
  });

  it("hides the spy from everyone else and shows one location to the room", () => {
    const made = syncRoom(["Sam", "Cyrus", "Alex", "Maya"]);
    const started = applyAction(made.room, made.ids[0], { type: "start" }, NOW) as Room;
    assert.equal(started.players.filter((player) => player.isSpy).length, 1);
    const innocent = innocentView(started);
    const spy = spyView(started);
    assert.equal(innocent.view.you.locationName, started.locationName);
    assert.ok(innocent.view.you.role);
    assert.equal(spy.view.you.locationName, null);
    assert.equal(spy.view.you.role, null);
    assert.equal(JSON.stringify(innocent.view).includes('"isSpy":true'), false);
    assert.equal(spy.view.players.some((player) => "isSpy" in player && (player as { isSpy?: boolean }).isSpy), false);
  });

  it("lets a wrong majority vote win for the spy immediately", () => {
    const made = syncRoom(["Sam", "Cyrus", "Alex", "Maya", "Jordan"]);
    let room = applyAction(made.room, made.ids[0], { type: "start" }, NOW) as Room;
    room = applyAction(room, made.ids[0], { type: "callVote" }, NOW) as Room;
    const spy = room.players.find((player) => player.isSpy)!;
    const innocent = room.players.find((player) => !player.isSpy && player.id !== made.ids[0])!;
    const voters = room.players.filter((player) => player.id !== innocent.id).slice(0, 3);
    for (const voter of voters) {
      if (room.phase === "results") break;
      room = applyAction(room, voter.id, { type: "lockVote", targetId: innocent.id }, NOW) as Room;
    }
    assert.equal(room.phase, "results");
    assert.equal(room.result?.winner, "spy");
    assert.equal(room.result?.reason, "wrong_vote");
    assert.notEqual(innocent.id, spy.id);
    const view = toView(room, voters[0].id, NOW);
    assert.equal(view.result?.spies[0].id, spy.id);
    assert.match(resultCopy(view.result!).body, /wrong vote/i);
    assert.equal(resultCopy(view.result!).title, "Got away!");
  });

  it("gives the room the win when they accuse the spy", () => {
    const made = syncRoom(["Sam", "Cyrus", "Alex"]);
    let room = applyAction(made.room, made.ids[0], { type: "start" }, NOW) as Room;
    room = applyAction(room, made.ids[1], { type: "callVote" }, NOW) as Room;
    const spy = room.players.find((player) => player.isSpy)!;
    const voters = room.players.filter((player) => player.id !== spy.id).slice(0, 2);
    for (const voter of voters) {
      room = applyAction(room, voter.id, { type: "lockVote", targetId: spy.id }, NOW) as Room;
    }
    assert.equal(room.result?.winner, "room");
    assert.equal(room.result?.reason, "correct_vote");
    const view = toView(room, voters[0].id, NOW);
    assert.equal(resultCopy(view.result!).title, "Caught!");
  });

  it("ends the round when the spy guesses right or wrong", () => {
    const made = syncRoom(["Sam", "Cyrus", "Alex", "Maya"]);
    const room = applyAction(made.room, made.ids[0], { type: "start" }, NOW) as Room;
    const spy = room.players.find((player) => player.isSpy)!;
    const innocent = room.players.find((player) => !player.isSpy)!;
    assert.throws(() => applyAction(room, innocent.id, { type: "guess", locationId: room.locationId! }, NOW));
    const correct = applyAction(room, spy.id, { type: "guess", locationId: room.locationId! }, NOW) as Room;
    assert.equal(correct.result?.reason, "spy_guess_correct");
    assert.equal(correct.result?.winner, "spy");
    const wrongId = LOCATIONS.find((location) => location.id !== room.locationId)!.id;
    const wrong = applyAction(room, spy.id, { type: "guess", locationId: wrongId }, NOW) as Room;
    assert.equal(wrong.result?.reason, "spy_guess_wrong");
    assert.equal(wrong.result?.winner, "room");
  });

  it("forces a final vote when the timer runs out and refuses to cancel it", () => {
    const made = syncRoom(["Sam", "Cyrus", "Alex"]);
    const room = applyAction(made.room, made.ids[0], { type: "setTimer", minutes: 1 }, NOW) as Room;
    const started = applyAction(room, made.ids[0], { type: "start" }, NOW) as Room;
    assert.equal(applyAction(started, made.ids[0], { type: "tick" }, NOW + 30_000), started);
    const forced = applyAction(started, made.ids[0], { type: "tick" }, started.roundEndsAt!) as Room;
    assert.equal(forced.phase, "voting");
    assert.equal(forced.voteForced, true);
    assert.throws(() => applyAction(forced, made.ids[0], { type: "cancelVote" }, started.roundEndsAt! + 1));
  });

  it("lets an early vote be cancelled, then play again keeps the room", () => {
    const made = syncRoom(["Sam", "Cyrus", "Alex"]);
    let room = applyAction(made.room, made.ids[0], { type: "start" }, NOW) as Room;
    const code = room.code;
    room = applyAction(room, made.ids[2], { type: "callVote" }, NOW) as Room;
    room = applyAction(room, made.ids[2], { type: "cancelVote" }, NOW) as Room;
    assert.equal(room.phase, "playing");
    const spy = room.players.find((player) => player.isSpy)!;
    room = applyAction(room, spy.id, { type: "guess", locationId: "bank" }, NOW) as Room;
    room = applyAction(room, made.ids[1], { type: "playAgain" }, NOW) as Room;
    assert.equal(room.phase, "lobby");
    assert.equal(room.code, code);
    assert.equal(room.players.length, 3);
    assert.equal(room.players.some((player) => player.isSpy), false);
    assert.equal(toView(room, made.ids[0], NOW).you.locationName, null);
  });

  it("refuses a self vote, a short room, and a mid-round join", () => {
    const made = syncRoom(["Sam", "Cyrus"]);
    assert.throws(() => applyAction(made.room, made.ids[0], { type: "start" }, NOW));
    const bigger = syncRoom(["Sam", "Cyrus", "Alex"]);
    let room = applyAction(bigger.room, bigger.ids[0], { type: "start" }, NOW) as Room;
    room = applyAction(room, bigger.ids[0], { type: "callVote" }, NOW) as Room;
    assert.throws(() => applyAction(room, bigger.ids[0], { type: "lockVote", targetId: bigger.ids[0] }, NOW));
    assert.throws(() => joinRoom(room, "brand-new-player-0009", "Kai", NOW));
    const rejoined = joinRoom(room, bigger.ids[1], "Cyrus Kane", NOW);
    assert.equal(rejoined.players.find((player) => player.id === bigger.ids[1])?.name, "Cyrus Kane");
  });

  it("needs four players for two spies and transfers the host", () => {
    const made = syncRoom(["Sam", "Cyrus", "Alex"]);
    const two = applyAction(made.room, made.ids[0], { type: "setSpies", count: 2 }, NOW) as Room;
    assert.throws(() => applyAction(two, made.ids[0], { type: "start" }, NOW), /4 players/);
    assert.throws(() => applyAction(made.room, made.ids[1], { type: "setTimer", minutes: 5 }, NOW));
    const left = applyAction(made.room, made.ids[0], { type: "leave" }, NOW) as Room;
    assert.equal(left.players.find((player) => player.isHost)?.id, made.ids[1]);
  });

  it("stores a room so a refresh can rejoin", async () => {
    const made = syncRoom(["Sam", "Cyrus", "Alex"]);
    const started = applyAction(made.room, made.ids[0], { type: "start" }, NOW) as Room;
    assert.equal(await createRoomRecord(started), true);
    const loaded = await getRoom("K7M4");
    assert.ok(loaded);
    const view = toView(loaded!, made.ids[2], NOW);
    assert.equal(view.phase, "playing");
    assert.equal(view.code, "K7M4");
    const again = await updateRoom("K7M4", (room) => applyAction(room, made.ids[1], { type: "callVote" }, NOW));
    assert.equal(again?.phase, "voting");
    const parallel = await Promise.all([
      updateRoom("K7M4", (room) => applyAction(room, made.ids[0], { type: "lockVote", targetId: made.ids[1] }, NOW)),
      updateRoom("K7M4", (room) => applyAction(room, made.ids[2], { type: "lockVote", targetId: made.ids[1] }, NOW)),
    ]);
    const done = parallel.find((room) => room?.phase === "results") ?? parallel[1];
    assert.equal(done?.phase, "results");
  });
});

function syncRoom(names: string[]) {
  const playerIds = ids("p", names.length);
  let room = blankRoom(playerIds[0], names[0], NOW);
  room.code = "K7M4";
  for (let i = 1; i < names.length; i++) room = joinRoom(room, playerIds[i], names[i], NOW + i);
  return { room, ids: playerIds };
}
