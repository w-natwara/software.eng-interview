import { CircleHelp, Info } from "lucide-react";
import type { TimelineFlow } from "@/data/types";
import { Reveal } from "@/components/ui/Reveal";

export function Timeline({ flow }: { flow: TimelineFlow }) {
  const future = flow.kind === "future";
  return (
    <div
      className={`rounded-2xl p-5 ring-1 sm:p-6 ${
        future ? "bg-gradient-to-br from-[#fffaf0] to-white ring-gold-300/70" : "bg-white ring-navy-100"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-base font-semibold text-navy-900">{flow.title}</h4>
          {flow.subtitle && <p className="text-sm text-navy-500">{flow.subtitle}</p>}
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            future ? "bg-gold-500 text-navy-950" : "bg-navy-800 text-white"
          }`}
        >
          {future ? "FUTURE" : "AS-IS"}
        </span>
      </div>
      <ol className="relative mt-5 space-y-4">
        <span
          className={`absolute top-2 bottom-2 left-[15px] w-px ${future ? "bg-gold-300" : "bg-navy-200"}`}
          aria-hidden
        />
        {flow.steps.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 0.05} y={10} className="relative flex gap-4">
            <span
              className={`relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-semibold ring-4 ring-white ${
                future ? "bg-gold-500 text-navy-950" : "bg-navy-800 text-white"
              }`}
            >
              {i + 1}
            </span>
            <div className="pt-1">
              <p className="font-medium leading-snug text-navy-900">{s.title}</p>
              {s.detail && <p className="mt-0.5 text-sm text-navy-600">{s.detail}</p>}
              {s.pending && (
                <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-lg bg-amber-50 px-2.5 py-1 text-xs text-amber-800 ring-1 ring-amber-200">
                  <CircleHelp className="h-3.5 w-3.5" aria-hidden /> {s.pending}
                </p>
              )}
            </div>
          </Reveal>
        ))}
      </ol>
      {flow.footnote && (
        <p className="mt-5 flex items-start gap-2 rounded-xl bg-white/80 px-3.5 py-2.5 text-sm text-navy-700 ring-1 ring-gold-300/60">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden /> {flow.footnote}
        </p>
      )}
    </div>
  );
}
