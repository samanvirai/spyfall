"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import type { PackId } from "@/lib/locations";
import type { ClientAction, RoomView } from "@/lib/types";
import { HomeScreen } from "./screens/HomeScreen";
import { GuessScreen } from "./screens/GuessScreen";
import { LobbyScreen } from "./screens/LobbyScreen";
import { ResultsScreen } from "./screens/ResultsScreen";
import { RevealScreen } from "./screens/RevealScreen";
import { RoundScreen } from "./screens/RoundScreen";
import { VoteScreen } from "./screens/VoteScreen";
import { SpyMascot } from "./SpyMascot";

const PLAYER_KEY = "spyfall.playerId";
const NAME_KEY = "spyfall.name";
const ROOM_KEY = "spyfall.room";

function playerId(): string {
  const existing = localStorage.getItem(PLAYER_KEY);
  if (existing) return existing;
  const id = crypto.randomUUID();
  localStorage.setItem(PLAYER_KEY, id);
  return id;
}

function seenKey(view: RoomView) {
  return `spyfall.seen.${view.code}.${view.roundId}`;
}

export function GameApp() {
  const params = useSearchParams();
  const initialCode = (params.get("code") ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 4);
  const [view, setView] = useState<RoomView | null>(null);
  const [booting, setBooting] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const versionRef = useRef(0);
  const viewRef = useRef<RoomView | null>(null);
  const offsetRef = useRef(0);
  const tickSent = useRef(false);

  useEffect(() => {
    viewRef.current = view;
  }, [view]);

  const flash = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 1600);
  }, []);

  const goHome = useCallback((message?: string) => {
    localStorage.removeItem(ROOM_KEY);
    versionRef.current = 0;
    setView(null);
    setError(null);
    window.history.replaceState(null, "", "/");
    if (message) flash(message);
  }, [flash]);

  const accept = useCallback((next: RoomView) => {
    if (next.version < versionRef.current) return;
    versionRef.current = next.version;
    offsetRef.current = next.serverNow - Date.now();
    setView(next);
    localStorage.setItem(ROOM_KEY, next.code);
    localStorage.setItem(NAME_KEY, next.you.name);
    const search = `?code=${next.code}`;
    if (window.location.search !== search) window.history.replaceState(null, "", `/${search}`);
  }, []);

  const act = useCallback(
    async (action: ClientAction) => {
      const current = viewRef.current;
      if (!current) return false;
      setBusy(true);
      setError(null);
      try {
        const response = await fetch(`/api/rooms/${current.code}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ playerId: current.you.id, action }),
        });
        const data = (await response.json()) as { view?: RoomView; error?: string; closed?: boolean };
        if (data.closed) {
          goHome();
          return true;
        }
        if (!response.ok || !data.view) {
          setError(data.error || "Something went wrong");
          return false;
        }
        accept(data.view);
        return true;
      } catch {
        setError("Connection problem. Try again.");
        return false;
      } finally {
        setBusy(false);
      }
    },
    [accept, goHome],
  );

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now() + offsetRef.current), 250);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    let cancel = false;
    const id = playerId();
    const saved = localStorage.getItem(ROOM_KEY);
    const code = initialCode && saved && initialCode !== saved ? "" : saved || "";
    if (!code) {
      queueMicrotask(() => {
        if (!cancel) setBooting(false);
      });
      return;
    }
    fetch(`/api/rooms/${code}?playerId=${encodeURIComponent(id)}`, { cache: "no-store" })
      .then(async (response) => {
        const data = (await response.json()) as { view?: RoomView };
        if (cancel) return;
        if (response.ok && data.view) accept(data.view);
        else localStorage.removeItem(ROOM_KEY);
      })
      .catch(() => {
        if (!cancel) setError("Couldn't reconnect. You can still join with the code.");
      })
      .finally(() => {
        if (!cancel) setBooting(false);
      });
    return () => {
      cancel = true;
    };
  }, [initialCode, accept]);

  const roomCode = view?.code;
  const selfId = view?.you.id;

  useEffect(() => {
    if (!roomCode || !selfId) return;
    let stop = false;
    let timer = 0;
    const code = roomCode;
    const id = selfId;
    async function poll() {
      if (stop) return;
      try {
        const response = await fetch(`/api/rooms/${code}?playerId=${encodeURIComponent(id)}`, { cache: "no-store" });
        const data = (await response.json()) as { view?: RoomView; error?: string };
        if (stop) return;
        if (response.status === 404) {
          goHome("That room closed.");
          return;
        }
        if (response.status === 403) {
          goHome();
          return;
        }
        if (data.view) accept(data.view);
      } catch {
        // The next poll retries. A blip shouldn't kick anyone out.
      }
      if (!stop) timer = window.setTimeout(poll, 1000);
    }
    timer = window.setTimeout(poll, 1000);
    return () => {
      stop = true;
      window.clearTimeout(timer);
    };
  }, [roomCode, selfId, accept, goHome]);

  useEffect(() => {
    tickSent.current = false;
  }, [view?.roundId, view?.phase]);

  useEffect(() => {
    if (!view || view.phase !== "playing" || view.roundEndsAt === null) return;
    if (now >= view.roundEndsAt && !tickSent.current) {
      tickSent.current = true;
      void act({ type: "tick" });
    }
  }, [now, view, act]);

  async function createRoom(name: string) {
    setBusy(true);
    setError(null);
    try {
      const response = await fetch("/api/rooms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ playerId: playerId(), name: name.trim() }),
      });
      const data = (await response.json()) as { view?: RoomView; error?: string };
      if (!response.ok || !data.view) {
        setError(data.error || "Couldn't create a room");
        return;
      }
      accept(data.view);
    } catch {
      setError("Connection problem. Try again.");
    } finally {
      setBusy(false);
    }
  }

  async function joinRoom(name: string, code: string) {
    setBusy(true);
    setError(null);
    try {
      const response = await fetch(`/api/rooms/${code}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ playerId: playerId(), action: { type: "join", name: name.trim() } }),
      });
      const data = (await response.json()) as { view?: RoomView; error?: string };
      if (!response.ok || !data.view) {
        setError(data.error || "Couldn't join that room");
        return;
      }
      accept(data.view);
    } catch {
      setError("Connection problem. Try again.");
    } finally {
      setBusy(false);
    }
  }

  let screen: ReactNode;
  if (booting) screen = <Splash />;
  else if (!view) {
    screen = (
      <HomeScreen
        initialCode={initialCode}
        initialName=""
        error={error}
        busy={busy}
        onCreate={createRoom}
        onJoin={joinRoom}
      />
    );
  } else if (view.phase === "lobby") {
    screen = (
      <LobbyScreen
        view={view}
        error={error}
        busy={busy}
        onLeave={() => void act({ type: "leave" })}
        onTimer={(minutes) => void act({ type: "setTimer", minutes })}
        onSpies={(count) => void act({ type: "setSpies", count })}
        onPack={(packId: PackId) => void act({ type: "setPack", packId })}
        onStart={() => void act({ type: "start" })}
        onCopy={flash}
      />
    );
  } else if (view.phase === "results" && view.result) {
    screen = (
      <ResultsScreen
        view={view}
        busy={busy}
        error={error}
        onAgain={() => void act({ type: "playAgain" })}
        onNew={() => void act({ type: "newRoom" })}
      />
    );
  } else {
    screen = (
      <RoundFlow
        key={`${view.code}:${view.roundId}`}
        view={view}
        now={now}
        error={error}
        busy={busy}
        act={act}
      />
    );
  }

  return (
    <>
      {screen}
      {toast ? (
        <div className="pointer-events-none fixed inset-x-0 top-[max(12px,env(safe-area-inset-top))] z-50 flex justify-center px-5">
          <div className="rounded-full bg-[#1C1612] px-4 py-2 text-sm font-bold text-white shadow-lg">{toast}</div>
        </div>
      ) : null}
    </>
  );
}

