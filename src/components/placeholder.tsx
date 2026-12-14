import type { CSSProperties } from "react";

export function Placeholder({ className = "h-3 w-24", style }: { className?: string; style?: CSSProperties }) {
  return <span aria-hidden="true" className={`block rounded-full bg-foreground/10 ${className}`} style={style} />;
}
