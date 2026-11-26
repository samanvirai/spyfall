export type Tone = "home" | "lobby" | "location" | "spy" | "round" | "vote" | "caught" | "escaped";

const BLOBS: Record<Tone, { className: string; color: string }[]> = {
  home: [
    { className: "-right-16 -top-20 h-72 w-72", color: "#FFD5BE" },
    { className: "-left-24 top-[42%] h-56 w-56", color: "#FFE6AE" },
    { className: "-right-8 bottom-6 h-52 w-52", color: "#CFF3E4" },
  ],
  lobby: [
    { className: "-right-20 -top-24 h-72 w-72", color: "#FFD9C4" },
    { className: "-left-16 bottom-24 h-48 w-48", color: "#D7F6EA" },
  ],
  location: [
    { className: "-right-10 -top-16 h-80 w-80", color: "#FFE08A" },
    { className: "-left-20 bottom-10 h-56 w-56", color: "#D5F6EA" },
  ],
  spy: [
    { className: "-right-12 -top-16 h-80 w-80", color: "#DDD6FB" },
    { className: "-left-24 top-28 h-52 w-52", color: "#FFE7B5" },
    { className: "right-0 bottom-0 h-56 w-56", color: "#E4DEFB" },
  ],
  round: [
    { className: "-right-16 -top-20 h-64 w-64", color: "#FFD9C6" },
    { className: "-right-8 bottom-16 h-48 w-48", color: "#D4F3E6" },
  ],
  vote: [
    { className: "-right-12 -top-16 h-64 w-64", color: "#FFD7C2" },
    { className: "-left-20 top-40 h-48 w-48", color: "#FFE7B8" },
  ],
  caught: [
    { className: "-right-10 -top-10 h-64 w-64", color: "#C8F3DE" },
    { className: "-left-16 bottom-10 h-56 w-56", color: "#E5F8EF" },
    { className: "right-6 top-48 h-40 w-40", color: "#DDF6EA" },
  ],
  escaped: [
    { className: "-right-8 -top-8 h-64 w-64", color: "#DDD6FB" },
    { className: "-left-16 top-32 h-52 w-52", color: "#FFE8C2" },
    { className: "right-0 bottom-8 h-48 w-48", color: "#E6E0FC" },
  ],
};

const BACKGROUNDS: Record<Tone, string> = {
  home: "#FFF6EF",
  lobby: "#FFF6EF",
  location: "#FFF8F1",
  spy: "#F7F5FC",
  round: "#FFF6EF",
  vote: "#FFF6EF",
  caught: "#F4FBF7",
  escaped: "#F6F5FC",
};

export function Background({ tone }: { tone: Tone }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" style={{ background: BACKGROUNDS[tone] }} aria-hidden="true">
      {BLOBS[tone].map((blob) => (
        <div
          key={blob.className}
          className={`absolute rounded-full ${blob.className}`}
          style={{ background: `radial-gradient(circle, ${blob.color} 0%, ${blob.color}00 70%)` }}
        />
      ))}
    </div>
  );
}

export function shellBg(tone: Tone): string {
  return BACKGROUNDS[tone];
}
