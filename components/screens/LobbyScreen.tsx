"use client";

import { type ReactNode } from "react";
import { MAX_TIMER, MIN_TIMER } from "@/lib/constants";
import { PACKS, packOrClassic, type PackId } from "@/lib/locations";
import type { RoomView } from "@/lib/types";
import { Background } from "../Background";
import { SpyMascot } from "../SpyMascot";
import { Avatar, PillButton, ReadyMark } from "../ui";

export function LobbyScreen({
  view,
  error,
  busy,
  onLeave,
  onTimer,
  onSpies,
  onPack,
  onStart,
  onCopy,
}: {
  view: RoomView;
  error: string | null;
  busy: boolean;
  onLeave: () => void;
  onTimer: (minutes: number) => void;
  onSpies: (count: number) => void;
  onPack: (packId: PackId) => void;
  onStart: () => void;
  onCopy: (message: string) => void;
}) {
  const link = `${window.location.origin}/?code=${view.code}`;
  const host = view.players.find((player) => player.isHost);
  const canStart = view.players.length >= 3 && view.players.length - view.spyCount >= 2;
  const pack = packOrClassic(view.packId);

  async function copy(value: string, message: string) {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const area = document.createElement("textarea");
      area.value = value;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    onCopy(message);
  }

  return (
    <div className="relative mx-auto flex h-dvh w-full max-w-[430px] flex-col overflow-hidden">
      <Background tone="lobby" />
      <header className="relative z-10 flex items-center justify-between px-5 pt-[max(12px,env(safe-area-inset-top))]">
        <div className="flex items-center gap-2.5">
          <SpyMascot className="h-11 w-10" />
          <span className="text-[22px] font-black tracking-[-0.04em]">Spyfall</span>
        </div>
        <button type="button" onClick={onLeave} className="text-[16px] font-extrabold text-[#3A332E]" data-testid="leave">
          Leave
        </button>
      </header>

      <div className="relative z-10 flex-1 space-y-2.5 overflow-y-auto px-5 pt-2 pb-1">
        <section className="flex items-center justify-between gap-3 rounded-[26px] bg-white px-4 py-3 shadow-[0_12px_36px_rgba(80,40,10,0.06)]">
          <div className="min-w-0">
            <p className="text-[11px] font-extrabold tracking-[0.16em] text-[#FF5A36]">ROOM</p>
            <p className="mt-0.5 text-[36px] font-black leading-none tracking-[0.04em]" data-testid="room-code">
              {view.code}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                data-testid="copy-code"
                onClick={() => copy(view.code, "Code copied")}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#FFE6DC] px-3 text-[13px] font-extrabold text-[#FF5A36]"
              >
                <CopyIcon />
                Copy code
              </button>
              <button
                type="button"
                data-testid="copy-link"
                disabled={!link}
                onClick={() => copy(link, "Link copied")}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#FFE6DC] px-3 text-[13px] font-extrabold text-[#FF5A36] disabled:opacity-50"
              >
                <LinkIcon />
                Copy link
              </button>
            </div>
          </div>
          <div className="flex h-[78px] w-[78px] shrink-0 items-center justify-center rounded-[16px] bg-[#FFF1E8] p-1.5">
            {/* The QR is a generated SVG for this room's join link, not a content image. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt={`QR code to join room ${view.code}`}
              src={`/api/qr?data=${encodeURIComponent(link)}`}
              className="h-full w-full"
            />
          </div>
        </section>

        <section>
          <div className="mb-2 flex items-end justify-between px-1">
            <h2 className="text-[18px] font-black">Players</h2>
            <p className="text-[14px] font-extrabold text-[#1AA56A]" data-testid="ready-count">
              {view.players.length} of {view.players.length} ready
            </p>
          </div>
          <ul className="space-y-1.5">
            {view.players.map((player) => (
              <li
                key={player.id}
                data-testid="player-row"
                className="flex items-center gap-2.5 rounded-[16px] border border-[#F4EBE3] bg-white px-2.5 py-1.5 shadow-[0_6px_16px_rgba(80,40,10,0.03)]"
              >
                <Avatar initials={player.initials} color={player.color} size={36} />
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  <span className="truncate text-[16px] font-extrabold">{player.name}</span>
                  {player.isHost ? (
                    <span className="rounded-full bg-[#FFD84A] px-2 py-0.5 text-[10px] font-extrabold tracking-wide text-[#1C1612]">
                      HOST
                    </span>
                  ) : null}
                </div>
                <ReadyMark />
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="mb-2 px-1 text-[18px] font-black">Host settings</h2>
          <div className="overflow-hidden rounded-[22px] border border-[#F4EBE3] bg-white shadow-[0_8px_20px_rgba(80,40,10,0.04)]">
            <SettingRow label="Round timer">
              {view.youAreHost ? (
                <Stepper
                  label="timer"
                  value={`${view.timerMinutes} min`}
                  onMinus={() => onTimer(view.timerMinutes - 1)}
                  onPlus={() => onTimer(view.timerMinutes + 1)}
                  minusDisabled={busy || view.timerMinutes <= MIN_TIMER}
                  plusDisabled={busy || view.timerMinutes >= MAX_TIMER}
                />
              ) : (
                <span className="font-extrabold">{view.timerMinutes} min</span>
              )}
            </SettingRow>
            <div className="border-b border-[#F3EBE3] px-4 py-2.5">
              {view.youAreHost ? (
                <>
                  <p className="mb-2 font-bold text-[#1C1612]">Locations</p>
                  <div
                    className="flex rounded-full bg-[#F6F1EC] p-1"
                    role="group"
                    aria-label="Location pack"
                    data-testid="pack-picker"
                  >
                    {PACKS.map((option) => {
                      const selected = option.id === pack.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          data-testid={`pack-${option.id}`}
                          aria-pressed={selected}
                          disabled={busy}
                          onClick={() => {
                            if (!selected) onPack(option.id);
                          }}
                          className={`h-9 min-w-0 flex-1 rounded-full px-1 text-center text-[13px] font-extrabold whitespace-nowrap ${
                            selected ? "bg-[#D7F6E8] text-[#14966A]" : "text-[#9A8E84]"
                          }`}
                        >
                          {option.name}
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : (
                <div className="flex min-h-[36px] items-center justify-between gap-3">
                  <span className="font-bold text-[#1C1612]">Locations</span>
                  <span
                    className="rounded-full bg-[#D7F6E8] px-3 py-1 text-[14px] font-extrabold text-[#14966A]"
                    data-testid="pack-value"
                  >
                    {pack.name}
                  </span>
                </div>
              )}
            </div>
            <SettingRow label="Spies">
              {view.youAreHost ? (
                <Stepper
                  label="spies"
                  value={String(view.spyCount)}
                  onMinus={() => onSpies(view.spyCount - 1)}
                  onPlus={() => onSpies(view.spyCount + 1)}
                  minusDisabled={busy || view.spyCount <= 1}
                  plusDisabled={busy || view.spyCount >= 2}
                />
              ) : (
                <span className="font-extrabold">{view.spyCount}</span>
              )}
            </SettingRow>
          </div>
        </section>
      </div>

      <div className="relative z-10 px-5 pt-1.5 pb-[max(12px,env(safe-area-inset-bottom))]">
        {view.youAreHost ? (
          <>
            <PillButton data-testid="start-round" disabled={!canStart || busy} onClick={onStart}>
              Start the round
            </PillButton>
            {!canStart ? (
              <p className="mt-2 text-center text-sm font-bold text-[#9A8E84]">
                {view.spyCount === 2 && view.players.length < 4
                  ? "Two spies needs at least 4 players"
                  : "Need at least 3 players to start"}
              </p>
            ) : null}
          </>
        ) : (
          <div className="flex h-14 items-center justify-center rounded-full bg-white text-[16px] font-extrabold text-[#9A8E84]">
            Waiting for {host?.name ?? "the host"} to start
          </div>
        )}
        {error ? (
          <p className="mt-2 text-center text-sm font-bold text-[#C2412D]" role="alert">
            {error}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function SettingRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-h-[52px] items-center justify-between gap-3 border-b border-[#F3EBE3] px-4 py-1.5 last:border-b-0">
      <span className="font-bold text-[#1C1612]">{label}</span>
      {children}
    </div>
  );
}

function Stepper({
  label,
  value,
  onMinus,
  onPlus,
  minusDisabled,
  plusDisabled,
}: {
  label: string;
  value: string;
  onMinus: () => void;
  onPlus: () => void;
  minusDisabled: boolean;
  plusDisabled: boolean;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        aria-label={`Decrease ${label}`}
        data-testid={`${label}-minus`}
        disabled={minusDisabled}
        onClick={onMinus}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFE4D8] text-[22px] font-bold text-[#FF5A36] disabled:opacity-35"
      >
        −
      </button>
      <span className="w-14 text-center font-extrabold" data-testid={`${label}-value`}>
        {value}
      </span>
      <button
        type="button"
        aria-label={`Increase ${label}`}
        data-testid={`${label}-plus`}
        disabled={plusDisabled}
        onClick={onPlus}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFE4D8] text-[22px] font-bold text-[#FF5A36] disabled:opacity-35"
      >
        +
      </button>
    </div>
  );
}

function CopyIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <rect x="4.5" y="4.5" width="7" height="7" rx="1.5" stroke="#FF5A36" strokeWidth="1.6" />
      <path d="M9.5 4.5V3.2A1.2 1.2 0 0 0 8.3 2H3.2A1.2 1.2 0 0 0 2 3.2v5.1A1.2 1.2 0 0 0 3.2 9.5H4.5" stroke="#FF5A36" strokeWidth="1.6" />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M6 8.2 8.2 6M5.2 6.2 4 7.4a2.2 2.2 0 0 0 3.1 3.1l1.2-1.2M8.8 7.8 10 6.6a2.2 2.2 0 0 0-3.1-3.1L5.7 4.7" stroke="#FF5A36" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
