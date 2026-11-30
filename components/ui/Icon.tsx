import type { SVGProps } from "react";

export type IconName =
  | "book"
  | "file"
  | "search"
  | "pin"
  | "briefcase"
  | "cap"
  | "arrow"
  | "download"
  | "filter"
  | "spark"
  | "layers"
  | "calendar"
  | "location"
  | "users"
  | "check"
  | "external"
  | "clock"
  | "building"
  | "note"
  | "grid"
  | "whatsapp"
  | "instagram"
  | "telegram"
  | "facebook"
  | "youtube"
  | "tiktok"
  | "linkedin"
  | "x"
  | "pinterest"
  | "discord"
  | "github"
  | "snapchat"
  | "threads";

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName;
  size?: number;
};

export function Icon({ name, size = 20, ...props }: IconProps) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    ...props,
  };

  switch (name) {
    case "book":
      return (
        <svg {...common}>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
          <path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5A2.5 2.5 0 0 1 4 20.5z" />
        </svg>
      );
    case "file":
      return (
        <svg {...common}>
          <path d="M14 3v5h5" />
          <path d="M6 3h8l5 5v11a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
        </svg>
      );
    case "search":
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      );
    case "pin":
      return (
        <svg {...common}>
          <path d="M12 17v5" />
          <path d="M9 3h6l-1 6 3 3v2H7v-2l3-3z" />
        </svg>
      );
    case "briefcase":
      return (
        <svg {...common}>
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          <path d="M3 12h18" />
        </svg>
      );
    case "cap":
      return (
        <svg {...common}>
          <path d="m2 9 10-5 10 5-10 5z" />
          <path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />
        </svg>
      );
    case "arrow":
      return (
        <svg {...common}>
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      );
    case "download":
      return (
        <svg {...common}>
          <path d="M12 3v12" />
          <path d="m7 10 5 5 5-5" />
          <path d="M5 21h14" />
        </svg>
      );
    case "filter":
      return (
        <svg {...common}>
          <path d="M3 5h18l-7 8v6l-4 2v-8z" />
        </svg>
      );
    case "spark":
      return (
        <svg {...common}>
          <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
        </svg>
      );
    case "layers":
      return (
        <svg {...common}>
          <path d="m12 3 9 5-9 5-9-5z" />
          <path d="m3 13 9 5 9-5" />
        </svg>
      );
    case "calendar":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M8 3v4M16 3v4M3 10h18" />
        </svg>
      );
    case "location":
      return (
        <svg {...common}>
          <path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      );
    case "users":
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3.2" />
          <path d="M3 20c0-3 2.7-5 6-5s6 2 6 5" />
          <path d="M16 5.5a3 3 0 0 1 0 5.8M17 15c2.3.4 4 2.2 4 5" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <path d="m4 12 5 5L20 6" />
        </svg>
      );
    case "external":
      return (
        <svg {...common}>
          <path d="M14 4h6v6" />
          <path d="M20 4 11 13" />
          <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
        </svg>
      );
    case "clock":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case "building":
      return (
        <svg {...common}>
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M9 8h.01M15 8h.01M9 12h.01M15 12h.01M9 16h.01M15 16h.01" />
        </svg>
      );
    case "note":
      return (
        <svg {...common}>
          <path d="M5 3h11l3 3v15H5z" />
          <path d="M8 8h8M8 12h8M8 16h5" />
        </svg>
      );
    case "grid":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg {...common}>
          <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5z" />
          <path d="M8.5 8.5c0 3 2.5 5.5 5.5 5.5.6 0 1.2-.5 1.2-1.1 0-.3-.9-.8-1.2-.9-.3-.1-.5.4-.8.4-.9 0-2.3-1.4-2.3-2.3 0-.3.5-.5.4-.8-.1-.3-.6-1.2-.9-1.2-.6 0-1.1.6-1.1 1.2z" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "telegram":
      return (
        <svg {...common}>
          <path d="M21 4 3 11l5 2 2 6 3-4 4 3z" />
          <path d="m8 13 9-6" />
        </svg>
      );
    case "facebook":
      return (
        <svg {...common} stroke="none" fill="currentColor">
          <path d="M13.4 21v-7.2h2.6l.4-3h-3V8.9c0-.9.3-1.5 1.6-1.5h1.6V4.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.2H7.6v3h2.6V21z" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...common}>
          <rect x="3" y="6" width="18" height="12" rx="3" />
          <path
            d="m11 9.6 4 2.4-4 2.4z"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      );
    case "tiktok":
      return (
        <svg {...common}>
          <path d="M14 4v9.2a3.3 3.3 0 1 1-2.6-3.2" />
          <path d="M14 4c.4 2 1.8 3.3 3.8 3.5" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...common}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
          <path d="M8 10.6V17" />
          <circle cx="8" cy="7.7" r="0.9" fill="currentColor" stroke="none" />
          <path d="M11.5 17v-3.6c0-1.2.8-2 1.9-2s1.9.8 1.9 2V17" />
        </svg>
      );
    case "x":
      return (
        <svg {...common}>
          <path d="M5 4.5 19 19.5" />
          <path d="M19 4.5 5 19.5" />
        </svg>
      );
    case "pinterest":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M10 18l2-7" />
          <path d="M9.8 13.5c-.6-1.6.2-3.5 2-3.9 1.9-.4 3.4.7 3.4 2.6 0 2-1.1 3.6-2.6 3.6-.9 0-1.5-.6-1.3-1.4" />
        </svg>
      );
    case "discord":
      return (
        <svg {...common}>
          <path d="M8 7.5c1.2-.5 2.5-.8 4-.8s2.8.3 4 .8c1.6 2 2.4 4.4 2.5 7-1 1-2.2 1.7-3.5 2l-.8-1.3" />
          <path d="M8 7.5c-1.6 2-2.4 4.4-2.5 7 1 1 2.2 1.7 3.5 2l.8-1.3" />
          <circle cx="9.6" cy="12.4" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="14.4" cy="12.4" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
    case "github":
      return (
        <svg {...common} stroke="none" fill="currentColor">
          <path d="M12 3.5a8.5 8.5 0 0 0-2.7 16.6c.4.1.6-.2.6-.5v-1.7c-2.3.5-2.8-1.1-2.8-1.1-.4-1-1-1.3-1-1.3-.8-.5.1-.5.1-.5.9.1 1.4.9 1.4.9.8 1.4 2.1 1 2.6.8.1-.6.3-1 .6-1.3-1.9-.2-3.8-1-3.8-4.3 0-1 .3-1.8.9-2.4-.1-.2-.4-1.2.1-2.4 0 0 .8-.3 2.5.9a8.6 8.6 0 0 1 4.6 0c1.7-1.2 2.5-.9 2.5-.9.5 1.2.2 2.2.1 2.4.6.6.9 1.4.9 2.4 0 3.3-1.9 4.1-3.8 4.3.3.3.6.8.6 1.6v2.1c0 .3.2.6.6.5A8.5 8.5 0 0 0 12 3.5z" />
        </svg>
      );
    case "snapchat":
      return (
        <svg {...common}>
          <path d="M12 4.2c2.2 0 3.6 1.6 3.6 3.9 0 1.3-.2 2.3-.2 2.3s.6.3 1.1.1c.5-.2.9.4.4.8-.4.3-1.1.5-1.1.5s.1 1.6-.3 2.2c-.5.8-1.9 1-2.6 1.3-.3.1-.4.4-.3.7.2.5 1.3.6 1.3.6s-.2.9-1.7 1.2c-.6.1-.9.4-1 1-.1.5-.7.5-1.2.3-.5-.2-1.1-.2-1.6 0-.5.2-1.1.2-1.2-.3-.1-.6-.4-.9-1-1-1.5-.3-1.7-1.2-1.7-1.2s1.1-.1 1.3-.6c.1-.3 0-.6-.3-.7-.7-.3-2.1-.5-2.6-1.3-.4-.6-.3-2.2-.3-2.2s-.7-.2-1.1-.5c-.5-.4-.1-1 .4-.8.5.2 1.1-.1 1.1-.1s-.2-1-.2-2.3c0-2.3 1.4-3.9 3.6-3.9z" />
        </svg>
      );
    case "threads":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M8.6 14.2c0-2.6 1.6-4.3 3.9-4.3 2 0 3.3 1.2 3.3 3 0 1.6-1.1 2.6-2.6 2.6-1.2 0-2-.7-2-1.7 0-1.2 1.1-1.9 2.6-1.9 1.9 0 3.1 1.1 3.1 3.2 0 1.9-1.3 3.2-3.3 3.2-1.5 0-2.6-.6-3.3-1.7" />
        </svg>
      );
    default:
      return null;
  }
}