const paths = {
  factory: "M3 21V10l6 3V7l6 3V3h5v18H3z M7 17h1 M12 17h1 M17 17h1",
  calendar: "M4 5h16v16H4z M8 2v6 M16 2v6 M4 10h16 M8 14h2 M14 14h2 M8 18h2",
  chart: "M3 21h18 M6 17v-5 M10 17V8 M14 17V4 M18 17v-7",
  clock: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20 M12 6v6l4 2",
  check: "m5 12 4 4L19 6",
  circleCheck: "M22 11.1V12a10 10 0 1 1-5.9-9.14 M22 4 12 14l-3-3",
  link: "M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2 M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2",
  user: "M20 21v-2a7 7 0 0 0-14 0v2 M13 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8",
  panel: "M3 3h18v18H3z M15 3v18 M18 8v8",
  search: "M21 21l-5-5 M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16",
  help: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20 M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2-3 4 M12 17h.01",
  moon: "M21 13a9 9 0 0 1-10-10A9 9 0 1 0 21 13z",
  sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M12 2v2 M12 20v2 M2 12h2 M20 12h2 M5 5l1 1 M18 18l1 1 M5 19l1-1 M18 6l1-1",
  reset: "M3 10a9 9 0 1 1 2 9 M3 4v6h6",
  undo: "M3 10h11a6 6 0 0 1 0 12 M3 10l6-6 M3 10l6 6",
  close: "m6 6 12 12 M6 18 18 6",
  down: "m6 9 6 6 6-6",
  up: "m6 15 6-6 6 6",
  grip: "M9 5h.01 M15 5h.01 M9 12h.01 M15 12h.01 M9 19h.01 M15 19h.01",
  arrow: "M19 12H5 m6-6-6 6 6 6",
  menu: "M4 6h16 M4 12h16 M4 18h16",
  alert:
    "M12 9v4 M12 17h.01 M10 3 1 19a1 1 0 0 0 1 2h20a1 1 0 0 0 1-2L14 3a2 2 0 0 0-4 0z",
  filter: "M4 7h16 M7 12h10 M10 17h4",
  play: "m9 5 11 7-11 7V5z",
} as const;

export type IconName = keyof typeof paths;

export function Icon({
  name,
  size = 18,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={name === "grip" ? 3.5 : 1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={paths[name]} />
    </svg>
  );
}
