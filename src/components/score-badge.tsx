import { scoreLabel } from "@/lib/scoring";
import { cn } from "@/lib/utils";

export function ScoreBadge({ score, size = "md" }: { score: number; size?: "sm" | "md" | "lg" }) {
  const tone =
    score >= 90
      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
      : score >= 70
        ? "border-blue-200 bg-blue-50 text-blue-800"
        : score >= 50
          ? "border-amber-200 bg-amber-50 text-amber-800"
          : "border-rose-200 bg-rose-50 text-rose-800";

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-xl border px-3 py-2 font-bold shadow-sm",
        tone,
        size === "lg" && "px-4 py-3 text-lg",
        size === "sm" && "px-2 py-1 text-xs"
      )}
    >
      <span>{score}</span>
      <span className="text-xs font-medium opacity-80">/100</span>
      {size !== "sm" ? <span className="text-xs font-medium">{scoreLabel(score)}</span> : null}
    </div>
  );
}
