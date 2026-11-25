type IconProps = { id: string; size?: number; muted?: boolean };

export function LocationArt({ id, size = 28, muted = false }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      style={muted ? { opacity: 0.45 } : undefined}
    >
      <Icon id={id} />
    </svg>
  );
}

function Icon({ id }: { id: string }) {
  switch (id) {
    case "airplane":
      return (
        <>
          <path d="M8 26h32l-6 4H14z" fill="#7EB6F0" />
          <path d="M24 10l4 16h-8z" fill="#3A7BD5" />
          <path d="M10 26l6-6h6l-4 6zM38 26l-6-6h-6l4 6z" fill="#5C9BE0" />
          <path d="M20 30h8l-2 6h-4z" fill="#3A7BD5" />
        </>
      );
    case "bank":
      return (
        <>
          <path d="M8 18 24 8l16 10H8z" fill="#E6B325" />
          <path d="M12 20h4v14h-4zM22 20h4v14h-4zM32 20h4v14h-4z" fill="#F0D36A" />
          <path d="M8 34h32v4H8z" fill="#E6B325" />
        </>
      );
    case "beach":
      return (
        <>
          <circle cx="34" cy="14" r="6" fill="#F6C445" />
          <path d="M16 30v12" stroke="#E07A3D" strokeWidth="2" strokeLinecap="round" />
          <path d="M16 30c6-8 12-2 12 2 0-6 6-8 8-4-6 2-10 4-20 2z" fill="#FF5A36" />
          <path d="M6 28c6 3 8 3 12 0s8-3 12 0 8 3 12 0" fill="none" stroke="#2EBF9A" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M6 34c6 3 8 3 12 0s8-3 12 0 8 3 12 0" fill="none" stroke="#1AA88A" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M8 40c6 3 8 3 12 0s8-3 12 0 6 3 10 0" fill="none" stroke="#7AD7C2" strokeWidth="2.4" strokeLinecap="round" />
        </>
      );
    case "casino":
      return (
        <>
          <path d="M24 6l3 8h8l-6.5 5 2.5 8L24 22l-7 5 2.5-8L13 14h8z" fill="#EF5E92" />
          <circle cx="14" cy="36" r="5" fill="#F6C445" />
          <circle cx="34" cy="36" r="5" fill="#7C6AE8" />
        </>
      );
    case "cathedral":
      return (
        <>
          <path d="M24 4v8M20 8h8" stroke="#3A7BD5" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M16 40V20l8-8 8 8v20z" fill="#7EB6F0" />
          <path d="M10 40V26l6-4v18zM32 40V22l6 4v14z" fill="#5C9BE0" />
          <path d="M21 40v-8h6v8z" fill="#3A7BD5" />
        </>
      );
    case "circus":
      return (
        <>
          <path d="M8 34 24 10l16 24z" fill="#FF5A36" />
          <path d="M16 34 24 20l8 14z" fill="#F6C445" />
          <path d="M6 34h36v4H6z" fill="#E6B325" />
          <circle cx="24" cy="14" r="3" fill="#1C1612" />
        </>
      );
    case "embassy":
      return (
        <>
          <path d="M10 40V18h28v22z" fill="#7C6AE8" />
          <path d="M8 18h32l-4-6H12z" fill="#5C4AD4" />
          <path d="M16 24h6v6h-6zM26 24h6v6h-6zM21 32h6v8h-6z" fill="#E4DCFB" />
          <path d="M34 8v10" stroke="#FF5A36" strokeWidth="2" />
          <path d="M34 8h8l-2 3 2 3h-8z" fill="#FF5A36" />
        </>
      );
    case "hospital":
      return (
        <>
          <rect x="8" y="8" width="32" height="32" rx="8" fill="#D7F6E8" />
          <path d="M21 14h6v6h6v6h-6v6h-6v-6h-6v-6h6z" fill="#1AA88A" />
        </>
      );
    case "hotel":
      return (
        <>
          <path d="M8 36V22a8 8 0 0 1 8-8h4v22z" fill="#FF8A5C" />
          <path d="M20 36V18h20v18z" fill="#FF5A36" />
          <path d="M26 24h6v4h-6zM26 30h6v6h-6z" fill="#FFE4D8" />
          <path d="M10 28h6v8h-6z" fill="#FFE4D8" />
        </>
      );
    case "military-base":
      return (
        <>
          <path d="M24 6 40 14v10c0 10-7 16-16 18C15 40 8 34 8 24V14z" fill="#2EBF9A" />
          <path d="M24 14v16M16 22h16" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        </>
      );
    case "movie-studio":
      return (
        <>
          <rect x="8" y="14" width="32" height="24" rx="4" fill="#1C1612" />
          <path d="M8 14h32v6H8z" fill="#FF5A36" />
          <path d="M12 14v6M20 14v6M28 14v6M36 14v6" stroke="#1C1612" strokeWidth="2" />
          <path d="M18 28h12l-2 6h-8z" fill="#F6C445" />
        </>
      );
    case "polar-station":
      return (
        <>
          <path d="M24 6v8M24 34v8M10 24h8M30 24h8M14 14l6 6M28 28l6 6M34 14l-6 6M20 28l-6 6" stroke="#7EB6F0" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="24" cy="24" r="4" fill="#3A7BD5" />
        </>
      );
    case "school":
      return (
        <>
          <path d="M24 8c6 4 10 6 10 6s-4 2-10 6c-6-4-10-6-10-6s4-2 10-6z" fill="#E85D4C" />
          <path d="M24 20c8 0 14 6 14 12H10c0-6 6-12 14-12z" fill="#2EBF9A" />
          <path d="M24 16v6" stroke="#6B8F3C" strokeWidth="2" />
        </>
      );
    case "submarine":
      return (
        <>
          <path d="M8 28c4-8 12-12 22-12 8 0 12 4 14 8 2 6-2 12-10 12H16C10 36 6 32 8 28z" fill="#3A7BD5" />
          <path d="M28 16v6h8" stroke="#5C9BE0" strokeWidth="3" strokeLinecap="round" />
          <circle cx="20" cy="27" r="3" fill="#E4F1FF" />
          <path d="M6 34c4 2 6 2 10 0s8-2 12 0 6 2 10 0" fill="none" stroke="#7AD7C2" strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case "theater":
      return (
        <>
          <path d="M10 16c0 8 4 12 8 12 2 0 4-4 4-8V12c-4 0-12 0-12 4z" fill="#EF5E92" />
          <path d="M38 16c0 8-4 12-8 12-2 0-4-4-4-8V12c4 0 12 0 12 4z" fill="#F6C445" />
          <circle cx="16" cy="18" r="2" fill="#1C1612" />
          <circle cx="32" cy="18" r="2" fill="#1C1612" />
          <path d="M14 22c1.5 2 4 2 6 0M28 20c1.5-2 4-2 6 0" stroke="#1C1612" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </>
      );
    case "pirate-ship":
      return (
        <>
          <path d="M10 32h28l-4 8H14z" fill="#E6B325" />
          <path d="M24 8v24" stroke="#8A5A2A" strokeWidth="2.4" />
          <path d="M24 10h14l-14 8z" fill="#3A7BD5" />
          <path d="M24 18H12l12 8z" fill="#7EB6F0" />
        </>
      );
    case "restaurant":
      return (
        <>
          <path d="M16 6v14c0 3-4 3-4 0V6" stroke="#FF5A36" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M14 20v22" stroke="#FF5A36" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M18 6v10M14 6v10" stroke="#FF5A36" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M30 6c4 6 4 10 4 14h-6V6" stroke="#F08A24" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M31 20v22" stroke="#F08A24" strokeWidth="2.4" strokeLinecap="round" />
        </>
      );
    case "space-station":
      return (
        <>
          <circle cx="24" cy="24" r="8" fill="#7EB6F0" />
          <ellipse cx="24" cy="24" rx="18" ry="7" fill="none" stroke="#3A7BD5" strokeWidth="2.4" />
          <circle cx="24" cy="24" r="3" fill="#E4F1FF" />
        </>
      );
    case "supermarket":
      return (
        <>
          <path d="M10 12h6l4 18h16l4-12H18" fill="none" stroke="#FF5A36" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="22" cy="36" r="3" fill="#F08A24" />
          <circle cx="34" cy="36" r="3" fill="#F08A24" />
        </>
      );
    case "university":
      return (
        <>
          <path d="M6 20 24 10l18 10-18 10z" fill="#3A7BD5" />
          <path d="M14 24v8c0 4 4 8 10 8s10-4 10-8v-8" fill="#7EB6F0" />
          <path d="M40 20v12" stroke="#E6B325" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="40" cy="34" r="2" fill="#E6B325" />
        </>
      );
    default:
      return <circle cx="24" cy="24" r="8" fill="#FF5A36" />;
  }
}
