"use client";

import { useState } from "react";
import type { RoomView } from "@/lib/types";
import { Background } from "../Background";
import { Avatar, PillButton } from "../ui";

export function VoteScreen({
  view,
  error,
  busy,
  onBack,
  onLock,
}: {
  view: RoomView;
  error: string | null;
  busy: boolean;
  onBack: () => void;
  onLock: (targetId: string) => void;
}) {
  const [picked, setPicked] = useState<string | null>(null);
  const selected = picked ?? view.you.voteTargetId;
  const choice = view.players.find((player) => player.id === selected);
  const locked = Boolean(selected && selected === view.you.voteTargetId);

  return (
    <div className="relative mx-auto flex h-dvh w-full max-w-[430px] flex-col overflow-hidden">
      <Background tone="vote" />
      <header className="relative z-10 grid grid-cols-3 items-center px-5 pt-[max(16px,env(safe-area-inset-top))]">
        {view.voteForced ? (
          <span />
        ) : (
          <button type="button" onClick={onBack} className="text-left text-[16px] font-extrabold" data-testid="vote-back">
            Back
          </button>
        )}
        <p className="text-center text-[20px] font-black tracking-[-0.03em]">Spyfall</p>
        <span />
      </header>

      <div className="relative z-10 flex-1 overflow-y-auto px-5 pt-4">
        <h1 className="text-[40px] font-black leading-[0.95] tracking-[-0.04em]">Who is the spy?</h1>
        <p className="mt-2 max-w-[34ch] text-[16px] font-semibold leading-snug text-[#6A5F56]">
          A majority locks it in. If you’re wrong, the spy wins immediately.
        </p>
        <ul className="mt-5 space-y-2.5 pb-4">
          {view.players.map((player) => {
            const on = player.id === selected;
            const mine = player.isYou;
            return (
              <li key={player.id}>
                <button
                  type="button"
                  data-testid="vote-option"
                  disabled={mine}
                  onClick={() => setPicked(player.id)}
                  className={`flex w-full items-center gap-3 rounded-[18px] border-2 bg-white px-3 py-3 text-left ${
                    on ? "border-[#FF5A36] bg-[#FFF3EE]" : "border-transparent"
                  } ${mine ? "opacity-80" : ""}`}
                >
                  <Avatar initials={player.initials} color={player.color} />
                  <span className="min-w-0 flex-1 truncate text-[16px] font-extrabold">
                    {player.name}
                    {mine ? <span className="ml-2 text-[14px] font-semibold text-[#9A8E84]">you</span> : null}
                  </span>
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full border-2 ${on ? "border-[#FF5A36]" : "border-[#E4D9CF]"}`}
                    aria-hidden="true"
                  >
                    {on ? <span className="h-3 w-3 rounded-full bg-[#FF5A36]" /> : null}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="relative z-10 px-5 pt-2 pb-[max(16px,env(safe-area-inset-bottom))]">
        <p className="mb-2 text-center text-[14px] font-semibold text-[#9A8E84]" data-testid="vote-count">
          {view.votesLocked} of {view.players.length} have voted
        </p>
        <PillButton
          data-testid="lock-vote"
          disabled={!choice || locked || busy || choice.isYou}
          onClick={() => choice && onLock(choice.id)}
        >
          {locked ? "Vote locked" : choice ? `Lock in ${choice.name}` : "Lock in a player"}
        </PillButton>
        {error ? (
          <p className="mt-2 text-center text-sm font-bold text-[#C2412D]" role="alert">
            {error}
          </p>
        ) : null}
      </div>
    </div>
  );
}
