"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { Background } from "../Background";
import { SpyMascot } from "../SpyMascot";
import { PillButton } from "../ui";

export function HomeScreen({
  initialCode,
  initialName,
  error,
  busy,
  onCreate,
  onJoin,
}: {
  initialCode: string;
  initialName: string;
  error: string | null;
  busy: boolean;
  onCreate: (name: string) => void;
  onJoin: (name: string, code: string) => void;
}) {
  const savedName = useSyncExternalStore(
    (onChange) => {
      window.addEventListener("storage", onChange);
      return () => window.removeEventListener("storage", onChange);
    },
    () => localStorage.getItem("spyfall.name") ?? "",
    () => "",
  );
  const [draft, setDraft] = useState<string | null>(initialName || null);
  const name = draft ?? savedName;
  const [chars, setChars] = useState<string[]>(() => {
    const seed = initialCode.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 4).split("");
    return [0, 1, 2, 3].map((index) => seed[index] ?? "");
  });
  const inputs = useRef<Array<HTMLInputElement | null>>([]);
  const code = chars.join("");
  const named = name.trim().length > 0;

  function write(index: number, raw: string) {
    const cleaned = raw.toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (cleaned.length > 1) {
      const next = ["", "", "", ""];
      cleaned.slice(0, 4).split("").forEach((char, i) => {
        next[i] = char;
      });
      setChars(next);
      inputs.current[Math.min(cleaned.length, 3)]?.focus();
      return;
    }
    const next = [...chars];
    next[index] = cleaned;
    setChars(next);
    if (cleaned && index < 3) inputs.current[index + 1]?.focus();
  }

  return (
    <div className="relative mx-auto flex min-h-dvh w-full max-w-[430px] flex-col overflow-x-hidden px-5 pt-[max(18px,env(safe-area-inset-top))] pb-[max(18px,env(safe-area-inset-bottom))]">
      <Background tone="home" />
      <header className="relative z-10 flex items-center gap-2.5 pt-1">
        <SpyMascot className="h-11 w-10" />
        <span className="text-[22px] font-black tracking-[-0.04em] text-[#1C1612]">Spyfall</span>
      </header>

      <div className="relative z-10 mt-7">
        <div className="relative">
          <h1 className="relative z-10 max-w-[250px] text-[52px] font-black leading-[0.9] tracking-[-0.045em] text-[#1C1612]">
            One of
            <br />
            you is the
            <br />
            <span className="text-[#FF5A36]">spy.</span>
          </h1>
          <SpyMascot className="pointer-events-none absolute -top-3 right-[-6px] h-[168px] w-[142px]" />
        </div>
        <p className="relative z-10 mt-4 max-w-[34ch] text-[17px] font-semibold leading-snug text-[#6A5F56]">
          Everyone else shares a secret location. Ask questions, catch the spy — or pull off the perfect bluff.
        </p>
      </div>

      <div className="relative z-10 mt-auto flex flex-col gap-3 pt-8">
        <input
          data-testid="name-input"
          value={name}
          maxLength={16}
          placeholder="Your name"
          autoFocus={Boolean(initialCode)}
          autoComplete="nickname"
          enterKeyHint="done"
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && named) onCreate(name);
          }}
          className="h-14 w-full rounded-[18px] border-2 border-transparent bg-white px-4 text-[16px] font-extrabold text-[#1C1612] shadow-[0_8px_24px_rgba(80,40,10,0.05)] outline-none placeholder:font-bold placeholder:text-[#C3B7AD] focus:border-[#FF5A36]"
        />
        <PillButton
          data-testid="create-room"
          type="button"
          disabled={!named || busy}
          onClick={() => onCreate(name)}
        >
          Create a room
        </PillButton>

        <div className="flex items-center gap-3 py-1">
          <span className="h-px flex-1 bg-[#E7DDD3]" />
          <span className="text-[11px] font-extrabold tracking-[0.16em] text-[#B3A79E]">OR JOIN WITH A CODE</span>
          <span className="h-px flex-1 bg-[#E7DDD3]" />
        </div>

        <div className="grid grid-cols-4 gap-2.5">
          {chars.map((char, index) => (
            <input
              key={index}
              data-testid="code-input"
              ref={(node) => {
                inputs.current[index] = node;
              }}
              value={char}
              inputMode="text"
              autoCapitalize="characters"
              autoCorrect="off"
              spellCheck={false}
              maxLength={index === 0 ? 4 : 1}
              aria-label={`Code character ${index + 1}`}
              autoFocus={!initialCode && index === 0}
              onChange={(event) => write(index, event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Backspace" && !chars[index] && index > 0) {
                  inputs.current[index - 1]?.focus();
                  const next = [...chars];
                  next[index - 1] = "";
                  setChars(next);
                }
                if (event.key === "Enter" && code.length === 4 && named) onJoin(name, code);
              }}
              onFocus={(event) => event.target.select()}
              className="codeslot h-[68px] rounded-[18px] border-2 border-transparent bg-white text-center text-[28px] font-black text-[#1C1612] shadow-[0_8px_22px_rgba(80,40,10,0.05)] outline-none focus:border-[#FF5A36]"
            />
          ))}
        </div>

        <PillButton
          data-testid="join-room"
          type="button"
          tone={named && code.length === 4 ? "white" : "ghost"}
          disabled={!named || code.length !== 4 || busy}
          onClick={() => onJoin(name, code)}
        >
          Join room
        </PillButton>
        {error ? (
          <p className="text-center text-sm font-bold text-[#C2412D]" role="alert">
            {error}
          </p>
        ) : null}
      </div>
    </div>
  );
}
