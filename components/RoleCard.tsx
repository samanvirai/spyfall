import type { RoomView } from "@/lib/types";
import { LocationArt } from "./LocationArt";
import { SpyMascot } from "./SpyMascot";

export function RoleCard({
  view,
  prompt = "TAP TO CONCEAL",
}: {
  view: RoomView;
  prompt?: string;
}) {
  if (view.you.isSpy) {
    return (
      <div className="relative h-full" data-testid="role-card">
        <div className="absolute inset-x-3 top-3 bottom-0 translate-y-2 rounded-[28px] bg-[#3A3494]" />
        <div className="relative flex h-full flex-col items-center justify-between rounded-[28px] border-[5px] border-white bg-[#5146C8] px-6 py-8 text-center text-white shadow-[0_18px_40px_rgba(40,30,100,0.18)]">
          <SpyMascot className="h-36 w-32" />
          <div>
            <p className="text-[12px] font-extrabold tracking-[0.18em] text-[#F0C14D]">YOUR ROLE</p>
            <h2 className="mt-2 text-[42px] font-black leading-[0.92] tracking-[-0.04em]">
              You are
              <br />
              the Spy!
            </h2>
            <p className="mt-3 text-[16px] font-semibold leading-snug text-white/85">
              Find the location. Don’t get
              <br />
              caught.
            </p>
          </div>
          <p className="text-[12px] font-extrabold tracking-[0.18em] text-white/70">{prompt}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full" data-testid="role-card">
      <div className="absolute inset-x-3 top-3 bottom-0 translate-y-2 rounded-[28px] bg-white/80 shadow" />
      <div className="relative flex h-full flex-col items-center justify-between rounded-[28px] border-[5px] border-white bg-gradient-to-b from-[#FFF8EE] to-[#FFE3CC] px-6 py-8 text-center shadow-[0_18px_40px_rgba(80,40,10,0.08)]">
        <LocationArt id={view.you.locationId ?? "beach"} size={120} />
        <div>
          <p className="text-[12px] font-extrabold tracking-[0.18em] text-[#FF5A36]">THE LOCATION</p>
          <h2 className={`mt-1 text-balance font-black tracking-[-0.04em] text-[#1C1612] ${locationTitleClass(view.you.locationName ?? "")}`}>
            {view.you.locationName}
          </h2>
          <p className="mt-2 text-[18px] font-semibold text-[#6A5F56]">
            You are the <span className="font-black text-[#1C1612]">{view.you.role}</span>
          </p>
        </div>
        <p className="text-[12px] font-extrabold tracking-[0.18em] text-[#9A8E84]">{prompt}</p>
      </div>
    </div>
  );
}

function locationTitleClass(name: string): string {
  if (name.length >= 24) return "text-[30px] leading-[0.98]";
  if (name.length >= 16) return "text-[36px] leading-[0.98]";
  return "text-[48px] leading-none";
}

export function FaceDownCard() {
  return (
    <div className="relative h-full" data-testid="face-down-card">
      <div className="absolute inset-x-3 top-3 bottom-0 translate-y-2 rounded-[28px] bg-white shadow-[0_10px_24px_rgba(80,40,10,0.05)]" />
      <div className="relative flex h-full flex-col items-center justify-between rounded-[28px] border border-[#F6EDE4] bg-[#FFFCF8] px-6 py-10 text-center shadow-[0_16px_40px_rgba(80,40,10,0.08)]">
        <div />
        <div className="flex flex-col items-center">
          <SpyMascot className="h-40 w-36" />
          <p className="text-[26px] font-black tracking-[-0.04em]">Spyfall</p>
        </div>
        <p className="text-[12px] font-extrabold tracking-[0.18em] text-[#9A8E84]">TAP TO REVEAL</p>
      </div>
    </div>
  );
}
