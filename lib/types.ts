import type { PackId } from "./locations";

export type Phase = "lobby" | "playing" | "voting" | "results";

export type ResultReason =
  | "correct_vote"
  | "wrong_vote"
  | "spy_guess_correct"
  | "spy_guess_wrong"
  | "no_majority";

export type Player = {
  id: string;
  name: string;
  initials: string;
  color: string;
  isHost: boolean;
  joinedAt: number;
  isSpy: boolean;
  role: string | null;
  voteTargetId: string | null;
};

export type Result = {
  winner: "room" | "spy";
  reason: ResultReason;
  accusedId: string | null;
  guesserId: string | null;
  guessLocationId: string | null;
  guessLocationName: string | null;
  spyIds: string[];
};

export type Room = {
  code: string;
  version: number;
  phase: Phase;
  players: Player[];
  colorCursor: number;
  timerMinutes: number;
  spyCount: number;
  packId: PackId;
  roundId: number;
  roundEndsAt: number | null;
  voteForced: boolean;
  locationId: string | null;
  locationName: string | null;
  result: Result | null;
  createdAt: number;
};

export type PublicPlayer = {
  id: string;
  name: string;
  initials: string;
  color: string;
  isHost: boolean;
  isYou: boolean;
  hasVoted: boolean;
};

export type ResultView = {
  winner: "room" | "spy";
  reason: ResultReason;
  locationId: string;
  locationName: string;
  spies: PublicPlayer[];
  winners: PublicPlayer[];
  accused: PublicPlayer | null;
  guesserName: string | null;
  guessLocationName: string | null;
  yourVoteTargetId: string | null;
};

export type RoomView = {
  code: string;
  version: number;
  phase: Phase;
  roundId: number;
  timerMinutes: number;
  spyCount: number;
  packId: PackId;
  youAreHost: boolean;
  players: PublicPlayer[];
  you: {
    id: string;
    name: string;
    isSpy: boolean;
    role: string | null;
    locationId: string | null;
    locationName: string | null;
    voteTargetId: string | null;
  };
  roundEndsAt: number | null;
  voteForced: boolean;
  votesLocked: number;
  serverNow: number;
  result: ResultView | null;
};

export type ClientAction =
  | { type: "join"; name: string }
  | { type: "leave" }
  | { type: "setTimer"; minutes: number }
  | { type: "setSpies"; count: number }
  | { type: "setPack"; packId: string }
  | { type: "start" }
  | { type: "callVote" }
  | { type: "cancelVote" }
  | { type: "lockVote"; targetId: string }
  | { type: "guess"; locationId: string }
  | { type: "playAgain" }
  | { type: "newRoom" }
  | { type: "tick" };
