export function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <rect width="100" height="100" rx="22" fill="#1e63d8" />
      <path
        d="M30 26h40v11H56v37c0 9-6 14-15 14-7 0-12-3-15-9l10-6c1 3 3 4 5 4 3 0 4-2 4-5V37H30V26z"
        fill="#fff"
      />
    </svg>
  );
}
