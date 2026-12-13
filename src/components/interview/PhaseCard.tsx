import { FileCheck, FileSearch } from "lucide-react";
import type { Phase } from "@/data/types";
import { phaseAccent, phaseIcons } from "@/components/ui/icons";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Reveal } from "@/components/ui/Reveal";
import { Timeline } from "./Timeline";

export function PhaseCard({ phase, anchor }: { phase: Phase; anchor: string }) {
  const Icon = phaseIcons[phase.icon];
  return (
    <Reveal as="article" className="card overflow-hidden">
      <div id={anchor} className="scroll-mt-24" />
      <header className="flex flex-col gap-4 border-b border-navy-100 bg-gradient-to-r from-navy-50/70 to-white p-5 sm:flex-row sm:items-center sm:p-6">
        <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ring-1 ${phaseAccent[phase.icon]}`}>
          <Icon className="h-6 w-6" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold tracking-[0.16em] text-gold-600 uppercase">
            ระยะที่ {phase.no} · {phase.titleEn}
          </p>
          <h3 className="mt-0.5 text-xl font-semibold text-navy-900">{phase.titleTh}</h3>
          <p className="mt-1 text-sm text-navy-600">{phase.summary}</p>
        </div>
      </header>

      <div className={`grid gap-6 p-5 sm:p-6 ${phase.flows ? "" : "lg:grid-cols-[1fr_300px]"}`}>
        <div className="space-y-6">
          {phase.flows && (
            <div className={`grid gap-5 ${phase.flows.length > 1 ? "md:grid-cols-2" : ""}`}>
              {phase.flows.map((f) => (
                <Timeline key={f.title} flow={f} />
              ))}
            </div>
          )}
          {phase.groups.length > 0 && (
            <div className={`grid gap-5 ${phase.groups.length > 1 ? "md:grid-cols-2" : ""}`}>
              {phase.groups.map((g) => (
                <section
                  key={g.heading}
                  className={`rounded-xl p-4 ring-1 ${
                    g.tone === "warning"
                      ? "bg-[#fffaf2] ring-[#fde3b8] md:col-span-2"
                      : g.tone === "future"
                        ? "bg-[#fffaf0] ring-gold-300/70"
                        : "bg-white ring-navy-100"
                  }`}
                >
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-navy-800">
                    {g.heading}
                    {g.tone === "future" && (
                      <span className="rounded-full bg-gold-500 px-2 py-0.5 text-[10px] font-bold text-navy-950">FUTURE</span>
                    )}
                  </h4>
                  <ul className={`mt-3 space-y-2.5 ${g.tone === "warning" ? "md:grid md:grid-cols-2 md:gap-x-6 md:space-y-0 md:gap-y-2.5" : ""}`}>
                    {g.items.map((it) => (
                      <li key={it.text} className="flex gap-2.5 text-[15px] leading-relaxed text-navy-800">
                        <span
                          className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                            it.status === "pending"
                              ? "bg-amber-400"
                              : it.status === "synthesis"
                                ? "bg-navy-400"
                                : g.tone === "warning"
                                  ? "bg-[#d97706]"
                                  : "bg-gold-500"
                          }`}
                          aria-hidden
                        />
                        <span className="min-w-0">
                          {it.text}
                          {it.status && it.status !== "fact" && (
                            <span className="ml-2 inline-block align-middle">
                              <StatusBadge status={it.status} />
                            </span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </div>

        <aside className="avoid-break space-y-4 rounded-xl bg-navy-50/60 p-4 ring-1 ring-navy-100 lg:self-start">
          <p className="text-xs font-semibold tracking-wide text-navy-500 uppercase">เอกสาร / หลักฐานอ้างอิง (Artifacts)</p>
          {phase.artifacts.available && (
            <div>
              <p className="flex items-center gap-1.5 text-sm font-medium text-emerald-700">
                <FileCheck className="h-4 w-4" aria-hidden /> มีอยู่จริงตามข้อมูล
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-navy-700">
                {phase.artifacts.available.map((a) => (
                  <li key={a} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-500" aria-hidden />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <p className="flex items-center gap-1.5 text-sm font-medium text-amber-700">
              <FileSearch className="h-4 w-4" aria-hidden /> ควรขอเพิ่มเติม
            </p>
            <ul className="mt-2 space-y-1.5 text-sm text-navy-700">
              {phase.artifacts.request.map((a) => (
                <li key={a} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-500" aria-hidden />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </Reveal>
  );
}
