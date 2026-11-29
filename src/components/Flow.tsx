import { useEffect, useState } from "react";
import { STEP_SECONDS, steps, type Theme } from "../theme";
import Illustration from "./Illustration";

const R = 118;
const C = 2 * Math.PI * R;
const TOTAL_MS = STEP_SECONDS * 1000;

export default function Flow({ theme, onDone }: { theme: Theme; onDone: () => void }) {
  const [index, setIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (finished) return;
    const start = Date.now();
    setElapsed(0);
    const id = window.setInterval(() => {
      const e = Date.now() - start;
      if (e >= TOTAL_MS) {
        window.clearInterval(id);
        setElapsed(TOTAL_MS);
        if (index >= steps.length - 1) setFinished(true);
        else setIndex((i) => i + 1);
      } else {
        setElapsed(e);
      }
    }, 40);
    return () => window.clearInterval(id);
  }, [index, finished]);

  const step = steps[index];
  const progress = finished ? 1 : elapsed / TOTAL_MS;
  const remaining = Math.max(0, Math.ceil((TOTAL_MS - elapsed) / 1000));
  const overall = finished ? 1 : (index + progress) / steps.length;

  if (finished) {
    return (
      <div className="anim-fade-up mx-auto flex w-full max-w-md flex-col items-center text-center">
        <div
          className="anim-pop flex h-28 w-28 items-center justify-center rounded-full"
          style={{ background: theme.soft }}
        >
          <svg viewBox="0 0 24 24" className="h-14 w-14" fill="none" stroke={theme.primary} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </div>
        <h2 className="mt-6 text-2xl font-bold" style={{ color: theme.text }}>All steps processed</h2>
        <p className="mt-2" style={{ color: theme.muted }}>
          All 8 verification steps are complete. Press Done to finish.
        </p>
        <button
          onClick={onDone}
          className="mt-8 w-full rounded-full px-10 py-3.5 text-lg font-semibold text-white shadow-md transition hover:brightness-90 active:scale-[.98] sm:w-auto"
          style={{ background: theme.primary }}
        >
          Done
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center">
      {/* Step segments */}
      <div className="w-full">
        <div className="mb-2 flex items-center justify-between text-sm font-medium" style={{ color: theme.muted }}>
          <span>Step {index + 1} of {steps.length}</span>
          <span>{Math.round(overall * 100)}% complete</span>
        </div>
        <div className="flex gap-1.5">
          {steps.map((s, i) => (
            <div key={s.kind} className="h-2 flex-1 overflow-hidden rounded-full" style={{ background: theme.border }}>
              <div
                className="h-full rounded-full"
                style={{
                  background: theme.primary,
                  width: i < index ? "100%" : i === index ? `${progress * 100}%` : "0%",
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Scanner */}
      <div key={index} className="anim-fade-up relative mt-8 flex h-[290px] w-[290px] items-center justify-center">
        <div
          className="anim-pulse-ring absolute inset-6 rounded-full"
          style={{ border: `2px solid ${theme.primary}` }}
        />
        <svg viewBox="0 0 260 260" className="absolute inset-0 h-full w-full -rotate-90">
          <circle cx="130" cy="130" r={R} fill="none" stroke={theme.border} strokeWidth="8" />
          <circle
            cx="130" cy="130" r={R} fill="none"
            stroke={theme.primary} strokeWidth="8" strokeLinecap="round"
            strokeDasharray={C} strokeDashoffset={C * (1 - progress)}
          />
        </svg>
        <div
          className="relative h-[220px] w-[220px] overflow-hidden rounded-full"
          style={{ background: `radial-gradient(circle at 50% 40%, #fff, ${theme.soft})` }}
        >
          <Illustration step={step} theme={theme} />
          <div
            className="anim-scan absolute left-[8%] h-[3px] w-[84%] rounded-full"
            style={{ background: theme.primary, boxShadow: `0 0 14px 3px ${theme.primary}88` }}
          />
        </div>
        <div
          className="absolute -bottom-1 flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-bold tabular-nums text-white shadow-md"
          style={{ background: theme.primary }}
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2M9 2h6" />
          </svg>
          0:{String(remaining).padStart(2, "0")}
        </div>
      </div>

      {/* Instruction */}
      <div key={`t-${index}`} className="anim-fade-up mt-10 text-center">
        <div className="text-xs font-bold uppercase tracking-widest" style={{ color: theme.primary }}>
          {step.title}
        </div>
        <h2 className="mt-1 text-2xl font-bold sm:text-3xl" style={{ color: theme.text }}>
          {step.instruction}
        </h2>
        <p className="mt-2" style={{ color: theme.muted }}>{step.hint}</p>
        <p className="mt-4 flex items-center justify-center gap-2 text-sm font-medium" style={{ color: theme.muted }}>
          <span className="inline-block h-2 w-2 animate-pulse rounded-full" style={{ background: theme.primary }} />
          Processing… {remaining}s remaining
        </p>
      </div>
    </div>
  );
}
