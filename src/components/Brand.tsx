import type { Theme } from "../theme";

export default function Brand({ theme, size = 28 }: { theme: Theme; size?: number }) {
  if (theme.id === "upwork") {
    return (
      <span className="font-extrabold lowercase tracking-tight" style={{ color: theme.primary, fontSize: size }}>
        upwork
      </span>
    );
  }
  return (
    <span className="inline-flex items-center font-bold tracking-tight" style={{ color: theme.primary, fontSize: size }}>
      Linked
      <span
        className="ml-0.5 inline-flex items-center justify-center rounded-[4px] text-white"
        style={{ background: theme.primary, width: size * 1.05, height: size * 1.05, fontSize: size * 0.85, lineHeight: 1 }}
      >
        in
      </span>
    </span>
  );
}
