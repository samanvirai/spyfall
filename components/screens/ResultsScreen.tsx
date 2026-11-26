import { resultCopy } from "@/lib/copy";
import type { PublicPlayer, RoomView } from "@/lib/types";
import { Background, type Tone } from "../Background";
import { SpyMascot } from "../SpyMascot";
import { Avatar, PillButton } from "../ui";

export function ResultsScreen({
  view,
  busy,
  error,
  onAgain,
  onNew,
}: {
  view: RoomView;
  busy: boolean;
  error: string | null;
  onAgain: () => void;
  onNew: () => void;
}) {
  const result = view.result;
  if (!result) return null;
  const copy = resultCopy(result);
  const spyWon = result.winner === "spy";
  const tone: Tone = spyWon ? "escaped" : "caught";
  const ink = spyWon ? "#3A3494" : "#0E9A64";

  return (
    <div className="relative mx-auto flex h-dvh w-full max-w-[430px] flex-col overflow-hidden">
      <Background tone={tone} />
      <div className="relative z-10 flex-1 overflow-y-auto px-5 pt-[max(18px,env(safe-area-inset-top))]">
        <p className="text-[20px] font-black tracking-[-0.03em]">Spyfall</p>
        <div className="mt-3 grid grid-cols-[1fr_112px] items-end gap-1">
          <div>
            <p className="text-[12px] font-extrabold tracking-[0.16em]" style={{ color: ink }} data-testid="results-kicker">
              {copy.kicker}
            </p>
            <h1
              className="mt-1 text-[58px] font-black leading-[0.86] tracking-[-0.045em]"
              style={{ color: ink }}
              data-testid="results-title"
            >
              {copy.title === "Got away!" ? (
                <>
                  Got
                  <br />
                  away!
                </>
              ) : (
                copy.title
              )}
            </h1>
          </div>
          <div className="relative">
            <SpyMascot className="h-[124px] w-[112px]" />
            {!spyWon ? <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-[#1AA88A]" /> : null}
          </div>
        </div>
        <p className="relative z-10 mt-3 text-[17px] font-semibold leading-snug text-[#5E564E]" data-testid="results-body">
          {copy.body}
        </p>

        <div className="mt-5 space-y-2.5 pb-4">
          <div className="flex items-center gap-3 rounded-[22px] bg-[#E7E1FB] px-4 py-3.5">
            <div className="flex -space-x-2">
              {result.spies.map((spy) => (
                <Avatar key={spy.id} initials={spy.initials} color={spy.color} />
              ))}
            </div>
            <div>
              <p className="text-[11px] font-extrabold tracking-[0.16em] text-[#8D82B0]">
                {result.spies.length > 1 ? "THE SPIES" : "THE SPY"}
              </p>
              <p className="text-[20px] font-black leading-tight">{names(result.spies)}</p>
            </div>
          </div>

          <InfoCard label="THE LOCATION">{result.locationName}</InfoCard>

          {result.reason === "wrong_vote" && result.accused ? (
            <InfoCard label="WRONG VOTE">{result.accused.name} was accused</InfoCard>
          ) : null}
          {result.reason === "spy_guess_wrong" && result.guessLocationName ? (
            <InfoCard label="THE GUESS">{result.guessLocationName}</InfoCard>
          ) : null}

          <div className="rounded-[22px] bg-[#D7F6E8] px-4 py-3.5">
            <p className="text-[11px] font-extrabold tracking-[0.16em] text-[#3D8F6E]">
              {result.winners.length === 1 ? "WINNER" : "WINNERS"}
            </p>
            <p className="mt-0.5 text-[20px] font-black leading-tight">{names(result.winners)}</p>
          </div>
        </div>
      </div>

      <div className="relative z-10 space-y-2.5 px-5 pt-2 pb-[max(16px,env(safe-area-inset-bottom))]">
        <PillButton data-testid="play-again" tone={spyWon ? "purple" : "orange"} disabled={busy} onClick={onAgain}>
          Play again
        </PillButton>
        <PillButton data-testid="new-room" tone="white" disabled={busy} onClick={onNew}>
          New room
        </PillButton>
        {error ? <p className="text-center text-sm font-bold text-[#C2412D]">{error}</p> : null}
      </div>
    </div>
  );
}

function InfoCard({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-[22px] border border-[#F3E9E0] bg-white px-4 py-3.5">
      <p className="text-[11px] font-extrabold tracking-[0.16em] text-[#9A8E84]">{label}</p>
      <p className="mt-0.5 text-[20px] font-black leading-tight">{children}</p>
    </div>
  );
}

function names(players: PublicPlayer[]): string {
  return players.map((player) => player.name).join(", ");
}