function RoundFlow({
  view,
  now,
  error,
  busy,
  act,
}: {
  view: RoomView;
  now: number;
  error: string | null;
  busy: boolean;
  act: (action: ClientAction) => Promise<boolean>;
}) {
  const [concealed, setConcealed] = useState(() => sessionStorage.getItem(seenKey(view)) === "1");
  const [guessing, setGuessing] = useState(false);

  if (!concealed && view.phase !== "results") {
    return (
      <RevealScreen
        view={view}
        onConceal={() => {
          sessionStorage.setItem(seenKey(view), "1");
          setConcealed(true);
        }}
      />
    );
  }

  if (view.phase === "voting") {
    return (
      <VoteScreen
        view={view}
        error={error}
        busy={busy}
        onBack={() => void act({ type: "cancelVote" })}
        onLock={(targetId) => void act({ type: "lockVote", targetId })}
      />
    );
  }

  if (guessing && view.you.isSpy) {
    return (
      <GuessScreen
        packId={view.packId}
        error={error}
        busy={busy}
        onBack={() => setGuessing(false)}
        onLock={(locationId) => void act({ type: "guess", locationId })}
      />
    );
  }

  return (
    <RoundScreen
      view={view}
      now={now}
      error={error}
      busy={busy}
      onCallVote={() => void act({ type: "callVote" })}
      onGuess={() => setGuessing(true)}
    />
  );
}

function Splash() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-[#FFF6EF]">
      <SpyMascot className="h-28 w-24" />
      <p className="text-[22px] font-black tracking-[-0.04em]">Spyfall</p>
    </div>
  );
}
