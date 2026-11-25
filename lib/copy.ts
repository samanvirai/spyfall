import type { ResultView } from "./types";

function listNames(names: string[]): string {
  if (names.length === 0) return "The spy";
  if (names.length === 1) return names[0];
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
}

export function resultCopy(result: ResultView): { kicker: string; title: string; body: string } {
  const spies = listNames(result.spies.map((spy) => spy.name));
  const plural = result.spies.length > 1;
  const was = plural ? "were" : "was";
  const spyWord = plural ? "spies" : "spy";

  if (result.winner === "room" && result.reason === "spy_guess_wrong") {
    return {
      kicker: "THE ROOM WINS",
      title: "Caught!",
      body: `${result.guesserName ?? spies} guessed the ${result.guessLocationName ?? "wrong place"} and missed. A wrong guess means the spy loses.`,
    };
  }

  if (result.winner === "room") {
    return {
      kicker: "THE ROOM WINS",
      title: "Caught!",
      body: `${spies} ${was} the ${spyWord}. You found them before the clock ran out.`,
    };
  }

  if (result.reason === "spy_guess_correct") {
    return {
      kicker: "THE SPY WINS",
      title: "Got away!",
      body: `${result.guesserName ?? spies} named the ${result.locationName}. A correct guess means the spy wins.`,
    };
  }

  if (result.reason === "no_majority") {
    return {
      kicker: "THE SPY WINS",
      title: "Got away!",
      body: `The room couldn't agree, so ${spies} got away.`,
    };
  }

  const accused = result.accused?.name ?? "someone";
  const youMatched = Boolean(result.yourVoteTargetId && result.yourVoteTargetId === result.accused?.id);
  const lead = youMatched ? `You voted for ${accused}` : `The room voted for ${accused}`;

  return {
    kicker: "THE SPY WINS",
    title: "Got away!",
    body: `${lead}, but ${spies} ${was} the ${spyWord}. A wrong vote means the spy wins immediately.`,
  };
}
