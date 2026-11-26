"use client";

import { useRef, useState } from "react";
import type { RoomView } from "@/lib/types";
import { Background, type Tone } from "../Background";
import { SpyMascot } from "../SpyMascot";
import { FaceDownCard, RoleCard } from "../RoleCard";

export function RevealScreen({ view, onConceal }: { view: RoomView; onConceal: () => void }) {
  const [flipped, setFlipped] = useState(false);
  const lock = useRef(false);
  const tone: Tone = flipped ? (view.you.isSpy ? "spy" : "location") : "home";

  function onCard() {
    if (!flipped) {
      setFlipped(true);
      lock.current = true;
      window.setTimeout(() => {
        lock.current = false;
      }, 650);
      return;
    }
    if (lock.current) return;
    onConceal();
  }

  return (
    <div className="relative mx-auto flex h-dvh w-full max-w-[430px] flex-col overflow-hidden px-5 pt-[max(16px,env(safe-area-inset-top))] pb-[max(16px,env(safe-area-inset-bottom))]">
      <Background tone={tone} />
      <header className="relative z-10 flex items-center gap-2.5">
        <SpyMascot className="h-11 w-10" />
        <span className="text-[22px] font-black tracking-[-0.04em]">Spyfall</span>
      </header>
      <div className="relative z-10 px-2 pt-8 text-center">
        <p className="text-[12px] font-extrabold tracking-[0.18em] text-[#FF5A36]">
          {flipped ? "KEEP THIS TO YOURSELF" : "LOOK ALONE"}
        </p>
        <p className="mx-auto mt-2 max-w-[30ch] text-[16px] font-semibold leading-snug text-[#6A5F56]">
          {flipped
            ? view.you.isSpy
              ? "You don’t know the location. Blend in, listen close, and guess it."
              : "You know the location. Ask naturally — and find the spy."
            : "Tap the card to see your role. Don’t let anyone else see it."}
        </p>
      </div>
      <button
        type="button"
        data-testid="reveal-card"
        onClick={onCard}
        className="card-scene relative z-10 mx-auto mt-6 w-full max-w-[360px] flex-1"
      >
        <div className={`card-inner h-full min-h-[440px] ${flipped ? "is-flipped" : ""}`}>
          <div className="card-face">
            <FaceDownCard />
          </div>
          <div className="card-face card-back">
            <RoleCard view={view} />
          </div>
        </div>
      </button>
    </div>
  );
}
