import { Suspense } from "react";
import { GameApp } from "@/components/GameApp";
import { SpyMascot } from "@/components/SpyMascot";

export default function Page() {
  return (
    <Suspense fallback={<Splash />}>
      <GameApp />
    </Suspense>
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
