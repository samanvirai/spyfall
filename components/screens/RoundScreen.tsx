"use client";

import { useState } from "react";
import { locationsForPack } from "@/lib/locations";
import type { RoomView } from "@/lib/types";
import { Background } from "../Background";
import { LocationArt } from "../LocationArt";
import { RoleCard } from "../RoleCard";
import { PillButton } from "../ui";

export function RoundScreen({
  view,
  now,
  onCallVote,
  onGuess,
  error,
  busy,
}: {
  view: RoomView;
  now: number;
  onCallVote: () => void;
  onGuess: () => void;
  error: string | null;
  busy: boolean;
}) {
  const [crossed, setCrossed] = useState<string[]>(() => loadCross(view));
  const [peek, setPeek] = useState(false);
  const remain = Math.max(0, (view.roundEndsAt ?? now) - now);
  const locations = locationsForPack(view.packId);
  const rows = Math.ceil(locations.length / 2);

  function toggle(id: string) {
    setCrossed((current) => {
      const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
      localStorage.setItem(crossKey(view), JSON.stringify(next));
      return next;
    });
  }

  return (
    <div className="relative mx-auto flex h-dvh w-full max-w-[430px] flex-col overflow-hidden">
      <Background tone="round" />
      <div className="relative z-10 flex-1 overflow-y-auto px-5 pt-[max(14px,env(safe-area-inset-top))]">
        <button
          type="button"
          data-testid="peek"
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full border-2 border-dashed border-[#F0B5A2] bg-[#FFF1EB] text-[15px] font-extrabold text-[#FF5A36]"
          onPointerDown={(event) => {
            event.preventDefault();
            setPeek(true);
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerUp={() => setPeek(false)}
          onPointerCancel={() => setPeek(false)}
          onContextMenu={(event) => event.preventDefault()}
        >
          <EyeIcon />
          Hold to peek your role
        </button>

        <div className="pt-4 text-center">
          <p className="text-[84px] font-black leading-none tracking-[-0.05em] tabular-nums" data-testid="timer">
            {formatRemain(remain)}
          </p>
          <p className="mt-1 text-[15px] font-semibold text-[#6A5F56]">
            Round in play · {view.players.length} player{view.players.length === 1 ? "" : "s"}
          </p>
        </div>

        <div className="mt-5 mb-2 flex items-end justify-between">
          <h2 className="text-[18px] font-black">Locations</h2>
          <p className="text-[13px] font-semibold text-[#9A8E84]">Tap to cross out</p>
        </div>
        <div
          className="grid grid-cols-2 grid-flow-col gap-x-5 pb-4"
          style={{ gridTemplateRows: `repeat(${rows}, auto)` }}
        >
          {locations.map((location) => {
            const off = crossed.includes(location.id);
            return (
              <button
                key={location.id}
                type="button"
                data-testid="cross-location"
                aria-pressed={off}
                onClick={() => toggle(location.id)}
                className="flex items-center gap-2 border-b border-[#F3EBE3] py-2.5 text-left"
              >
                <LocationArt id={location.id} size={22} muted={off} />
                <span
                  className={`min-w-0 text-[14.5px] font-bold leading-tight line-clamp-2 ${off ? "text-[#E7A99A] line-through decoration-2" : "text-[#1C1612]"}`}
                >
                  {location.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative z-10 flex gap-2.5 px-5 pt-2 pb-[max(14px,env(safe-area-inset-bottom))]">
        <PillButton data-testid="call-vote" tone="white" disabled={busy} onClick={onCallVote} className="flex-1">
          Call a vote
        </PillButton>
        {view.you.isSpy ? (
          <PillButton data-testid="guess-location" tone="purple" disabled={busy} onClick={onGuess} className="flex-1">
            Guess location
          </PillButton>
        ) : null}
      </div>
      {error ? <p className="relative z-10 px-5 pb-2 text-center text-sm font-bold text-[#C2412D]">{error}</p> : null}

      {peek ? (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#1C1612]/25 px-5">
          <div className="h-[min(560px,78dvh)] w-full max-w-[360px]">
            <RoleCard view={view} prompt="RELEASE TO HIDE" />
          </div>
        </div>
      ) : null}
    </div>
  );
}

function crossKey(view: RoomView) {
  return `spyfall.cross.${view.code}.${view.roundId}`;
}

function loadCross(view: RoomView): string[] {
  try {
    const raw = localStorage.getItem(crossKey(view));
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function formatRemain(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

function EyeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M2 9s2.8-4.5 7-4.5S16 9 16 9s-2.8 4.5-7 4.5S2 9 2 9z" stroke="#FF5A36" strokeWidth="1.7" />
      <circle cx="9" cy="9" r="2" fill="#FF5A36" />
    </svg>
  );
}
