"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, ChevronDown, Circle, Lightbulb } from "lucide-react";
import type { Lesson } from "@/lib/learn";

export function LessonList({ slug, lessons, color, bg }: { slug: string; lessons: Lesson[]; color: string; bg: string }) {
  const key = `evs-learn-${slug}`;
  const [done, setDone] = useState<number[]>([]);
  const [open, setOpen] = useState<number | null>(0);

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDone(JSON.parse(localStorage.getItem(key) ?? "[]"));
    } catch { /* ignore broken storage */ }
  }, [key]);

  function toggle(i: number) {
    setDone((d) => {
      const next = d.includes(i) ? d.filter((x) => x !== i) : [...d, i];
      try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* storage may be blocked */ }
      return next;
    });
  }

  const pct = Math.round((done.length / lessons.length) * 100);

  return (
    <div>
      <div className="mb-6 rounded-2xl p-5" style={{ background: bg }}>
        <div className="flex items-center justify-between text-sm font-bold text-navy">
          <span>Your progress</span>
          <span>{done.length} of {lessons.length} lessons · {pct}%</span>
        </div>
        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Lessons completed">
          <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: color }} />
        </div>
        {pct === 100 && <p className="mt-3 text-sm font-bold text-success">Track complete. Well done!</p>}
      </div>

      <ol className="space-y-3">
        {lessons.map((l, i) => {
          const isOpen = open === i;
          const isDone = done.includes(i);
          return (
            <li key={l.title} className="card overflow-hidden" style={isOpen ? { borderColor: color } : undefined}>
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center gap-4 p-5 text-left"
              >
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-extrabold ${isDone ? "bg-success text-white" : ""}`} style={isDone ? undefined : isOpen ? { background: color, color: "#fff" } : { background: bg, color }}>{i + 1}</span>
                <span className="flex-1 font-extrabold text-navy">{l.title}</span>
                <ChevronDown className={`h-5 w-5 shrink-0 text-muted transition ${isOpen ? "rotate-180" : ""}`} />
              </button>
              {isOpen && (
                <div className="border-t border-line px-5 pt-4 pb-5">
                  <p className="leading-relaxed text-ink">{l.body}</p>
                  {l.tip && (
                    <p className="mt-4 flex gap-2.5 rounded-xl bg-accent-soft p-3.5 text-sm text-ink">
                      <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark" />
                      <span><strong>Tip:</strong> {l.tip}</span>
                    </p>
                  )}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <button onClick={() => toggle(i)} className={`inline-flex items-center gap-2 text-sm font-bold ${isDone ? "text-success" : "text-brand"}`}>
                    {isDone ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
                    {isDone ? "Completed" : "Mark as done"}
                  </button>
                  {i < lessons.length - 1 && (
                    <button onClick={() => setOpen(i + 1)} className="inline-flex items-center gap-1.5 text-sm font-bold text-navy">
                      Next lesson <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
