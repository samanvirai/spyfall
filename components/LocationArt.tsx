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
    case "central-park-boathouse":
      return (
        <>
          <path d="M6 32c6-10 30-10 36 0" fill="#7AD7C2" />
          <path d="M14 32c4 5 16 5 20 0" fill="#E6B325" />
          <path d="M20 32v-8h8v8" fill="#FF8A5C" />
          <path d="M23 24h2v-6" stroke="#8A5A2A" strokeWidth="2" />
          <circle cx="36" cy="16" r="5" fill="#2EBF9A" />
          <path d="M36 21c-2 3-2 5 0 7" stroke="#1AA88A" strokeWidth="2" fill="none" />
        </>
      );
    case "times-square":
      return (
        <>
          <rect x="8" y="8" width="14" height="18" rx="2" fill="#FF5A36" />
          <rect x="26" y="12" width="14" height="14" rx="2" fill="#F6C445" />
          <rect x="14" y="28" width="20" height="12" rx="2" fill="#5146C8" />
          <path d="M12 14h6M30 17h6M18 33h12" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case "grand-central-terminal":
      return (
        <>
          <path d="M8 40V22l16-12 16 12v18z" fill="#E6B325" />
          <circle cx="24" cy="24" r="6" fill="#FFF6EF" />
          <path d="M24 20v4l3 2" stroke="#1C1612" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M16 40v-8h16v8" fill="#3A7BD5" />
        </>
      );
    case "the-met":
      return (
        <>
          <path d="M6 18h36v6H6z" fill="#E6B325" />
          <path d="M10 24h4v16h-4zM20 24h4v16h-4zM30 24h4v16h-4z" fill="#F0D36A" />
          <path d="M6 40h36v4H6z" fill="#E6B325" />
          <path d="M18 12h12l2 6H16z" fill="#FF5A36" />
        </>
      );
    case "moma":
      return (
        <>
          <rect x="8" y="10" width="32" height="28" rx="3" fill="#FFF6EF" stroke="#1C1612" strokeWidth="2" />
          <rect x="14" y="16" width="10" height="14" fill="#FF5A36" />
          <circle cx="32" cy="22" r="5" fill="#F6C445" />
          <path d="M28 32h10" stroke="#5146C8" strokeWidth="3" strokeLinecap="round" />
        </>
      );
    case "statue-of-liberty-ferry":
      return (
        <>
          <path d="M8 30h32l-4 8H12z" fill="#3A7BD5" />
          <path d="M14 30V22h20v8" fill="#7EB6F0" />
          <path d="M30 8v10" stroke="#2EBF9A" strokeWidth="2.4" />
          <path d="M30 8c4 2 6 4 6 6h-6" fill="#7AD7C2" />
          <circle cx="30" cy="20" r="2" fill="#E6B325" />
        </>
      );
    case "brooklyn-bridge":
      return (
        <>
          <path d="M8 34h32" stroke="#8A5A2A" strokeWidth="3" />
          <path d="M12 34V16h6v18M30 34V16h6v18" fill="#E6B325" />
          <path d="M15 18c6 8 12 8 18 0" fill="none" stroke="#3A7BD5" strokeWidth="1.6" />
          <path d="M15 22c6 6 12 6 18 0M15 26c6 4 12 4 18 0" stroke="#7EB6F0" strokeWidth="1.4" fill="none" />
        </>
      );
    case "coney-island-boardwalk":
      return (
        <>
          <circle cx="24" cy="18" r="10" fill="none" stroke="#FF5A36" strokeWidth="2.4" />
          <path d="M24 8v20M14 18h20M16 12l16 12M32 12 16 24" stroke="#F6C445" strokeWidth="1.6" />
          <path d="M6 36h36v4H6z" fill="#E6B325" />
          <path d="M8 34h6M20 34h8M34 34h6" stroke="#8A5A2A" strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case "yankee-stadium":
      return (
        <>
          <path d="M8 30c2-12 30-12 32 0" fill="#2EBF9A" />
          <path d="M14 30c2-6 18-6 20 0" fill="#D7F6E8" />
          <circle cx="24" cy="26" r="3" fill="#F6C445" />
          <path d="M8 30h32v6H8z" fill="#1C1612" />
        </>
      );
    case "madison-square-garden":
      return (
        <>
          <ellipse cx="24" cy="30" rx="16" ry="8" fill="#5146C8" />
          <circle cx="24" cy="22" r="8" fill="#FF5A36" />
          <path d="M24 16v12M18 22h12" stroke="#fff" strokeWidth="2" />
          <path d="M10 34h28" stroke="#E6B325" strokeWidth="3" strokeLinecap="round" />
        </>
      );
    case "broadway-theater":
      return (
        <>
          <path d="M8 14h32v8H8z" fill="#FF5A36" />
          <path d="M12 18h4M20 18h8M32 18h4" stroke="#F6C445" strokeWidth="2" strokeLinecap="round" />
          <path d="M14 26c4 6 16 6 20 0" fill="#5146C8" />
          <path d="M18 26h12v10H18z" fill="#E4DCFB" />
        </>
      );
    case "katzs-deli":
      return (
        <>
          <path d="M10 20h28v8H10z" fill="#E6B325" />
          <path d="M12 20c2-6 6-8 12-8s10 2 12 8" fill="#2EBF9A" />
          <path d="M14 28h20v6H14z" fill="#FF8A5C" />
          <path d="M18 16v-4M30 16v-4" stroke="#8A5A2A" strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case "corner-bodega":
      return (
        <>
          <path d="M8 18h32v22H8z" fill="#F6C445" />
          <path d="M8 18h32l-4-6H12z" fill="#FF5A36" />
          <path d="M14 26h8v14h-8z" fill="#7EB6F0" />
          <path d="M26 26h10v6H26zM26 34h10v6H26z" fill="#FFF6EF" />
          <circle cx="34" cy="30" r="1.4" fill="#1C1612" />
        </>
      );
    case "halal-cart":
      return (
        <>
          <path d="M8 28h28v8H8z" fill="#E6B325" />
          <path d="M12 28V16h20v12" fill="#FF5A36" />
          <path d="M16 16c0-4 16-4 16 0" fill="#F6C445" />
          <circle cx="14" cy="38" r="3" fill="#1C1612" />
          <circle cx="32" cy="38" r="3" fill="#1C1612" />
          <path d="M36 22h6" stroke="#8A5A2A" strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case "dollar-pizza-slice-shop":
      return (
        <>
          <path d="M24 8 40 36H8z" fill="#F6C445" />
          <path d="M24 14 34 34H14z" fill="#FF5A36" />
          <circle cx="22" cy="24" r="2" fill="#2EBF9A" />
          <circle cx="27" cy="28" r="1.6" fill="#E6B325" />
          <circle cx="21" cy="30" r="1.5" fill="#C2412D" />
        </>
      );
    case "rooftop-bar":
      return (
        <>
          <path d="M6 28h8l4-10h12l4 10h8v6H6z" fill="#5146C8" />
          <path d="M18 18V10h4v8" stroke="#7EB6F0" strokeWidth="2" />
          <path d="M28 22h8l-2 8h-4z" fill="#F6C445" />
          <path d="M30 22c2-4 6-4 6 0" fill="none" stroke="#FF5A36" strokeWidth="1.8" />
        </>
      );
    case "l-train":
      return (
        <>
          <rect x="6" y="16" width="36" height="16" rx="5" fill="#3A7BD5" />
          <rect x="10" y="20" width="8" height="6" rx="1" fill="#E4F1FF" />
          <rect x="20" y="20" width="8" height="6" rx="1" fill="#E4F1FF" />
          <rect x="30" y="20" width="8" height="6" rx="1" fill="#E4F1FF" />
          <circle cx="14" cy="34" r="2.5" fill="#1C1612" />
          <circle cx="34" cy="34" r="2.5" fill="#1C1612" />
          <path d="M6 40h36" stroke="#9A8E84" strokeWidth="2" />
        </>
      );
    case "staten-island-ferry":
      return (
        <>
          <path d="M6 30h36l-5 8H11z" fill="#FF5A36" />
          <path d="M12 30V20h24v10" fill="#FFF6EF" />
          <path d="M16 24h6v6h-6zM26 24h6v6h-6z" fill="#7EB6F0" />
          <path d="M22 12h4v8h-4z" fill="#E6B325" />
        </>
      );
    case "yellow-cab":
      return (
        <>
          <path d="M8 26h32v8H8z" fill="#F6C445" />
          <path d="M14 26l4-8h12l4 8" fill="#FF8A5C" />
          <path d="M18 22h12" stroke="#7EB6F0" strokeWidth="3" />
          <circle cx="14" cy="36" r="3" fill="#1C1612" />
          <circle cx="34" cy="36" r="3" fill="#1C1612" />
          <rect x="8" y="28" width="4" height="3" fill="#fff" />
        </>
      );
    case "the-high-line":
      return (
        <>
          <path d="M6 30h36v6H6z" fill="#8A5A2A" />
          <path d="M10 30V22M24 30V18M38 30V22" stroke="#E6B325" strokeWidth="3" />
          <circle cx="14" cy="18" r="4" fill="#2EBF9A" />
          <circle cx="24" cy="14" r="5" fill="#1AA88A" />
          <circle cx="34" cy="18" r="4" fill="#7AD7C2" />
        </>
      );
    case "chelsea-market":
      return (
        <>
          <path d="M8 18h32v22H8z" fill="#FF8A5C" />
          <path d="M8 18 24 8l16 10" fill="#E6B325" />
          <path d="M14 26h6v6h-6zM22 26h6v6h-6zM30 26h6v6h-6z" fill="#FFF6EF" />
          <path d="M20 36h8v4h-8z" fill="#5146C8" />
        </>
      );
    case "smorgasburg":
      return (
        <>
          <path d="M8 28 18 14l10 14z" fill="#FF5A36" />
          <path d="M20 30 30 16l10 14z" fill="#F6C445" />
          <path d="M14 30 24 18l10 12z" fill="#2EBF9A" />
          <path d="M6 32h36v4H6z" fill="#E6B325" />
        </>
      );
    case "washington-square-park":
      return (
        <>
          <path d="M10 34V20l14-10 14 10v14" fill="none" stroke="#E6B325" strokeWidth="3" />
          <path d="M18 34V24h12v10" fill="#FFF6EF" />
          <circle cx="24" cy="40" r="3" fill="#7EB6F0" />
          <path d="M8 42h32" stroke="#2EBF9A" strokeWidth="2" />
        </>
      );
    case "rockefeller-center-ice-rink":
      return (
        <>
          <ellipse cx="24" cy="30" rx="16" ry="8" fill="#7EB6F0" />
          <ellipse cx="24" cy="30" rx="10" ry="4" fill="#E4F1FF" />
          <circle cx="24" cy="16" r="4" fill="#FF5A36" />
          <path d="M24 20v8M18 24l6 4 8-6" stroke="#5146C8" strokeWidth="2" strokeLinecap="round" fill="none" />
        </>
      );
    case "bryant-park-winter-village":
      return (
        <>
          <path d="M8 30 16 16l8 14z" fill="#FF5A36" />
          <path d="M22 32 30 18l8 14z" fill="#2EBF9A" />
          <path d="M6 34h36" stroke="#E6B325" strokeWidth="3" />
          <circle cx="24" cy="12" r="3" fill="#F6C445" />
          <path d="M24 6v3M20 10h3M25 10h3" stroke="#F6C445" strokeWidth="1.6" strokeLinecap="round" />
        </>
      );
    case "trader-joes-union-square":
      return (
        <>
          <path d="M14 18h20l-2 20H16z" fill="#FF5A36" />
          <path d="M18 18c0-6 12-6 12 0" fill="none" stroke="#E6B325" strokeWidth="2.4" />
          <circle cx="24" cy="28" r="4" fill="#F6C445" />
          <path d="M24 24c2 2 2 4 0 6" stroke="#2EBF9A" strokeWidth="1.6" fill="none" />
        </>
      );
    case "tjs-equinox":
    case "equinox":
      return (
        <>
          <path d="M8 22h8v4H8zM32 22h8v4h-8z" fill="#1C1612" />
          <path d="M16 20h16v8H16z" fill="#5146C8" />
          <path d="M20 18h8v12h-8z" fill="#7C6AE8" />
          <path d="M14 24h20" stroke="#E4DCFB" strokeWidth="2" />
        </>
      );
    case "nyu-library":
      return (
        <>
          <path d="M8 14h14v24H8z" fill="#3A7BD5" />
          <path d="M26 14h14v24H26z" fill="#7EB6F0" />
          <path d="M10 20h10M10 26h10M28 20h10M28 26h10" stroke="#FFF6EF" strokeWidth="2" />
          <path d="M22 12v28" stroke="#E6B325" strokeWidth="2" />
        </>
      );
    case "wall-street-trading-floor":
      return (
        <>
          <path d="M8 34h6V22h-6zM18 34h6V16h-6zM28 34h6V24h-6zM38 34h4V12h-4z" fill="#2EBF9A" />
          <path d="M8 26l8-8 8 6 10-12" fill="none" stroke="#FF5A36" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
    case "studio-walk-up-apartment":
      return (
        <>
          <path d="M16 8h22v32H16z" fill="#FF8A5C" />
          <path d="M20 14h6v6h-6zM30 14h6v6h-6zM20 24h6v6h-6zM30 24h6v6h-6z" fill="#FFF6EF" />
          <path d="M8 40V28h8v12" fill="#E6B325" />
          <path d="M10 32h4M10 36h4" stroke="#8A5A2A" strokeWidth="1.6" />
        </>
      );
    case "zero-bond":
      return (
        <>
          <path d="M14 40V18h20v22z" fill="#1C1612" />
          <path d="M20 40V28h8v12" fill="#E6B325" />
          <path d="M18 14c6 6 12 2 16-2" stroke="#FF5A36" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <circle cx="34" cy="12" r="2.5" fill="#F6C445" />
        </>
      );
    case "casa-cipriani":
      return (
        <>
          <path d="M8 40V20l16-10 16 10v20z" fill="#E6B325" />
          <path d="M18 40V26h12v14" fill="#FFF6EF" />
          <path d="M14 22h4v8h-4zM30 22h4v8h-4z" fill="#3A7BD5" />
          <circle cx="24" cy="16" r="2" fill="#FF5A36" />
        </>
      );
    case "the-ned":
      return (
        <>
          <path d="M8 40V16h32v24z" fill="#5146C8" />
          <path d="M8 16h32v6H8z" fill="#E6B325" />
          <path d="M14 26h6v6h-6zM22 26h6v6h-6zM30 26h6v6h-6z" fill="#E4DCFB" />
          <path d="M20 36h8v4h-8z" fill="#F6C445" />
        </>
      );
    case "chez-margaux":
      return (
        <>
          <path d="M24 8c6 8 8 12 8 16a8 8 0 0 1-16 0c0-4 2-8 8-16z" fill="#7C6AE8" />
          <path d="M24 22v16" stroke="#E6B325" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M16 40h16" stroke="#E6B325" strokeWidth="2.4" strokeLinecap="round" />
        </>
      );
    case "anagram":
      return (
        <>
          <path d="M16 10h16l-2 14c-1 6-4 8-6 8s-5-2-6-8z" fill="#FF5A36" />
          <path d="M18 16h12" stroke="#F6C445" strokeWidth="2" />
          <path d="M22 32h4v8h-4z" fill="#E6B325" />
          <circle cx="30" cy="12" r="2" fill="#7AD7C2" />
        </>
      );
    case "6-train":
      return (
        <>
          <rect x="6" y="16" width="36" height="16" rx="5" fill="#2EBF9A" />
          <rect x="12" y="20" width="10" height="6" rx="1" fill="#E4F1FF" />
          <rect x="26" y="20" width="10" height="6" rx="1" fill="#E4F1FF" />
          <circle cx="16" cy="34" r="2.5" fill="#1C1612" />
          <circle cx="32" cy="34" r="2.5" fill="#1C1612" />
          <path d="M6 40h36" stroke="#9A8E84" strokeWidth="2" />
        </>
      );
    case "rubirosa":
      return (
        <>
          <path d="M24 10 38 34H10z" fill="#F6C445" />
          <path d="M24 16 33 32H15z" fill="#FF5A36" />
          <circle cx="22" cy="24" r="1.8" fill="#2EBF9A" />
          <circle cx="26" cy="28" r="1.5" fill="#C2412D" />
          <path d="M24 10v6" stroke="#E6B325" strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case "bond-st-sushi":
      return (
        <>
          <ellipse cx="24" cy="26" rx="14" ry="8" fill="#FFF6EF" stroke="#1C1612" strokeWidth="2" />
          <path d="M12 26c4-6 20-6 24 0" fill="#FF5A36" />
          <rect x="22" y="14" width="4" height="10" rx="1" fill="#2EBF9A" />
          <circle cx="18" cy="24" r="1.4" fill="#1C1612" />
        </>
      );
    case "5th-ave-hotel":
      return (
        <>
          <path d="M10 40V16h28v24z" fill="#FF5A36" />
          <path d="M10 16h28l-4-6H14z" fill="#E6B325" />
          <path d="M16 22h6v6h-6zM26 22h6v6h-6zM16 32h6v8h-6zM26 32h6v8h-6z" fill="#FFE4D8" />
        </>
      );
    case "riviera-office":
      return (
        <>
          <path d="M8 10h32v30H8z" fill="#7EB6F0" />
          <path d="M8 10h32v6H8z" fill="#3A7BD5" />
          <path d="M14 22h6v6h-6zM22 22h6v6h-6zM30 22h6v6h-6zM14 32h6v6h-6zM22 32h6v6h-6zM30 32h6v6h-6z" fill="#FFF6EF" />
        </>
      );
    case "cote-steak":
      return (
        <>
          <ellipse cx="24" cy="28" rx="14" ry="9" fill="#E85D4C" />
          <ellipse cx="24" cy="28" rx="8" ry="4" fill="#FF8A5C" />
          <path d="M12 18c4 2 8 2 12 0" stroke="#8A5A2A" strokeWidth="2" fill="none" strokeLinecap="round" />
          <circle cx="34" cy="16" r="3" fill="#2EBF9A" />
        </>
      );
    case "scalinatella":
      return (
        <>
          <path d="M14 16c8 2 12 8 12 14H12c0-4 0-10 2-14z" fill="#F6C445" />
          <path d="M22 18c6 4 8 8 8 14H20" fill="#FF5A36" />
          <path d="M16 34h18" stroke="#E6B325" strokeWidth="3" strokeLinecap="round" />
          <path d="M30 14c4 2 6 6 4 8" stroke="#2EBF9A" strokeWidth="2" fill="none" strokeLinecap="round" />
        </>
      );
    case "philippe-chow":
      return (
        <>
          <path d="M10 22h28v8c0 6-6 10-14 10S10 36 10 30z" fill="#FF5A36" />
          <path d="M14 22c2-8 18-8 20 0" fill="none" stroke="#E6B325" strokeWidth="2.4" />
          <path d="M18 18c2-4 10-4 12 0" stroke="#2EBF9A" strokeWidth="2" fill="none" />
        </>
      );
    case "cafe-charmant":
      return (
        <>
          <path d="M12 18h20v12a8 8 0 0 1-16 0V22h-2v-4z" fill="#FFF6EF" stroke="#1C1612" strokeWidth="2" />
          <path d="M32 22h4a4 4 0 0 1 0 8h-4" fill="none" stroke="#1C1612" strokeWidth="2" />
          <path d="M16 14c2 2 2 2 4 0s2-2 4 0 2 2 4 0" stroke="#FF5A36" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </>
      );
    case "dannys":
      return (
        <>
          <path d="M8 24h32v6H8z" fill="#E6B325" />
          <path d="M12 24c2-8 22-8 24 0" fill="#8A5A2A" />
          <path d="M16 22c2-4 14-4 16 0" fill="#2EBF9A" />
          <circle cx="24" cy="20" r="2" fill="#FF5A36" />
          <path d="M14 30h20v4H14z" fill="#F6C445" />
        </>
      );
    case "whole-foods":
      return (
        <>
          <path d="M14 18h20l-2 20H16z" fill="#2EBF9A" />
          <path d="M18 18c0-6 12-6 12 0" fill="none" stroke="#1AA88A" strokeWidth="2.4" />
          <circle cx="24" cy="28" r="5" fill="#FF5A36" />
          <path d="M24 25c2 1 2 3 0 4" stroke="#7AD7C2" strokeWidth="1.5" fill="none" />
        </>
      );
    case "great-falls-house":
      return (
        <>
          <path d="M6 24 24 8l18 16" fill="#E6B325" />
          <path d="M12 24h24v16H12z" fill="#FF8A5C" />
          <path d="M20 32h8v8h-8z" fill="#FFF6EF" />
          <path d="M16 28h4v4h-4z" fill="#7EB6F0" />
          <circle cx="34" cy="18" r="3" fill="#2EBF9A" />
        </>
      );
    case "ambassadors-club":
      return (
        <>
          <path d="M12 20h24v16H12z" fill="#FF5A36" />
          <path d="M10 18h28v6H10z" fill="#E6B325" />
          <path d="M16 28h4M24 28h8M16 32h16" stroke="#FFF6EF" strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="12" r="3" fill="#2EBF9A" />
        </>
      );
    default:
      return <circle cx="24" cy="24" r="8" fill="#FF5A36" />;
  }
}
