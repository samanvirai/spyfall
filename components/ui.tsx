import type { ButtonHTMLAttributes, ReactNode } from "react";

export function Avatar({
  initials,
  color,
  size = 40,
}: {
  initials: string;
  color: string;
  size?: number;
}) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full font-extrabold tracking-tight text-white"
      style={{ background: color, width: size, height: size, fontSize: size * 0.34 }}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}

export function ReadyMark() {
  return (
    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1FB573]" aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M3 7.2 5.7 10 11 4.2" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

const TONES = {
  orange: "bg-[#FF5A36] text-white shadow-[0_10px_22px_rgba(255,90,54,0.32)]",
  purple: "bg-[#5146C8] text-white shadow-[0_10px_22px_rgba(81,70,200,0.30)]",
  white: "border border-[#F0E4DA] bg-white text-[#1C1612] shadow-[0_8px_18px_rgba(80,40,10,0.05)]",
  ghost: "border border-[#F3EBE3] bg-white text-[#C9BEB4]",
} as const;

export function PillButton({
  tone = "orange",
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: keyof typeof TONES }) {
  return (
    <button
      {...props}
      className={`flex min-h-14 w-full items-center justify-center rounded-full px-5 text-center text-[17px] font-extrabold leading-tight tracking-tight transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:active:scale-100 ${TONES[tone]} ${className}`}
    >
      {children}
    </button>
  );
}

export function Field({ children }: { children: ReactNode }) {
  return <label className="block">{children}</label>;
}
