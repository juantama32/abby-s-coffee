interface IconProps { className?: string }
const cls = (c?: string) => c ?? "w-5 h-5";

export function WaIcon({ className }: IconProps) {
  return (
    <svg className={`${cls(className)} fill-current shrink-0`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 1.67c2.2 0 4.26.86 5.82 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.32a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24zM8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.87.86-.87 2.07 0 1.22.89 2.39 1 2.56.14.17 1.76 2.67 4.25 3.73.59.27 1.05.42 1.41.53.59.19 1.13.16 1.56.1.48-.07 1.46-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.17-.48-.29-.25-.14-1.47-.72-1.7-.8-.23-.08-.39-.12-.56.12-.17.25-.64.8-.78.96-.14.17-.29.19-.53.07-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48z" />
    </svg>
  );
}

export function BagIcon({ className }: IconProps) {
  return (
    <svg className={`${cls(className)} fill-current shrink-0`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 7V6a6 6 0 0 1 12 0v1h2.2l1.1 14H2.7L3.8 7H6zm2 0h8V6a4 4 0 0 0-8 0v1zM5.6 9l-.8 10h14.4l-.8-10H5.6z" />
    </svg>
  );
}

export function TrashIcon({ className }: IconProps) {
  return (
    <svg className={`${cls(className)} fill-current shrink-0`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 3h6l1 2h5v2H3V5h5l1-2zm-3 6h12l-1 12H7L6 9zm4 2v8h2v-8h-2zm4 0v8h2v-8h-2z" />
    </svg>
  );
}

export function XIcon({ className }: IconProps) {
  return (
    <svg className={`${cls(className)} fill-current shrink-0`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5.3 4 4 5.3 10.7 12 4 18.7 5.3 20l6.7-6.7 6.7 6.7 1.3-1.3L13.3 12 20 5.3 18.7 4 12 10.7 5.3 4z" />
    </svg>
  );
}

export function PinIcon({ className }: IconProps) {
  return (
    <svg className={`${cls(className)} fill-current shrink-0`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
    </svg>
  );
}

export function ForkIcon({ className }: IconProps) {
  return (
    <svg className={`${cls(className)} fill-current shrink-0`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 2v8a2 2 0 0 0 2 2v10h2V12a2 2 0 0 0 2-2V2h-2v6H11V2H9v6H8.9V2H7zm9 0c-2 1.5-3 4-3 7 0 2 1 3 3 3v10h2V2h-2z" />
    </svg>
  );
}

export function GrabIcon({ className }: IconProps) {
  return (
    <svg className={`${cls(className)} fill-current shrink-0`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3.2A8.8 8.8 0 1 0 20.4 14H12v-2.8h11.4A11.6 11.6 0 1 1 12 .4v2.8z" />
    </svg>
  );
}

export function ShopeeIcon({ className }: IconProps) {
  return (
    <svg className={`${cls(className)} shrink-0`} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M6 7V6a6 6 0 0 1 12 0v1h2.2l1.1 14H2.7L3.8 7H6zm2 0h8V6a4 4 0 0 0-8 0v1z" />
      <text x="12" y="18" textAnchor="middle" fontFamily="Arial,sans-serif" fontSize="10" fontWeight="700" fill="#ee4d2d">S</text>
    </svg>
  );
}

export function MenuIcon({ className }: IconProps) {
  return (
    <svg className={`${cls(className)} fill-current shrink-0`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z" />
    </svg>
  );
}
