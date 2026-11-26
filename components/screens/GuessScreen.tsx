"use client";

import { useState } from "react";
import { locationsForPack, type PackId } from "@/lib/locations";
import { Background } from "../Background";
import { LocationArt } from "../LocationArt";
import { PillButton } from "../ui";

export function GuessScreen({
  packId,
  error,
  busy,
  onBack,
  onLock,
}: {
  packId: PackId;
  error: string | null;
  busy: boolean;
  onBack: () => void;
  onLock: (locationId: string) => void;
}) {
  const locations = locationsForPack(packId);
  const [selected, setSelected] = useState<string | null>(null);
  const choice = locations.find((location) => location.id === selected);

  return (
    <div className="relative mx-auto flex h-dvh w-full max-w-[430px] flex-col overflow-hidden">
      <Background tone="spy" />
      <header className="relative z-10 grid grid-cols-3 items-center px-5 pt-[max(16px,env(safe-area-inset-top))]">
        <button type="button" onClick={onBack} className="text-left text-[16px] font-extrabold" data-testid="guess-back">
          Back
        </button>
        <p className="text-center text-[20px] font-black tracking-[-0.03em]">Spyfall</p>
        <span />
      </header>
      <div className="relative z-10 flex-1 overflow-y-auto px-5 pt-4">
        <h1 className="text-[36px] font-black leading-[0.95] tracking-[-0.04em]">Guess the location</h1>
        <p className="mt-2 max-w-[34ch] text-[16px] font-semibold leading-snug text-[#6A5F56]">
          Name it exactly. If you’re wrong, you lose.
        </p>
        <ul className="mt-4 space-y-2 pb-4">
          {[...locations].sort((a, b) => a.name.localeCompare(b.name)).map((location) => {
            const on = location.id === selected;
            return (
              <li key={location.id}>
                <button
                  type="button"
                  data-testid="guess-option"
                  onClick={() => setSelected(location.id)}
                  className={`flex w-full items-center gap-3 rounded-[16px] border-2 bg-white px-3 py-2.5 text-left ${
                    on ? "border-[#5146C8] bg-[#F4F1FF]" : "border-transparent"
                  }`}
                >
                  <LocationArt id={location.id} size={26} />
                  <span className="flex-1 font-extrabold">{location.name}</span>
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full border-2 ${on ? "border-[#5146C8]" : "border-[#E4D9CF]"}`}
                  >
                    {on ? <span className="h-3 w-3 rounded-full bg-[#5146C8]" /> : null}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="relative z-10 px-5 pt-2 pb-[max(16px,env(safe-area-inset-bottom))]">
        <PillButton
          data-testid="lock-guess"
          tone="purple"
          disabled={!choice || busy}
          onClick={() => choice && onLock(choice.id)}
        >
          {choice ? `Lock in ${choice.name}` : "Lock in a location"}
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
