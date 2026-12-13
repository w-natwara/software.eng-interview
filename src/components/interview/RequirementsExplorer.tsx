"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CircleHelp, Lightbulb, ListChecks, ShieldCheck } from "lucide-react";
import { useMemo, useState } from "react";
import type { Interview } from "@/data/types";

type Kind = "fr" | "nfr" | "assumptions" | "questions";
type Source = "all" | "INT-001" | "INT-002";

const kinds: { key: Kind; label: string; Icon: typeof ListChecks; note: string }[] = [
  { key: "fr", label: "Functional", Icon: ListChecks, note: "ข้อกำหนดเชิงหน้าที่ (Candidate FR)" },
  { key: "nfr", label: "Non-Functional", Icon: ShieldCheck, note: "ข้อกำหนดที่ไม่ใช่เชิงหน้าที่ (Candidate NFR)" },
  { key: "assumptions", label: "ข้อสมมติ", Icon: Lightbulb, note: "สิ่งที่ทีมตีความหรือสมมติเอง — ต้องนำไปยืนยัน ห้ามถือเป็นข้อเท็จจริง" },
  { key: "questions", label: "คำถามค้างคา", Icon: CircleHelp, note: "คำถามที่ต้องถามเพิ่มในรอบหน้า (Open Questions)" },
];

export function RequirementsExplorer({ interviews }: { interviews: Interview[] }) {
  const [kind, setKind] = useState<Kind>("fr");
  const [source, setSource] = useState<Source>("all");

  const rows = useMemo(
    () =>
      interviews
        .filter((iv) => source === "all" || iv.id === source)
        .flatMap((iv) => iv.synthesis[kind].map((r) => ({ ...r, src: iv.id }))),
    [interviews, kind, source]
  );
  const current = kinds.find((k) => k.key === kind)!;

  return (
    <div>
      <div className="no-print sticky top-16 z-20 -mx-5 flex flex-col gap-3 border-b border-navy-100 bg-white/90 px-5 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-1 overflow-x-auto" role="tablist" aria-label="ประเภท">
          {kinds.map((k) => (
            <button
              key={k.key}
              role="tab"
              type="button"
              aria-selected={kind === k.key}
              onClick={() => setKind(k.key)}
              className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm transition ${
                kind === k.key ? "bg-navy-800 text-white" : "text-navy-600 hover:bg-navy-50"
              }`}
            >
              <k.Icon className="h-4 w-4" aria-hidden /> {k.label}
            </button>
          ))}
        </div>
        <div className="flex gap-1 rounded-full bg-navy-50 p-1" role="group" aria-label="แหล่งที่มา">
          {(["all", "INT-001", "INT-002"] as Source[]).map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={source === s}
              onClick={() => setSource(s)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                source === s ? "bg-white text-navy-900 shadow-sm" : "text-navy-500 hover:text-navy-800"
              }`}
            >
              {s === "all" ? "ทั้งหมด" : s}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm text-navy-600">
        <span className="font-semibold text-navy-900">{rows.length} รายการ</span> · {current.note}
      </p>

      <motion.ul layout className="mt-5 grid gap-4 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {rows.map((r) => (
            <motion.li
              layout
              key={`${kind}-${r.src}-${r.code}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className={`card card-hover avoid-break p-5 ${kind === "assumptions" ? "border-dashed border-violet-200" : ""}`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-md px-2 py-0.5 text-xs font-semibold ${
                    r.src === "INT-001" ? "bg-navy-800 text-white" : "bg-gold-500 text-navy-950"
                  }`}
                >
                  {r.src}
                </span>
                <span className="rounded-md bg-navy-50 px-2 py-0.5 text-xs font-semibold text-navy-700">{r.code}</span>
                {r.label && kind === "nfr" && <span className="text-xs font-medium text-gold-600">{r.label}</span>}
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-navy-800">{r.text}</p>
              {r.label && kind === "assumptions" && (
                <p className="mt-2 text-sm text-violet-700">วิธียืนยัน: {r.label}</p>
              )}
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
